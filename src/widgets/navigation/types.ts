import type { ChatSummary } from '@/entities/chat';
import type { Panel } from '@/features/workspace-panel';

export interface NavigationProps {
  chats: ChatSummary[];
  active: string;
  select: (id: string) => void;
  open: (panel: Panel) => void;
  create: () => void;
  drawer: boolean;
  toggleDrawer: () => void;
}

export interface HistoryGroupProps {
  title: string;
  chats: ChatSummary[];
  active: string;
  select: (id: string) => void;
  totalSuffix?: string;
}

export interface ToolbarProps {
  open: (panel: Panel) => void;
}
