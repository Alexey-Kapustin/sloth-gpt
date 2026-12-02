import type { NamedElementProps } from '@/shared/ui/types';

export function Input(props: NamedElementProps<'input'>) {
  return <input {...props} />;
}
