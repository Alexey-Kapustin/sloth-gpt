import { Text } from '@/shared/ui';
import { panelClasses } from '@/features/workspace-panel/ui/panelClasses';

export default function NotificationsPanel() {
  return (
    <Text className={panelClasses('description')}>You’re all caught up.</Text>
  );
}
