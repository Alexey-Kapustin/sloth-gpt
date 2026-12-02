import type { NamedElementProps } from '@/shared/ui/types';

export function Image(props: NamedElementProps<'img'>) {
  return <img {...props} />;
}
