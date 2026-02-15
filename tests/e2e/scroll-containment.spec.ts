import { expect, test, type Page } from "@playwright/test";

type RootScrollSnapshot = {
  scrollingElement: number;
  body: number;
  html: number;
  windowY: number;
};

type ScrollSnapshot = {
  hostScrollTop: number;
  hostScrollHeight: number;
  hostClientHeight: number;
  root: RootScrollSnapshot;
};

type RouteExpectation = {
  route: string;
  scrollHostSelector: string;
  readySelector: string;
};

const APP_URL = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000";
const SCROLL_PROBE_ATTR = "data-scroll-probe";

const routeMatrix: readonly RouteExpectation[] = [
  {
    route: "/search",
    scrollHostSelector: "main",
    readySelector: 'input[aria-label="Cari part atau aksesoris"]',
  },
  {
    route: "/ai",
    scrollHostSelector: '[role="log"]',
    readySelector: '[role="log"]',
  },
  {
    route: "/ar",
    scrollHostSelector: "main",
    readySelector: "text=Pilih Produk untuk Preview",
  },
  {
    route: "/cart",
    scrollHostSelector: "main",
    readySelector: "text=Keranjang",
  },
  {
    route: "/checkout",
    scrollHostSelector: "main",
    readySelector: "text=Checkout",
  },
  {
    route: "/product/1",
    scrollHostSelector: "main",
    readySelector: "text=Detail Produk",
  },
] as const;

const toUrl = (route: string) => `${APP_URL}${route}`;

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

async function readRootScrollSnapshot(page: Page): Promise<RootScrollSnapshot> {
  return page.evaluate(() => {
    return {
      scrollingElement: document.scrollingElement?.scrollTop ?? 0,
      body: document.body?.scrollTop ?? 0,
      html: document.documentElement?.scrollTop ?? 0,
      windowY: window.scrollY,
    };
  });
}

async function readScrollSnapshot(page: Page, scrollHostSelector: string): Promise<ScrollSnapshot> {
  return page.evaluate((selector) => {
    const host = document.querySelector<HTMLElement>(selector);

    if (!host) {
      throw new Error(`Missing scroll host for selector: ${selector}`);
    }

    return {
      hostScrollTop: host.scrollTop,
      hostScrollHeight: host.scrollHeight,
      hostClientHeight: host.clientHeight,
      root: {
        scrollingElement: document.scrollingElement?.scrollTop ?? 0,
        body: document.body?.scrollTop ?? 0,
        html: document.documentElement?.scrollTop ?? 0,
        windowY: window.scrollY,
      },
    };
  }, scrollHostSelector);
}

