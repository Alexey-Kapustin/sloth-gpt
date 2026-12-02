import type { ComponentProps } from 'react';
import type { IconName } from '@/shared/ui/Icon/types';

export type IconButtonProps = ComponentProps<'button'> & {
  icon: IconName;
  label: string;
  outlined?: boolean;
  size?: 'compact' | 'large';
};
