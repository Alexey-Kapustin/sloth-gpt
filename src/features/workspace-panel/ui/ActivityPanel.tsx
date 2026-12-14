import { Text } from '@/shared/ui';
import { useChatStore } from '@/entities/chat';
import { panelClasses } from '@/features/workspace-panel/ui/panelClasses';

export default function ActivityPanel() {
  const chats = useChatStore((state) => state.summaries);
  const today = chats.filter((chat) => chat.period === 'today');

  return (
    <Text className={panelClasses('description')}>
      {today.length} conversations today · {chats.length} conversations in your
      history.
    </Text>
  );
}
