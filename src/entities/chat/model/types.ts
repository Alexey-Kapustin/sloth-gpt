export type Period = 'today' | 'previous';

export interface ChatSummary {
  id: string;
  title: string;
  period: Period;
}

export interface Answer {
  text: string;
  points?: string[];
  image?: string;
}

export interface Message extends Answer {
  id: string;
  role: 'user' | 'assistant';
  time: string;
  alternatives?: Answer[];
}

export interface Chat extends ChatSummary {
  messages: Message[];
}
