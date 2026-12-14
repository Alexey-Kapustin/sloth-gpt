import { Box, Button, Input, Text } from '@/shared/ui';
import { useChatStore } from '@/entities/chat';
import { panelClasses } from '@/features/workspace-panel/ui/panelClasses';
import { memo, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type {
  HistoryPanelProps,
  HistoryResultProps,
} from '@/features/workspace-panel/types';

const HistoryResult = memo(({ chat, select }: HistoryResultProps) => {
  return (
    <Button
      className={panelClasses('list-action')}
      onClick={() => select(chat.id)}
    >
      {chat.title}
    </Button>
  );
});

export default function HistoryPanel({ select }: HistoryPanelProps) {
  const chats = useChatStore((state) => state.summaries);
  const search = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    const field = search.current;
    queueMicrotask(() => {
      if (field?.closest('dialog[open]')) field.focus();
    });
  }, []);

  const [filter, setFilter] = useState('');
  const searchableChats = useMemo(
    () => chats.map((chat) => ({ chat, title: chat.title.toLowerCase() })),
    [chats],
  );
  const query = filter.toLowerCase();
  const matches = query
    ? searchableChats.filter(({ title }) => title.includes(query))
    : searchableChats;

  return (
    <>
      <Input
        className={panelClasses('field')}
        ref={search}
        aria-label="Search conversations"
        placeholder="Search conversations"
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <Box className={panelClasses('list')}>
        {matches.map(({ chat }) => (
          <HistoryResult key={chat.id} chat={chat} select={select} />
        ))}
        {matches.length === 0 && (
          <Text className={panelClasses('description')}>
            No conversations found.
          </Text>
        )}
      </Box>
    </>
  );
}
