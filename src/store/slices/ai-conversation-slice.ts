import { INITIAL_CHAT_MESSAGES } from "@/lib/mock-data";
import type { ChatMessage } from "@/types/domain";
import type { SliceSet } from "@/store/slices/slice-types";

type AiConversationSliceState = {
  chatMessages: ChatMessage[];
};

export type AiConversationSlice = {
  chatMessages: ChatMessage[];
  appendMessage: (message: ChatMessage) => void;
  appendUserMessage: (content: string) => ChatMessage;
  appendAssistantMessage: (content: string) => ChatMessage;
  replaceMessages: (messages: ChatMessage[]) => void;
  resetMessages: () => void;
};

const createMessage = (role: ChatMessage["role"], content: string): ChatMessage => ({
  id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  role,
  content,
  createdAt: new Date().toISOString(),
});

export const createAiConversationSlice = <TState extends AiConversationSliceState>(
  set: SliceSet<TState>,
): AiConversationSlice => ({
  chatMessages: INITIAL_CHAT_MESSAGES.map((message) => ({ ...message })),
  appendMessage: (message) => {
    set((state) => ({
      chatMessages: [...state.chatMessages, message],
    }) as Partial<TState>);
  },
  appendUserMessage: (content) => {
    const message = createMessage("user", content);
    set((state) => ({
      chatMessages: [...state.chatMessages, message],
    }) as Partial<TState>);
    return message;
  },
  appendAssistantMessage: (content) => {
    const message = createMessage("assistant", content);
    set((state) => ({
      chatMessages: [...state.chatMessages, message],
    }) as Partial<TState>);
    return message;
  },
  replaceMessages: (messages) => {
    set({ chatMessages: messages.map((message) => ({ ...message })) } as Partial<TState>);
  },
  resetMessages: () => {
    set({
      chatMessages: INITIAL_CHAT_MESSAGES.map((message) => ({ ...message })),
    } as Partial<TState>);
  },
});
