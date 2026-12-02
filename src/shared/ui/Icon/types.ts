export type IconName =
  | 'home'
  | 'activity'
  | 'profile'
  | 'calendar'
  | 'bolt'
  | 'bell'
  | 'settings'
  | 'crown'
  | 'compose'
  | 'cpu'
  | 'close'
  | 'store'
  | 'bulb'
  | 'sparkle'
  | 'group-caret'
  | 'model-caret'
  | 'sun'
  | 'moon'
  | 'menu'
  | 'previous'
  | 'next'
  | 'speak'
  | 'copy'
  | 'repeat'
  | 'dislike'
  | 'wand'
  | 'attach'
  | 'microphone'
  | 'send';

export interface IconProps {
  name: IconName;
  className?: string;
}
