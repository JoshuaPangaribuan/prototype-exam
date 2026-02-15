"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Button, Chip } from "@/components/primitives";
import { AppShell } from "@/components/shell/app-shell";
import { BottomNav } from "@/components/shell/bottom-nav";
import { TopBar } from "@/components/shell/top-bar";
import { PERSONAS } from "@/lib/mock-data";
import { cn } from "@/lib/cn";
import { useAppStore } from "@/store";
import {
  selectAppendAssistantMessage,
  selectAppendUserMessage,
  selectChatMessages,
  selectPersona,
} from "@/store/selectors";
import type { ChatMessage, Persona } from "@/types/domain";

const DEFAULT_OPENING_MESSAGE = "Halo! Saya siap bantu cari part yang cocok untuk mobil Anda.";

const getQuickPrompts = (personaId: string) => {
  if (personaId === "grace") {
    return ["Aksesoris pemula?", "Part apa yang aman?", "Budget 500rb?"];
  }

  if (personaId === "fahri") {
    return ["Stok brake pad?", "Part OEM Avanza?", "Restock cepat"];
  }

  return ["Upgrade velg?", "Cat terbaik?", "Paket modif hemat"];
};

const buildAssistantReply = (persona: Persona) => {
  return `Berdasarkan analisis AI untuk ${persona.car}, saya merekomendasikan Racing Velg R17 CE28 (kompatibel 100%) dan LED DRL Strip. Keduanya rating 4.5+ dan cocok dengan profil Anda. Mau saya tampilkan detail produknya?`;
};

const buildPersonalizedGreeting = (persona: Persona) => {
  return `Halo ${persona.name}! 👋 Saya AI assistant AutoParts. Saya sudah menganalisis profil mobil ${persona.car} Anda. Ada yang bisa saya bantu?`;
};

const formatMessagesForPersona = (messages: ChatMessage[], persona: Persona) => {
  if (messages.length === 0) {
    return [
      {
        id: "assistant-personalized",
        role: "assistant" as const,
        content: buildPersonalizedGreeting(persona),
        createdAt: new Date().toISOString(),
      },
    ];
  }

  const firstMessage = messages[0];

  if (firstMessage.role !== "assistant" || firstMessage.content !== DEFAULT_OPENING_MESSAGE) {
    return messages;
  }

  return [
    {
      ...firstMessage,
      content: buildPersonalizedGreeting(persona),
    },
    ...messages.slice(1),
  ];
};

export function AiChatScreen() {
  const persona = useAppStore(selectPersona) ?? PERSONAS[0];
  const chatMessages = useAppStore(selectChatMessages);
  const appendUserMessage = useAppStore(selectAppendUserMessage);
  const appendAssistantMessage = useAppStore(selectAppendAssistantMessage);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const messageEndRef = useRef<HTMLDivElement | null>(null);

  const quickPrompts = useMemo(() => getQuickPrompts(persona.id), [persona.id]);

  const renderedMessages = useMemo(
    () => formatMessagesForPersona(chatMessages, persona),
    [chatMessages, persona],
  );

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [renderedMessages, typing]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) {
        clearTimeout(typingTimerRef.current);
      }
    };
  }, []);

  const sendMessage = (presetMessage?: string) => {
    const message = (presetMessage ?? input).trim();

    if (!message || typing) {
      return;
    }

    appendUserMessage(message);
    setInput("");
    setTyping(true);

    if (typingTimerRef.current) {
      clearTimeout(typingTimerRef.current);
    }

    typingTimerRef.current = setTimeout(() => {
      appendAssistantMessage(buildAssistantReply(persona));
      setTyping(false);
      typingTimerRef.current = null;
    }, 1800);
  };

  return (
    <AppShell
      topBar={
        <TopBar
          title="AI Assistant"
          subtitle="Percakapan cerdas"
          badge="Mock Chat"
          backHref="/home"
          rightSlot={
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ui-green">
              <span className="h-2 w-2 rounded-full bg-ui-green" />
              Online
            </span>
          }
        />
      }
      bottomNav={<BottomNav active="ai" />}
      contentClassName="flex overflow-hidden px-5 pb-4"
    >
      <div className="flex h-full w-full flex-col gap-3 py-4">
        <div
          className="flex-1 space-y-3 overflow-y-auto pr-1"
          role="log"
          aria-live="polite"
          aria-label="Riwayat percakapan AI"
        >
          {renderedMessages.map((message) => (
            <div
              key={message.id}
              className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}
            >
              <article
                className={cn(
                  "max-w-[82%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed",
                  message.role === "user"
                    ? "rounded-br-[6px] bg-ui-accent text-white"
                    : "rounded-bl-[6px] border border-ui-border bg-ui-surface text-ui-text",
                )}
              >
                {message.content}
              </article>
            </div>
          ))}

          {typing ? (
            <div className="flex justify-start">
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl rounded-bl-[6px] border border-ui-border bg-ui-surface px-4 py-3 text-[13px] text-ui-text-muted"
              >
                Mengetik...
              </div>
            </div>
          ) : null}

          <div ref={messageEndRef} />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {quickPrompts.map((prompt) => (
            <Chip
              key={prompt}
              isActive={false}
              onClick={() => sendMessage(prompt)}
              disabled={typing}
              className="shrink-0"
            >
              {prompt}
            </Chip>
          ))}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Tanya AI tentang part mobil..."
            className="h-11 flex-1 rounded-[var(--radius-md)] border border-ui-border bg-ui-card px-3 text-sm text-ui-text outline-none transition placeholder:text-ui-text-dim focus:border-ui-accent"
            aria-label="Input pertanyaan AI"
          />
          <Button type="submit" className="h-11 px-4" disabled={typing || input.trim().length === 0}>
            Kirim
          </Button>
        </form>
      </div>
    </AppShell>
  );
}
