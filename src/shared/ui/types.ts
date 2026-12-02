import type { ComponentProps, JSX } from 'react';

export type NamedElementProps<Tag extends keyof JSX.IntrinsicElements> =
  ComponentProps<Tag> & { className: string };

export type { IconName, IconProps } from '@/shared/ui/Icon/types';
export type { IconButtonProps } from '@/shared/ui/IconButton/types';
