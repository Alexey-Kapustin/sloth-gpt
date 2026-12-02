import type { NamedElementProps } from '@/shared/ui/types';

export function TextArea(props: NamedElementProps<'textarea'>) {
  return <textarea {...props} />;
}
