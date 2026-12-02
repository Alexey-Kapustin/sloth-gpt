import type { NamedElementProps } from '@/shared/ui/types';

export function Article(props: NamedElementProps<'article'>) {
  return <article {...props} />;
}
