import { useCallback, useEffect, useState } from 'react';
import { newChatTitle } from '@/entities/chat/model/constants';
import { loadChats, saveChats } from '@/entities/chat/model/storage';
import { replyTo } from '@/entities/chat/model/replyTo';
import type { Chat, Message } from '@/entities/chat/model/types';

export function useChats() {
  const [chats, setChats] = useState(loadChats);

  useEffect(() => {
    saveChats(chats);
  }, [chats]);

  const createChat = useCallback((title = newChatTitle) => {
    const chat: Chat = {
      id: crypto.randomUUID(),
      title: title.trim() || newChatTitle,
      period: 'today',
      messages: [],
    };
    setChats((current) => [chat, ...current]);
    return chat.id;
  }, []);

  const sendMessage = useCallback((id: string, text: string) => {
    const time = new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
    const messages: Message[] = [
      { id: crypto.randomUUID(), role: 'user', text, time },
      { id: crypto.randomUUID(), role: 'assistant', text: replyTo(text), time },
    ];
    setChats((current) =>
      current.map((chat) => {
        if (chat.id !== id) return chat;
        const title =
          chat.messages.length === 0 && chat.title === newChatTitle
            ? text.slice(0, 64)
            : chat.title;
        return { ...chat, title, messages: [...chat.messages, ...messages] };
      }),
    );
  }, []);

  return { chats, createChat, sendMessage };
}
