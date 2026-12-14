import type { ChatSummary } from '@/entities/chat';

export type Panel =
  | 'History'
  | 'Activity'
  | 'Profile'
  | 'Calendar'
  | 'Shortcuts'
  | 'Notifications'
  | 'Settings'
  | 'Explore GPTs'
  | 'GPT Store'
  | 'Custom Instructions'
  | 'Upgrade Plan'
  | 'Model'
  | 'Terms & Conditions';

export interface WorkspacePanelProps {
  panel: Panel | null;
  close: () => void;
  select: (id: string) => void;
  start: (title: string) => void;
}

export interface HistoryPanelProps {
  select: (id: string) => void;
}

export interface HistoryResultProps {
  chat: ChatSummary;
  select: HistoryPanelProps['select'];
}

export interface InstructionsFormProps {
  close: () => void;
}
