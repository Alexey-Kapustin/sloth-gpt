import type { NamedElementProps } from '@/shared/ui/types';

export function Heading(props: NamedElementProps<'h2'>) {
  return <h2 {...props} />;
}
