import { Box, Heading, Section } from '@/shared/ui';
import { bem } from '@/shared/lib/bem';
import { useEffect, useRef } from 'react';
import type { ConversationProps } from '@/widgets/conversation/types';
import { ChatMessage } from '@/widgets/conversation/ui/ChatMessage';
import '@/widgets/conversation/ui/conversation.scss';

const conversation = bem('conversation');

export function Conversation({ messages, sent }: ConversationProps) {
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sent) end.current?.scrollIntoView({ block: 'center' });
  }, [sent]);

  return (
    <Section className={conversation()} aria-label="Conversation">
      {messages.length === 0 ? (
        <Heading className={conversation('empty')}>
          How can I help you today?
        </Heading>
      ) : (
        messages.map((message, index) => (
          <ChatMessage key={message.id} message={message} first={index === 0} />
        ))
      )}
      <Box className={conversation('end')} ref={end} />
    </Section>
  );
}
