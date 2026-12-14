import { useEffect, useRef, useState } from 'react';

type Recognition = {
  onresult: ((event: { results: { transcript: string }[][] }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
};

type SpeechRecognitionWindow = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};

const unavailable =
  'Voice input is unavailable in this browser. You can type your message.';
const failed =
  'Voice input stopped. Check microphone access or type a message.';

function clearHandlers(speech: Recognition) {
  speech.onresult = null;
  speech.onerror = null;
  speech.onend = null;
}

export function useDictation(onTranscript: (text: string) => void) {
  const [listening, setListening] = useState(false);
  const [notice, setNotice] = useState('');
  const recognition = useRef<Recognition | null>(null);

  useEffect(() => {
    return () => {
      const speech = recognition.current;
      if (!speech) return;
      recognition.current = null;
      clearHandlers(speech);
      speech.abort();
    };
  }, []);

  function finish() {
    const speech = recognition.current;
    if (speech) clearHandlers(speech);
    recognition.current = null;
    setListening(false);
  }

  function showError() {
    finish();
    setNotice(failed);
  }

  function toggle() {
    const active = recognition.current;
    if (active) {
      finish();
      active.abort();
      return;
    }

    const browser = window as SpeechRecognitionWindow;
    const API = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
    if (!API) {
      setNotice(unavailable);
      return;
    }

    try {
      const speech = new API();
      recognition.current = speech;
      speech.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript;
        if (transcript) onTranscript(transcript);
      };
      speech.onerror = showError;
      speech.onend = finish;
      setNotice('');
      setListening(true);
      speech.start();
    } catch {
      showError();
    }
  }

  return { listening, notice, toggle, clearNotice: () => setNotice('') };
}
