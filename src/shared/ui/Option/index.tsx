import type { NamedElementProps } from '@/shared/ui/types';

export function Option(props: NamedElementProps<'option'>) {
  return <option {...props} />;
}
