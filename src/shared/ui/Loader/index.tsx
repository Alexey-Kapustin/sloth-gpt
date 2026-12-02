import { Box } from '@/shared/ui/Box';
import { Logo } from '@/shared/ui/Logo';
import { Text } from '@/shared/ui/Text';
import { bem } from '@/shared/lib/bem';
import '@/shared/ui/Loader/loader.scss';

type LoaderProps = {
  label: string;
  className?: string;
};

const loader = bem('loader');

export function Loader({ label, className }: LoaderProps) {
  return (
    <Box
      className={[loader(), className].filter(Boolean).join(' ')}
      role="status"
    >
      <Box className={loader('mark')} aria-hidden="true">
        <Logo />
      </Box>
      <Text className={loader('label')}>{label}</Text>
    </Box>
  );
}
