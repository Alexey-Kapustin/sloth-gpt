import { createLogger } from '@/shared/lib/logger';

type StorageArea = 'local' | 'session';

const logger = createLogger('storage');

function getStorage(area: StorageArea) {
  return area === 'local' ? window.localStorage : window.sessionStorage;
}

export function warnStorageError(
  operation: 'read' | 'write' | 'decode' | 'encode',
  area: StorageArea,
  key: string,
  error: unknown,
) {
  const name = error instanceof Error ? error.name : 'UnknownError';
  logger.warn('Storage operation failed', {
    operation,
    area,
    key,
    error: name,
  });
}

export function readStorage(area: StorageArea, key: string): string | null {
  try {
    return getStorage(area).getItem(key);
  } catch (error) {
    warnStorageError('read', area, key, error);
    return null;
  }
}

export function writeStorage(
  area: StorageArea,
  key: string,
  value: string,
): boolean {
  try {
    getStorage(area).setItem(key, value);
    return true;
  } catch (error) {
    warnStorageError('write', area, key, error);
    return false;
  }
}
