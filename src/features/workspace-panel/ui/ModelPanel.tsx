import { LineBreak, Strong, Text } from '@/shared/ui';
import { panelClasses } from '@/features/workspace-panel/ui/panelClasses';

export default function ModelPanel() {
  return (
    <Text className={panelClasses('description')}>
      <Strong className={panelClasses('model-name')}>sloth GPT 7.0</Strong>
      <LineBreak className={panelClasses('model-break')} />
      Current model for this demo workspace.
    </Text>
  );
}
