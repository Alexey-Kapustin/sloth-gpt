import type { NamedElementProps } from '@/shared/ui/types';

export function Dialog(props: NamedElementProps<'dialog'>) {
  return <dialog {...props} />;
}
