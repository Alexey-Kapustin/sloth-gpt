import type { NamedElementProps } from '@/shared/ui/types';

export function Box(props: NamedElementProps<'div'>) {
  return <div {...props} />;
}
