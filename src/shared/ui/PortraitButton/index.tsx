import { Button } from '@/shared/ui/Button';
import { Image } from '@/shared/ui/Image';
import { bem } from '@/shared/lib/bem';
import '@/shared/ui/PortraitButton/portrait-button.scss';

const portrait = bem('portrait-button');

type PortraitButtonProps = {
  image: string;
  label: string;
  online?: boolean;
  large?: boolean;
  onClick: () => void;
};

export function PortraitButton({
  image,
  label,
  online,
  large,
  onClick,
}: PortraitButtonProps) {
  return (
    <Button
      className={portrait({ online, large })}
      aria-label={label}
      onClick={onClick}
    >
      <Image className={portrait('image')} src={image} alt="" />
    </Button>
  );
}
