import { memo, useState, ViewTransition } from 'react';
import { Composer } from '@/features/send-message';
import { Conversation } from '@/widgets/conversation';
import type { ThreadProps } from '@/pages/chat/types';

export const Thread = memo(({ chat, sendMessage, terms }: ThreadProps) => {
  const [sent, setSent] = useState<number>(0);

  function send(text: string) {
    sendMessage(chat.id, text);
    setSent((value) => value + 1);
  }

  return (
    <>
      <ViewTransition name="conversation" default="none" share="chat-content">
        <Conversation messages={chat.messages} sent={sent} />
      </ViewTransition>
      <Composer send={send} terms={terms} />
    </>
  );
});
