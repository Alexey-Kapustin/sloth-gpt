import type { NamedElementProps } from '@/shared/ui/types';

export function Text(props: NamedElementProps<'p'>) {
  return <p {...props} />;
}
