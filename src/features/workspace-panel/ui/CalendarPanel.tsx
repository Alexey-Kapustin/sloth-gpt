import { Box, Button, Strong } from '@/shared/ui';
import { useChatStore } from '@/entities/chat';
import { panelClasses } from '@/features/workspace-panel/ui/panelClasses';
import type { HistoryPanelProps } from '@/features/workspace-panel/types';

export default function CalendarPanel({ select }: HistoryPanelProps) {
  const chats = useChatStore((state) => state.summaries);
  const today = chats.filter((chat) => chat.period === 'today');

  return (
    <Box className={panelClasses('list')}>
      <Strong className={panelClasses('list-title')}>
        Today's conversations
      </Strong>
      {today.map((chat) => (
        <Button
          className={panelClasses('list-action')}
          key={chat.id}
          onClick={() => select(chat.id)}
        >
          {chat.title}
        </Button>
      ))}
    </Box>
  );
}
