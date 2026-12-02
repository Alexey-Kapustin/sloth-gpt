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
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type SubmitEvent,
} from 'react';
import type {
  ComposerProps,
  Recognition,
  SpeechRecognitionWindow,
} from '@/features/send-message/types';
import '@/features/send-message/ui/composer.scss';

const composer = bem('composer');

export function Composer({ send, terms }: ComposerProps) {
  const [draft, setDraft] = useState<string>('');
  const [file, setFile] = useState<File | null>(null);
  const [notice, setNotice] = useState<string>('');
  const [listening, setListening] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const recognition = useRef<Recognition | null>(null);

  useEffect(() => {
    return () => recognition.current?.abort();
  }, []);

  function submit(event: SubmitEvent) {
    event.preventDefault();
    const text = [draft.trim(), file?.name].filter(Boolean).join('\n');
    if (!text) return;
    send(text);
    setDraft('');
    setFile(null);
    setNotice('');
  }

  const attach = useCallback(() => input.current?.click(), []);

  const dictate = useCallback(() => {
    if (listening) {
      recognition.current?.abort();
      return;
    }
    const browser = window as SpeechRecognitionWindow;
    const API = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
    if (!API) {
      setNotice(
        'Voice input is unavailable in this browser. You can type your message.',
      );
      return;
    }
    const speech = new API();
    recognition.current = speech;
    speech.onresult = (event) =>
      setDraft((value) =>
        [value, event.results[0][0].transcript].filter(Boolean).join(' '),
      );
    speech.onerror = () =>
      setNotice(
        'Voice input stopped. Check microphone access or type a message.',
      );
    speech.onend = () => setListening(false);
    setNotice('');
    speech.start();
    setListening(true);
  }, [listening]);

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
