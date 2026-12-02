import { Box, Main } from '@/shared/ui';
import { startVisualTransition } from '@/shared/lib/startVisualTransition';
import { bem } from '@/shared/lib/bem';
import {
  Activity,
  useCallback,
  useEffect,
  useMemo,
  useState,
  ViewTransition,
} from 'react';
import { initialChatId, useChats } from '@/entities/chat';
import WorkspacePanel, { type Panel } from '@/features/workspace-panel';
import { Navigation, Toolbar } from '@/widgets/navigation';
import { Thread } from '@/pages/chat/ui/Thread';
import '@/pages/chat/ui/workspace.scss';

const workspace = bem('workspace');

export default function ChatPage() {
  const { chats, createChat, sendMessage } = useChats();
  const [active, setActive] = useState(initialChatId);
  const chat = useMemo(
    () => chats.find((item) => item.id === active) ?? chats[0],
    [chats, active],
  );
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
    setActive(id);
    setDrawer(false);
    setPanel(null);
    window.scrollTo(0, 0);
  }, []);

  const select = useCallback(
    (id: string) => startVisualTransition(() => activateChat(id)),
    [activateChat],
  );

  const start = useCallback(
    (title?: string) => {
      startVisualTransition(() => activateChat(createChat(title)));
    },
    [activateChat, createChat],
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
        chats={chats}
        active={chat.id}
        select={select}
        open={open}
        create={start}
        drawer={drawer}
        toggleDrawer={toggleDrawer}
      />
      <Main className={workspace('main')}>
        <Toolbar open={open} />
        <Thread
          key={chat.id}
          chat={chat}
          sendMessage={sendMessage}
          terms={openTerms}
        />
      </Main>
      <Activity mode={panel ? 'visible' : 'hidden'}>
        <ViewTransition
          default="none"
          enter="workspace-modal"
          exit="workspace-modal"
        >
          <WorkspacePanel
            panel={panel}
            chats={chats}
            close={closePanel}
            select={select}
            start={start}
          />
        </ViewTransition>
      </Activity>
    </Box>
  );
}