async function resetScrollState(page: Page, scrollHostSelector: string): Promise<void> {
  await page.evaluate((selector) => {
    const host = document.querySelector<HTMLElement>(selector);

    if (!host) {
      throw new Error(`Missing scroll host for selector: ${selector}`);
    }

    host.scrollTop = 0;
    if (document.scrollingElement) {
      document.scrollingElement.scrollTop = 0;
    }
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, scrollHostSelector);
}

async function makeScrollHostScrollableIfNeeded(
  page: Page,
  route: string,
  scrollHostSelector: string,
): Promise<boolean> {
  return page.evaluate(
    ({ selector, probeAttr, routePath }) => {
      const host = document.querySelector<HTMLElement>(selector);

      if (!host) {
        return false;
      }

      const hasOverflow = host.scrollHeight > host.clientHeight + 1;
      if (hasOverflow) {
        return true;
      }

      const existingProbe = host.querySelector<HTMLElement>(`[${probeAttr}="${routePath}"]`);
      if (!existingProbe) {
        const probe = document.createElement("div");
        probe.setAttribute(probeAttr, routePath);
        probe.style.height = `${Math.max(window.innerHeight * 2, 1200)}px`;
        probe.style.opacity = "0";
        probe.style.pointerEvents = "none";
        probe.style.marginTop = "1px";
        probe.textContent = "scroll-probe";
        host.appendChild(probe);
      }

      return host.scrollHeight > host.clientHeight + 1;
    },
    { selector: scrollHostSelector, probeAttr: SCROLL_PROBE_ATTR, routePath: route },
  );
}

async function scrollHostToBottom(page: Page, scrollHostSelector: string): Promise<void> {
  await page.evaluate((selector) => {
    const host = document.querySelector<HTMLElement>(selector);

    if (!host) {
      throw new Error(`Missing scroll host for selector: ${selector}`);
    }

    host.scrollTop = host.scrollHeight;
  }, scrollHostSelector);
}

function expectRootScrollUnchanged(route: string, before: RootScrollSnapshot, after: RootScrollSnapshot): void {
  expect(after.scrollingElement, `${route} leaked document.scrollingElement scroll`).toBe(
    before.scrollingElement,
  );
  expect(after.body, `${route} leaked document.body scroll`).toBe(before.body);
  expect(after.html, `${route} leaked document.documentElement scroll`).toBe(before.html);
  expect(after.windowY, `${route} leaked window.scrollY`).toBe(before.windowY);
}

test.describe("scroll containment route matrix", () => {
  for (const routeCase of routeMatrix) {
    test(`mobile containment on ${routeCase.route}`, async ({ page }) => {
      await page.goto(toUrl(routeCase.route));
      await expect(page).toHaveURL(new RegExp(`${escapeRegex(routeCase.route)}$`));
      await expect(page.locator(routeCase.readySelector).first()).toBeVisible();
      await expect(page.locator(routeCase.scrollHostSelector).first()).toBeVisible();

      await expect
        .poll(
          async () => {
            return makeScrollHostScrollableIfNeeded(page, routeCase.route, routeCase.scrollHostSelector);
          },
          {
            message: `${routeCase.route} should have a scrollable target container`,
            timeout: 5_000,
          },
        )
        .toBe(true);

      await resetScrollState(page, routeCase.scrollHostSelector);

      const before = await readScrollSnapshot(page, routeCase.scrollHostSelector);

      await scrollHostToBottom(page, routeCase.scrollHostSelector);

      await expect
        .poll(
          async () => {
            const snapshot = await readScrollSnapshot(page, routeCase.scrollHostSelector);
            return snapshot.hostScrollTop;
          },
          {
            message: `${routeCase.route} should increase container scrollTop`,
            timeout: 5_000,
          },
        )
        .toBeGreaterThan(before.hostScrollTop);

      const after = await readScrollSnapshot(page, routeCase.scrollHostSelector);
      expect(after.hostScrollHeight, `${routeCase.route} container should remain scrollable`).toBeGreaterThan(
        after.hostClientHeight,
      );
      expectRootScrollUnchanged(routeCase.route, before.root, after.root);
    });
  }

  test("negative harness catches root-scroll leakage assertions", async ({ page }) => {
    const route = "/search";
    const scrollHostSelector = "main";

    await page.goto(toUrl(route));
    await expect(page).toHaveURL(new RegExp(`${escapeRegex(route)}$`));
    await expect(page.locator('input[aria-label="Cari part atau aksesoris"]')).toBeVisible();

    await expect
      .poll(() => makeScrollHostScrollableIfNeeded(page, route, scrollHostSelector), {
        message: "negative harness setup should make /search main scrollable",
        timeout: 5_000,
      })
      .toBe(true);

    await resetScrollState(page, scrollHostSelector);
    const before = await readScrollSnapshot(page, scrollHostSelector);

    await scrollHostToBottom(page, scrollHostSelector);

    await expect
      .poll(
        async () => {
          const snapshot = await readScrollSnapshot(page, scrollHostSelector);
          return snapshot.hostScrollTop;
        },
        {
          message: "negative harness setup should move /search main scrollTop",
          timeout: 5_000,
        },
      )
      .toBeGreaterThan(before.hostScrollTop);

    const after = await readScrollSnapshot(page, scrollHostSelector);
    expectRootScrollUnchanged(route, before.root, after.root);

    let capturedFailureMessage = "";
    try {
      await expect
        .poll(
          async () => {
            const root = await readRootScrollSnapshot(page);
            return root.scrollingElement;
          },
          {
            message: "intentional negative harness failure expecting root leakage",
            timeout: 300,
            intervals: [100, 100, 100],
          },
        )
        .toBe(after.root.scrollingElement + 1);
    } catch (error) {
      capturedFailureMessage = error instanceof Error ? error.message : String(error);
    }

    expect(capturedFailureMessage, "Negative harness must capture a failed root leakage assertion").not.toBe("");
    expect(capturedFailureMessage).toContain("toBe");
  });
});

test.describe("desktop smoke checks", () => {
  test.use({
    viewport: { width: 1366, height: 900 },
    isMobile: false,
    hasTouch: false,
  });

  test("desktop /home smoke", async ({ page }) => {
    await page.goto(toUrl("/home"));
    await expect(page).toHaveURL(/\/home$/);
    await expect(page.getByRole("heading", { name: /AutoParts AI/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /Cari part, aksesoris, velg/i })).toBeVisible();
  });

  test("desktop /product/1 fixed-route smoke", async ({ page }) => {
    await page.goto(toUrl("/product/1"));
    await expect(page).toHaveURL(/\/product\/1$/);

    const cta = page.getByRole("button", { name: "Beli Sekarang" });
    await expect(cta).toBeVisible();
    await expect(cta).toBeEnabled();

    const before = await readRootScrollSnapshot(page);
    await page.mouse.wheel(0, 700);

    await expect
      .poll(
        async () => {
          const afterRoot = await readRootScrollSnapshot(page);
          return afterRoot.scrollingElement;
        },
        {
          message: "desktop fixed route should respond to root scrolling",
          timeout: 5_000,
        },
      )
      .toBeGreaterThan(before.scrollingElement);

    await expect(cta).toBeVisible();
  });
});
