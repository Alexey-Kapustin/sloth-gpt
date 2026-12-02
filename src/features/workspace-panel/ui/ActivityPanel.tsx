import { Text } from '@/shared/ui';
import { panelClasses } from '@/features/workspace-panel/ui/panelClasses';
import type { WorkspacePanelProps } from '@/features/workspace-panel/types';

export default function ActivityPanel({
  chats,
}: Pick<WorkspacePanelProps, 'chats'>) {
  const today = chats.filter((chat) => chat.period === 'today');

  return (
    <Text className={panelClasses('description')}>
      {today.length} conversations today · {chats.length} conversations in your
      history.
    </Text>
  );
}
