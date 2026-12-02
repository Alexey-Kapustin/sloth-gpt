import type { NamedElementProps } from '@/shared/ui/types';

export function Button({
  type = 'button',
  ...props
}: NamedElementProps<'button'>) {
  return <button type={type} {...props} />;
}
