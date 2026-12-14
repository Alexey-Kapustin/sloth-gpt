import {
  Box,
  Button,
  CloseButton,
  Footer,
  Form,
  IconButton,
  Input,
  Space,
  Text,
} from '@/shared/ui';
import { bem } from '@/shared/lib/bem';
import { useCallback, useRef, useState, type SubmitEvent } from 'react';
import { useDictation } from '@/features/send-message/model/useDictation';
import type { ComposerProps } from '@/features/send-message/types';
import '@/features/send-message/ui/composer.scss';

const composer = bem('composer');

export function Composer({ send, terms }: ComposerProps) {
  const [draft, setDraft] = useState<string>('');
  const [file, setFile] = useState<File | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const {
    listening,
    notice,
    toggle: dictate,
    clearNotice,
  } = useDictation((transcript) =>
    setDraft((value) => [value, transcript].filter(Boolean).join(' ')),
  );

  function submit(event: SubmitEvent) {
    event.preventDefault();
    const text = [draft.trim(), file?.name].filter(Boolean).join('\n');
    if (!text) return;
    send(text);
    setDraft('');
    setFile(null);
    clearNotice();
  }

  const attach = useCallback(() => input.current?.click(), []);

  return (
    <Footer className={composer()}>
      {file && (
        <Box className={composer('notice')}>
          {file.name}
          <Space />
          <CloseButton
            label="Remove attachment"
            onClick={() => setFile(null)}
          />
        </Box>
      )}
      {(notice || listening) && (
        <Text className={composer('notice')} role="status">
          {listening ? 'Listening…' : notice}
        </Text>
      )}
      <Form className={composer('form')} onSubmit={submit}>
        <Input
          className={composer('file-input')}
          hidden
          ref={input}
          type="file"
          onChange={(event) => {
            setFile(event.target.files?.[0] ?? null);
            event.target.value = '';
          }}
        />
        <IconButton icon="attach" label="Attach file name" onClick={attach} />
        <Input
          className={composer('input')}
          aria-label="Message"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Message slothGPT..."
        />
        <IconButton
          icon="microphone"
          label={listening ? 'Stop dictation' : 'Dictate message'}
          aria-pressed={listening}
          onClick={dictate}
        />
        <IconButton
          type="submit"
          className={composer('send')}
          icon="send"
          label="Send message"
          disabled={!draft.trim() && !file}
        />
      </Form>
      <Text className={composer('terms')}>
        slothGPT can make mistakes. Check our
        <Space />
        <Button className={composer('terms-link')} onClick={terms}>
          Terms &amp; Conditions.
        </Button>
      </Text>
    </Footer>
  );
}
