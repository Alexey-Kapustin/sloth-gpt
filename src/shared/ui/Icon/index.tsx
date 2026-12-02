import { Image } from '@/shared/ui/Image';
import type { IconProps } from '@/shared/ui/Icon/types';
import '@/shared/ui/Icon/icon.scss';

export function Icon({ name, className }: IconProps) {
  return (
    <Image
      className={className ? `icon ${className}` : 'icon'}
      src={`/assets/${name}.svg`}
      alt={name}
    />
  );
}
