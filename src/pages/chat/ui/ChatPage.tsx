import { Box, Main } from '@/shared/ui';
import { startVisualTransition } from '@/shared/lib/startVisualTransition';
import { bem } from '@/shared/lib/bem';
import {
  Activity,
  useCallback,
  useEffect,
  useState,
  ViewTransition,
} from 'react';
import { initialChatId, useChatStore } from '@/entities/chat';
import WorkspacePanel, { type Panel } from '@/features/workspace-panel';
import { Navigation, Toolbar } from '@/widgets/navigation';
import { Thread } from '@/pages/chat/ui/Thread';
import '@/pages/chat/ui/workspace.scss';

const workspace = bem('workspace');

function resolveChatId(id: string) {
  const { summaries } = useChatStore.getState();
  return summaries.find((chat) => chat.id === id)?.id ?? summaries[0].id;
}

export default function ChatPage() {
  const [activeId, setActiveId] = useState(() => resolveChatId(initialChatId));
  const [panel, setPanel] = useState<Panel | null>(null);
  const [drawer, setDrawer] = useState(false);

  const closeDrawer = useCallback(() => {
    startVisualTransition(() => setDrawer(false));
  }, []);

  useEffect(() => {
    if (!drawer) return;

    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer();
    };

    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [drawer, closeDrawer]);

  const activateChat = useCallback((id: string) => {
    setActiveId(id);
    setDrawer(false);
    setPanel(null);
    window.scrollTo(0, 0);
  }, []);

  const select = useCallback(
    (id: string) =>
      startVisualTransition(() => activateChat(resolveChatId(id))),
    [activateChat],
  );

  const start = useCallback(
    (title?: string) => {
      const id = useChatStore.getState().createChat(title);
      startVisualTransition(() => activateChat(id));
    },
    [activateChat],
  );

  const open = useCallback((value: Panel) => {
    startVisualTransition(() => {
      setDrawer(false);
      setPanel(value);
    });
  }, []);

  const closePanel = useCallback(() => {
    startVisualTransition(() => setPanel(null));
  }, []);

  const toggleDrawer = useCallback(() => {
    startVisualTransition(() => setDrawer((value) => !value));
  }, []);

  const openTerms = useCallback(() => open('Terms & Conditions'), [open]);

  return (
    <Box className={workspace()}>
      <Navigation
        active={activeId}
        select={select}
        open={open}
        create={start}
        drawer={drawer}
        toggleDrawer={toggleDrawer}
      />
      <Main className={workspace('main')}>
        <Toolbar open={open} />
        <Thread key={activeId} chatId={activeId} terms={openTerms} />
      </Main>
      <Activity mode={panel ? 'visible' : 'hidden'}>
        <ViewTransition
          default="none"
          enter="workspace-modal"
          exit="workspace-modal"
        >
          <WorkspacePanel
            panel={panel}
            close={closePanel}
            select={select}
            start={start}
          />
        </ViewTransition>
      </Activity>
    </Box>
  );
}
