import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type AppShellProps = {
  topBar?: ReactNode;
  children: ReactNode;
  bottomNav?: ReactNode;
  className?: string;
  contentClassName?: string;
};

export function AppShell({
  topBar,
  children,
  bottomNav,
  className,
  contentClassName,
}: AppShellProps) {
  return (
    <div
      className={cn(
        "h-[100dvh] overflow-hidden px-0 md:h-auto md:min-h-screen md:overflow-visible md:px-6 md:py-8",
        className,
      )}
    >
      <div className="mx-auto flex h-full w-full max-w-[430px] flex-col overflow-hidden bg-ui-bg [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-ui-accent [&_a:focus-visible]:shadow-[0_0_0_4px_rgba(255,107,44,0.22)] [&_button:focus-visible]:outline [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-ui-accent [&_button:focus-visible]:shadow-[0_0_0_4px_rgba(255,107,44,0.22)] [&_input:focus-visible]:outline [&_input:focus-visible]:outline-2 [&_input:focus-visible]:outline-offset-2 [&_input:focus-visible]:outline-ui-accent [&_input:focus-visible]:shadow-[0_0_0_4px_rgba(255,107,44,0.22)] md:h-[812px] md:rounded-[34px] md:border md:border-ui-border md:shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
        {topBar}
        <main className={cn("flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 pb-28", contentClassName)}>
          {children}
        </main>
        {bottomNav}
      </div>
    </div>
  );
}
