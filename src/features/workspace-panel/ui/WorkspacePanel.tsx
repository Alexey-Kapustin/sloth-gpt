import { Activity, useLayoutEffect, useRef } from 'react';
import { CloseButton, Dialog, Header, Heading } from '@/shared/ui';
import HistoryPanel from '@/features/workspace-panel/ui/HistoryPanel';
import InstructionsForm from '@/features/workspace-panel/ui/InstructionsForm';
import SettingsPanel from '@/features/workspace-panel/ui/SettingsPanel';
import ProfilePanel from '@/features/workspace-panel/ui/ProfilePanel';
import ActivityPanel from '@/features/workspace-panel/ui/ActivityPanel';
import CalendarPanel from '@/features/workspace-panel/ui/CalendarPanel';
import NotificationsPanel from '@/features/workspace-panel/ui/NotificationsPanel';
import ShortcutsPanel from '@/features/workspace-panel/ui/ShortcutsPanel';
import AssistantsPanel from '@/features/workspace-panel/ui/AssistantsPanel';
import ModelPanel from '@/features/workspace-panel/ui/ModelPanel';
import UpgradePlanPanel from '@/features/workspace-panel/ui/UpgradePlanPanel';
import TermsPanel from '@/features/workspace-panel/ui/TermsPanel';
import { panelClasses } from '@/features/workspace-panel/ui/panelClasses';
import type { WorkspacePanelProps } from '@/features/workspace-panel/types';
import '@/features/workspace-panel/ui/panel.scss';

export default function WorkspacePanel({
  panel,
  chats,
  close,
  select,
  start,
}: WorkspacePanelProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <Dialog
      className={panelClasses()}
      ref={dialog}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === dialog.current) {
          const bounds = dialog.current.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          )
            close();
        }
      }}
      aria-labelledby="panel-title"
    >
      <Header className={panelClasses('header')}>
        <Heading className={panelClasses('title')} id="panel-title">
          {panel}
        </Heading>
        <CloseButton
          className={panelClasses('close')}
          label="Close dialog"
          onClick={close}
        />
      </Header>
      <Activity mode={panel === 'History' ? 'visible' : 'hidden'}>
        <HistoryPanel chats={chats} select={select} />
      </Activity>
      <Activity mode={panel === 'Settings' ? 'visible' : 'hidden'}>
        <SettingsPanel />
      </Activity>
      <Activity mode={panel === 'Profile' ? 'visible' : 'hidden'}>
        <ProfilePanel />
      </Activity>
      <Activity mode={panel === 'Activity' ? 'visible' : 'hidden'}>
        <ActivityPanel chats={chats} />
      </Activity>
      <Activity mode={panel === 'Calendar' ? 'visible' : 'hidden'}>
        <CalendarPanel chats={chats} select={select} />
      </Activity>
      <Activity mode={panel === 'Notifications' ? 'visible' : 'hidden'}>
        <NotificationsPanel />
      </Activity>
      <Activity mode={panel === 'Shortcuts' ? 'visible' : 'hidden'}>
        <ShortcutsPanel />
      </Activity>
      <Activity
        mode={
          panel === 'Explore GPTs' || panel === 'GPT Store'
            ? 'visible'
            : 'hidden'
        }
      >
        <AssistantsPanel start={start} />
      </Activity>
      <Activity mode={panel === 'Custom Instructions' ? 'visible' : 'hidden'}>
        <InstructionsForm close={close} />
      </Activity>
      <Activity mode={panel === 'Model' ? 'visible' : 'hidden'}>
        <ModelPanel />
      </Activity>
      <Activity mode={panel === 'Upgrade Plan' ? 'visible' : 'hidden'}>
        <UpgradePlanPanel />
      </Activity>
      <Activity mode={panel === 'Terms & Conditions' ? 'visible' : 'hidden'}>
        <TermsPanel />
      </Activity>
    </Dialog>
  );
}
