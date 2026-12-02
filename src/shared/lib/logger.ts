type LogLevel = 'debug' | 'info' | 'warn' | 'error';
type LogContext = Readonly<Record<string, unknown>>;

export function createLogger(scope: string) {
  function log(level: LogLevel, message: string, context?: LogContext) {
    if (level === 'debug' && !import.meta.env.DEV) return;

    const prefix = `[${scope}] [${level.toUpperCase()}] ${message}`;
    if (context === undefined) {
      console[level](prefix);
    } else {
      console[level](prefix, context);
    }
  }

  return {
    debug: (message: string, context?: LogContext) =>
      log('debug', message, context),
    info: (message: string, context?: LogContext) =>
      log('info', message, context),
    warn: (message: string, context?: LogContext) =>
      log('warn', message, context),
    error: (message: string, context?: LogContext) =>
      log('error', message, context),
  };
}
