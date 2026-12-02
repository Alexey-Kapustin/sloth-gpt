import { Box, Image, Strong, Text } from '@/shared/ui';
import { panelClasses } from '@/features/workspace-panel/ui/panelClasses';

export default function ProfilePanel() {
  return (
    <Box className={panelClasses('profile')}>
      <Image
        className={panelClasses('profile-avatar')}
        src="/assets/user-avatar.png"
        alt=""
      />
      <Box className={panelClasses('profile-details')}>
        <Strong className={panelClasses('profile-name')}>You</Strong>
        <Text className={panelClasses('description')}>
          Personal workspace · Free plan
        </Text>
      </Box>
    </Box>
  );
}
