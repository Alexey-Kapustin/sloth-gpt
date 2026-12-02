import { memo } from 'react';
import {
  Box,
  Button,
  Header,
  Icon,
  IconButton,
  PortraitButton,
} from '@/shared/ui';
import { bem } from '@/shared/lib/bem';
import { useTheme } from '@/shared/lib/theme';
import type { ToolbarProps } from '@/widgets/navigation/types';
import '@/widgets/navigation/ui/toolbar.scss';

const toolbar = bem('toolbar');

export const Toolbar = memo(({ open }: ToolbarProps) => {
  const { theme, setTheme } = useTheme();
  return (
    <Header className={toolbar()}>
      <Button className={toolbar('model')} onClick={() => open('Model')}>
        sloth GPT 7.0 <Icon name="model-caret" />
      </Button>
      <Box className={toolbar('themes')}>
        <IconButton
          icon="sun"
          label="Light theme"
          aria-pressed={theme === 'light'}
          onClick={() => setTheme('light')}
        />
        <IconButton
          icon="moon"
          label="Dark theme"
          aria-pressed={theme === 'dark'}
          onClick={() => setTheme('dark')}
        />
      </Box>
      <Box className={toolbar('actions')}>
        <IconButton
          icon="menu"
          outlined
          label="Search chat history"
          onClick={() => open('History')}
        />
        <IconButton
          icon="settings"
          outlined
          label="Settings"
          onClick={() => open('Settings')}
        />
        <PortraitButton
          online
          image="/assets/user-avatar.png"
          label="Your profile"
          onClick={() => open('Profile')}
        />
      </Box>
    </Header>
  );
});
