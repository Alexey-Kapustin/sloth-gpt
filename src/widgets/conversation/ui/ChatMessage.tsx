import breakpoints from '@/shared/styles/breakpoints.module.scss';
import {
  Article,
  Badge,
  Box,
  Header,
  Image,
  Inline,
  ListItem,
  OrderedList,
  Picture,
  PictureSource,
  Strong,
  Text,
} from '@/shared/ui';
import { bem } from '@/shared/lib/bem';
import { startVisualTransition } from '@/shared/lib/startVisualTransition';
import { memo, useState, ViewTransition } from 'react';
import { ResponseActions } from '@/features/response-actions';
import type { ChatMessageProps } from '@/widgets/conversation/types';
import '@/widgets/conversation/ui/message.scss';

const messageClass = bem('message');

export const ChatMessage = memo(({ message, first }: ChatMessageProps) => {
  const [index, setIndex] = useState<number>(0);
  const count = 1 + (message.alternatives?.length ?? 0);
  const answer = message.alternatives?.[index - 1] ?? message;
  const user = message.role === 'user';
  const isFirstUserMessage = first && user;
  const content = answer.image ? (
    <Image
      className={messageClass('image')}
      src={answer.image}
      alt={answer.text}
    />
  ) : (
    <Box className={messageClass('bubble', { first: isFirstUserMessage })}>
      <Text className={messageClass('text')}>{answer.text}</Text>
      {answer.points && (
        <OrderedList className={messageClass('points')}>
          {answer.points.map((point) => (
            <ListItem className={messageClass('point')} key={point}>
              {point}
            </ListItem>
          ))}
        </OrderedList>
      )}
    </Box>
  );

  return (
    <Article className={messageClass({ first: isFirstUserMessage })}>
      {user ? (
        <Image
          className={messageClass('avatar', { first: isFirstUserMessage })}
          src="/assets/user-avatar.png"
          alt=""
        />
      ) : (
        <Badge className={messageClass('avatar')}>
          <Picture className={messageClass('bot-picture')}>
            <PictureSource
              className={messageClass('bot-source')}
              media={`(max-width: ${breakpoints.mobileMax})`}
              srcSet="/assets/bot-mobile.svg"
            />
            <Image
              className={messageClass('bot-icon')}
              src="/assets/bot.svg"
              alt=""
            />
          </Picture>
        </Badge>
      )}
      <Box className={messageClass('body')}>
        <Header className={messageClass('header')}>
          <Strong className={messageClass('author')}>
            {user ? 'You' : 'slothGPT'}
          </Strong>
          <Inline className={messageClass('time')}>{message.time}</Inline>
        </Header>
        {count > 1 ? (
          <ViewTransition default="none" update="chat-content">
            {content}
          </ViewTransition>
        ) : (
          content
        )}
        {count > 1 && (
          <ResponseActions
            count={count}
            index={index}
            change={(nextIndex) =>
              startVisualTransition(() => setIndex(nextIndex))
            }
            text={answer.text}
          />
        )}
      </Box>
    </Article>
  );
});
