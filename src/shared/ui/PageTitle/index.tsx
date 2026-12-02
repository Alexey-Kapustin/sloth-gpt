import type { NamedElementProps } from '@/shared/ui/types';

export function PageTitle(props: NamedElementProps<'h1'>) {
  return <h1 {...props} />;
}
