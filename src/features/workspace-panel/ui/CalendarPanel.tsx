import { Box, Button, Strong } from '@/shared/ui';
import { panelClasses } from '@/features/workspace-panel/ui/panelClasses';
import type { HistoryPanelProps } from '@/features/workspace-panel/types';

export default function CalendarPanel({ chats, select }: HistoryPanelProps) {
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
