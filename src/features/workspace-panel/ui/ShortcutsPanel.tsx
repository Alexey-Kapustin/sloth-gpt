import { KeyboardKey, Space, Text } from '@/shared/ui';
import { panelClasses } from '@/features/workspace-panel/ui/panelClasses';

export default function ShortcutsPanel() {
  return (
    <Text className={panelClasses('description')}>
      <KeyboardKey className={panelClasses('key')}>Enter</KeyboardKey> sends
      your message.
      <Space />
      <KeyboardKey className={panelClasses('key')}>Escape</KeyboardKey> closes a
      dialog.
    </Text>
  );
}
