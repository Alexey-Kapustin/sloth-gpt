import type { PropsWithChildren } from 'react';
import { Inline } from '@/shared/ui/Inline';
import '@/shared/ui/Badge/badge.scss';

export function Badge({
  className,
  children,
}: PropsWithChildren<{ className: string }>) {
  return <Inline className={`badge ${className}`}>{children}</Inline>;
}
