export interface ResponseActionsProps {
  index: number;
  count: number;
  change: (index: number) => void;
  text: string;
}
