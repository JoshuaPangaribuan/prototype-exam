import type { ChatMessage } from "@/types/domain";

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: "assistant-1",
    role: "assistant",
    content: "Halo! Saya siap bantu cari part yang cocok untuk mobil Anda.",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
];
