import { Label, Option, Select, Space } from '@/shared/ui';
import { panelClasses } from '@/features/workspace-panel/ui/panelClasses';
import { useTheme, type Theme } from '@/shared/lib/theme';

export default function SettingsPanel() {
  const { theme, setTheme } = useTheme();

  return (
    <Label className={panelClasses('label')}>
      Appearance
      <Space />
      <Select
        className={panelClasses('field')}
        value={theme}
        onChange={(event) => setTheme(event.target.value as Theme)}
      >
        <Option className={panelClasses('theme-option')} value="light">
          Light
        </Option>
        <Option className={panelClasses('theme-option')} value="dark">
          Dark
        </Option>
      </Select>
    </Label>
  );
}
