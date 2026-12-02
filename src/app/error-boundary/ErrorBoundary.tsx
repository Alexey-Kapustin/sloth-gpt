import { Component, type ErrorInfo, type PropsWithChildren } from 'react';
import { createLogger } from '@/shared/lib/logger';
import { Button, Main, PageTitle } from '@/shared/ui';
import { bem } from '@/shared/lib/bem';
import '@/app/error-boundary/error-boundary.scss';

const appClass = bem('app');
const logger = createLogger('ErrorBoundary');

type State = { hasError: boolean };

export class ErrorBoundary extends Component<PropsWithChildren, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    logger.error('Failed to render workspace', {
      error,
      componentStack: info.componentStack,
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <Main className={appClass('error')}>
          <PageTitle className={appClass('error-title')}>
            Something went wrong with the workspace.
          </PageTitle>
          <Button
            className={appClass('reload')}
            onClick={() => window.location.reload()}
          >
            Reload workspace
          </Button>
        </Main>
      );
    }

    return this.props.children;
  }
}
