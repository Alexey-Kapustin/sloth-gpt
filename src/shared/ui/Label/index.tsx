import type { NamedElementProps } from '@/shared/ui/types';

export function Label(props: NamedElementProps<'label'>) {
  return <label {...props} />;
}
