import { create } from 'zustand';
import { newChatTitle } from '@/entities/chat/model/constants';
import { replyTo } from '@/entities/chat/model/replyTo';
import { loadChats, saveChats } from '@/entities/chat/model/storage';
import type { Chat, ChatSummary, Message } from '@/entities/chat/model/types';

interface ChatState {
  chats: Chat[];
  summaries: ChatSummary[];
  createChat: (title?: string) => string;
  sendMessage: (id: string, text: string) => void;
}

function summarizeChat({ id, title, period }: Chat): ChatSummary {
  return { id, title, period };
}

export const useChatStore = create<ChatState>()((set) => {
  const chats = loadChats();

  return {
    chats,
    summaries: chats.map(summarizeChat),
    createChat(title = newChatTitle) {
      const chat: Chat = {
        id: crypto.randomUUID(),
        title: title.trim() || newChatTitle,
        period: 'today',
        messages: [],
      };
      set((state) => ({
        chats: [chat, ...state.chats],
        summaries: [summarizeChat(chat), ...state.summaries],
      }));
      return chat.id;
    },
    sendMessage(id, text) {
      const time = new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date());
      const messages: Message[] = [
        { id: crypto.randomUUID(), role: 'user', text, time },
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          text: replyTo(text),
          time,
        },
      ];

      set((state) => {
        if (!state.chats.some((chat) => chat.id === id)) return state;

        const chats = state.chats.map((chat) => {
          if (chat.id !== id) return chat;
          const title =
            chat.messages.length === 0 && chat.title === newChatTitle
              ? text.slice(0, 64)
              : chat.title;
          return { ...chat, title, messages: [...chat.messages, ...messages] };
        });
        const titlesChanged = chats.some(
          (chat, index) => chat.title !== state.chats[index].title,
        );

        return {
          chats,
          summaries: titlesChanged
            ? state.summaries.map((summary, index) =>
                summary.title === chats[index].title
                  ? summary
                  : summarizeChat(chats[index]),
              )
            : state.summaries,
        };
      });
    },
  };
});

saveChats(useChatStore.getState().chats);
useChatStore.subscribe(({ chats }, previous) => {
  if (chats !== previous.chats) saveChats(chats);
});
