import type { NamedElementProps } from '@/shared/ui/types';

export function ListItem(props: NamedElementProps<'li'>) {
  return <li {...props} />;
}
