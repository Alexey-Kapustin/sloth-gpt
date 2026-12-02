import { Box, Button } from '@/shared/ui';
import { panelClasses } from '@/features/workspace-panel/ui/panelClasses';
import { assistants } from '@/features/workspace-panel/constants';
import type { WorkspacePanelProps } from '@/features/workspace-panel/types';

export default function AssistantsPanel({
  start,
}: Pick<WorkspacePanelProps, 'start'>) {
  return (
    <Box className={panelClasses('list')}>
      {assistants.map((name) => (
        <Button
          className={panelClasses('list-action')}
          key={name}
          onClick={() => start(name)}
        >
          {name}
        </Button>
      ))}
    </Box>
  );
}
