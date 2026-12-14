import { memo, useState, ViewTransition } from 'react';
import { useChatStore } from '@/entities/chat';
import { Composer } from '@/features/send-message';
import { Conversation } from '@/widgets/conversation';
import type { ThreadProps } from '@/pages/chat/types';

export const Thread = memo(({ chatId, terms }: ThreadProps) => {
  const messages = useChatStore(
    ({ chats }) =>
      (chats.find((chat) => chat.id === chatId) ?? chats[0]).messages,
  );
  const sendMessage = useChatStore((state) => state.sendMessage);
  const [sent, setSent] = useState<number>(0);

  function send(text: string) {
    sendMessage(chatId, text);
    setSent((value) => value + 1);
  }

  return (
    <>
      <ViewTransition name="conversation" default="none" share="chat-content">
        <Conversation messages={messages} sent={sent} />
      </ViewTransition>
      <Composer send={send} terms={terms} />
    </>
  );
});
