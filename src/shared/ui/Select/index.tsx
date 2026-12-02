import type { NamedElementProps } from '@/shared/ui/types';

export function Select(props: NamedElementProps<'select'>) {
  return <select {...props} />;
}
