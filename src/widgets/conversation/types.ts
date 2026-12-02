import type { Message } from '@/entities/chat';

export interface ChatMessageProps {
  message: Message;
  first: boolean;
}

export interface ConversationProps {
  messages: Message[];
  sent: number;
}
