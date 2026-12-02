import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import { App } from '@/app/App';
import { ErrorBoundary } from '@/app/error-boundary/ErrorBoundary';
import '@/app/styles/global.scss';

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
