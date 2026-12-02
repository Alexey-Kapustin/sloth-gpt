import { initialChats } from '@/entities/chat/data/chats';
import { chatStorageKey } from '@/entities/chat/model/constants';
import type { Answer, Chat, Message } from '@/entities/chat/model/types';
import { createLogger } from '@/shared/lib/logger';
import {
  readStorage,
  warnStorageError,
  writeStorage,
} from '@/shared/lib/storage';

const logger = createLogger('storage');

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isAnswer(value: unknown): value is Answer {
  return (
    isRecord(value) &&
    typeof value.text === 'string' &&
    (value.image === undefined || typeof value.image === 'string') &&
    (value.points === undefined ||
      (Array.isArray(value.points) &&
        value.points.every((point) => typeof point === 'string')))
  );
}

function isMessage(value: unknown): value is Message {
  return (
    isRecord(value) &&
    isAnswer(value) &&
    typeof value.id === 'string' &&
    typeof value.time === 'string' &&
    (value.role === 'user' || value.role === 'assistant') &&
    (value.alternatives === undefined ||
      (Array.isArray(value.alternatives) && value.alternatives.every(isAnswer)))
  );
}

function isChat(value: unknown): value is Chat {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    (value.period === 'today' || value.period === 'previous') &&
    Array.isArray(value.messages) &&
    value.messages.every(isMessage)
  );
}

export function loadChats(): Chat[] {
  const raw = readStorage('session', chatStorageKey);
  if (raw === null) return initialChats;

  try {
    const saved: unknown = JSON.parse(raw);
    if (Array.isArray(saved) && saved.length > 0 && saved.every(isChat))
      return saved;
    logger.warn('Invalid chat history', {
      operation: 'decode',
      area: 'session',
      key: chatStorageKey,
    });
  } catch (error) {
    warnStorageError('decode', 'session', chatStorageKey, error);
  }
  return initialChats;
}

export function saveChats(chats: Chat[]) {
  let json: string;
  try {
    json = JSON.stringify(chats);
  } catch (error) {
    warnStorageError('encode', 'session', chatStorageKey, error);
    return;
  }
  writeStorage('session', chatStorageKey, json);
}
