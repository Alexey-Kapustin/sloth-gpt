import { Box, IconButton, Inline, SmallText } from '@/shared/ui';
import { bem } from '@/shared/lib/bem';
import { useState } from 'react';
import type { ResponseActionsProps } from '@/features/response-actions/types';
import '@/features/response-actions/ui/response-actions.scss';

const responseActions = bem('response-actions');

export function ResponseActions({
  index,
  count,
  change,
  text,
}: ResponseActionsProps) {
  const [disliked, setDisliked] = useState<boolean>(false);
  const [notice, setNotice] = useState<string>('');

  function next() {
    change((index + 1) % count);
    setNotice('');
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setNotice('Copied to clipboard.');
    } catch {
      setNotice('Clipboard access is unavailable.');
    }
  }

  function speak() {
    if (!window.speechSynthesis) {
      setNotice('Read aloud is unavailable in this browser.');
      return;
    }
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
  }

  return (
    <>
      <Box className={responseActions()}>
        <Box className={responseActions('pages')}>
          <IconButton
            size="compact"
            icon="previous"
            label="Previous response"
            onClick={() => change((index - 1 + count) % count)}
          />
          <Inline className={responseActions('counter')} aria-live="polite">
            {index + 1}/{count}
          </Inline>
          <IconButton
            size="compact"
            icon="next"
            label="Next response"
            onClick={next}
          />
        </Box>
        <Box className={responseActions('tools')}>
          <IconButton
            size="compact"
            icon="speak"
            label="Read aloud"
            onClick={speak}
          />
          <IconButton
            size="compact"
            icon="copy"
            label="Copy response"
            onClick={copy}
          />
          <IconButton
            size="compact"
            icon="repeat"
            label="Try another response"
            onClick={next}
          />
          <IconButton
            size="compact"
            icon="dislike"
            label="Dislike response"
            aria-pressed={disliked}
            onClick={() => setDisliked(!disliked)}
          />
          <IconButton
            size="compact"
            icon="wand"
            label="Explore another interpretation"
            onClick={() => change((index + 2) % count)}
          />
        </Box>
      </Box>
      {notice && (
        <SmallText className={responseActions('notice')} role="status">
          {notice}
        </SmallText>
      )}
    </>
  );
}
