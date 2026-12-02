import { Text } from '@/shared/ui';
import { panelClasses } from '@/features/workspace-panel/ui/panelClasses';

export default function TermsPanel() {
  return (
    <Text className={panelClasses('description')}>
      This demo uses simulated replies. Your conversations are stored in this
      browser tab for the current session.
    </Text>
  );
}
