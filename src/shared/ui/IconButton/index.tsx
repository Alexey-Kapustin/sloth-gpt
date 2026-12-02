import { memo } from 'react';
import { Button } from '@/shared/ui/Button';
import { bem } from '@/shared/lib/bem';
import { Icon } from '@/shared/ui/Icon';
import type { IconButtonProps } from '@/shared/ui/IconButton/types';
import '@/shared/ui/IconButton/icon-button.scss';

const iconButton = bem('icon-button');

export const IconButton = memo(
  ({ icon, label, className, outlined, size, ...props }: IconButtonProps) => {
    return (
      <Button
        type="button"
        className={[
          iconButton({
            outlined,
            compact: size === 'compact',
            large: size === 'large',
          }),
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        aria-label={label}
        title={label}
        {...props}
      >
        <Icon name={icon} />
      </Button>
    );
  },
);
