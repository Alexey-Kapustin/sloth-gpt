import type { Chat } from '@/entities/chat';

export interface ThreadProps {
  chat: Chat;
  sendMessage: (id: string, text: string) => void;
  terms: () => void;
}
