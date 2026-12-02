import { Loader } from '@/shared/ui';
import { bem } from '@/shared/lib/bem';
import { lazy, Suspense } from 'react';
import { ThemeProvider } from '@/app/providers/theme';
import '@/app/styles/app.scss';

const appClass = bem('app');
const ChatPage = lazy(() => import('@/pages/chat'));

export function App() {
  return (
    <ThemeProvider>
      <Suspense
        fallback={
          <Loader className={appClass('loading')} label="Loading workspace…" />
        }
      >
        <ChatPage />
      </Suspense>
    </ThemeProvider>
  );
}
