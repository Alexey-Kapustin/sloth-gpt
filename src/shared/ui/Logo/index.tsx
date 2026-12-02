import { Image } from '@/shared/ui/Image';
import { Inline } from '@/shared/ui/Inline';
import { bem } from '@/shared/lib/bem';
import '@/shared/ui/Logo/logo.scss';

const logo = bem('logo');

export function Logo() {
  return (
    <Inline className={logo()} role="img" aria-label="slothui">
      <Image className={logo('letter')} alt="" src="/assets/logo-letter.svg" />
    </Inline>
  );
}
