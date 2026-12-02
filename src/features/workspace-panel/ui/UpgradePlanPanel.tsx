import { Text } from '@/shared/ui';
import { panelClasses } from '@/features/workspace-panel/ui/panelClasses';

export default function UpgradePlanPanel() {
  return (
    <Text className={panelClasses('description')}>
      Your current plan includes sloth GPT 7.0. Plan upgrades are unavailable in
      this demo.
    </Text>
  );
}
