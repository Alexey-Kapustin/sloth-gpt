import { Button } from '@/shared/ui/Button';
import { Icon } from '@/shared/ui/Icon';
import { bem } from '@/shared/lib/bem';
import '@/shared/ui/CloseButton/close-button.scss';

type CloseButtonProps = {
  className?: string;
  label: string;
  onClick: () => void;
};

const classes = bem('close-button');

export function CloseButton({ className, label, onClick }: CloseButtonProps) {
  return (
    <Button
      className={classes({ className: !!className })}
      aria-label={label}
      onClick={onClick}
    >
      <Icon name="close" />
    </Button>
  );
}
