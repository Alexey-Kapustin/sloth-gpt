import type { Panel } from '@/features/workspace-panel';
import type { IconName } from '@/shared/ui';

export const shortcuts: [IconName, Panel][] = [
  ['activity', 'Activity'],
  ['profile', 'Profile'],
  ['calendar', 'Calendar'],
  ['bolt', 'Shortcuts'],
  ['bell', 'Notifications'],
];
export const links: [IconName, Panel][] = [
  ['cpu', 'Explore GPTs'],
  ['store', 'GPT Store'],
  ['bulb', 'Custom Instructions'],
];
