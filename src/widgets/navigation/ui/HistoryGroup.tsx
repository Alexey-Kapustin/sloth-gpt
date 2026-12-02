import { Button, Icon, Inline, Section, Strong } from '@/shared/ui';
import { bem } from '@/shared/lib/bem';
import { Activity, memo, useState } from 'react';
import type { HistoryGroupProps } from '@/widgets/navigation/types';
import '@/widgets/navigation/ui/history-group.scss';

const historyGroup = bem('history-group');

export const HistoryGroup = memo(
  ({ title, chats, active, select, totalSuffix = '' }: HistoryGroupProps) => {
    const [expanded, setExpanded] = useState(true);
    return (
      <Section className={historyGroup()}>
        <Button
          className={historyGroup('heading')}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          <Strong className={historyGroup('title')}>{title}</Strong>
          <Inline className={historyGroup('count')}>
            {chats.length}
            {totalSuffix}
          </Inline>
          <Icon
            className={historyGroup('caret', { collapsed: !expanded })}
            name="group-caret"
          />
        </Button>
        <Activity mode={expanded ? 'visible' : 'hidden'}>
          {chats.slice(0, 5).map((chat) => (
            <Button
              key={chat.id}
              title={chat.title}
              aria-current={chat.id === active ? 'page' : undefined}
              className={historyGroup('chat')}
              onClick={() => select(chat.id)}
            >
              {chat.title}
            </Button>
          ))}
        </Activity>
      </Section>
    );
  },
);
