import { memo, useLayoutEffect, useMemo, useRef, ViewTransition } from 'react';
import {
  Aside,
  Badge,
  Box,
  Button,
  Header,
  Icon,
  IconButton,
  Image,
  Inline,
  Logo,
  Nav,
  PageTitle,
  PortraitButton,
  SmallText,
  Strong,
} from '@/shared/ui';
import { bem } from '@/shared/lib/bem';
import { initialChatId } from '@/entities/chat';
import { links, shortcuts } from '@/widgets/navigation/constants';
import type { NavigationProps } from '@/widgets/navigation/types';
import { HistoryGroup } from '@/widgets/navigation/ui/HistoryGroup';
import '@/widgets/navigation/ui/navigation.scss';

const rail = bem('rail');
const sidebar = bem('sidebar');

function sameNavigationProps(previous: NavigationProps, next: NavigationProps) {
  if (
    previous.active !== next.active ||
    previous.drawer !== next.drawer ||
    previous.select !== next.select ||
    previous.open !== next.open ||
    previous.create !== next.create ||
    previous.toggleDrawer !== next.toggleDrawer
  )
    return false;

  if (previous.chats === next.chats) return true;
  if (previous.chats.length !== next.chats.length) return false;

  return previous.chats.every((chat, index) => {
    const other = next.chats[index];
    return (
      chat === other ||
      (chat.id === other.id &&
        chat.title === other.title &&
        chat.period === other.period)
    );
  });
}

function ChatNavigation({
  active,
  select,
  open,
  create,
  chats,
  drawer,
  toggleDrawer,
}: NavigationProps) {
  const menuButton = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(drawer);

  useLayoutEffect(() => {
    if (wasOpen.current && !drawer) {
      menuButton.current?.focus({ preventScroll: true });
    }
    wasOpen.current = drawer;
  }, [drawer]);

  const today = useMemo(
    () => chats.filter((chat) => chat.period === 'today'),
    [chats],
  );
  const previous = useMemo(
    () => chats.filter((chat) => chat.period === 'previous'),
    [chats],
  );
  return (
    <>
      <Nav className={rail()} aria-label="Workspace">
        <Box className={rail('brand')}>
          <Logo />
          <Image
            className={rail('wordmark')}
            src="/assets/wordmark.svg"
            alt="slothui"
          />
        </Box>
        <Box className={rail('links')}>
          <IconButton
            size="large"
            icon="home"
            className={rail('home')}
            label="Chat home"
            onClick={() => select(initialChatId)}
          />
          {shortcuts.map(([icon, panel]) => (
            <IconButton
              key={panel}
              size="large"
              icon={icon}
              label={panel}
              onClick={() => open(panel)}
            />
          ))}
        </Box>
        <Box className={rail('bottom')}>
          <IconButton
            size="large"
            icon="settings"
            label="Workspace settings"
            onClick={() => open('Settings')}
          />
          <PortraitButton
            large
            image="/assets/workspace-avatar.png"
            label="Workspace profile"
            onClick={() => open('Profile')}
          />
        </Box>
        <IconButton
          ref={menuButton}
          className={rail('menu')}
          icon="menu"
          label="Toggle sidebar"
          aria-expanded={drawer}
          onClick={toggleDrawer}
        />
      </Nav>
      {drawer && (
        <ViewTransition
          default="none"
          enter="drawer-backdrop"
          exit="drawer-backdrop"
        >
          <Button
            className={sidebar('backdrop')}
            aria-label="Close sidebar"
            onClick={toggleDrawer}
          />
        </ViewTransition>
      )}
      <Aside className={sidebar({ open: drawer })} aria-label="Chat sidebar">
        <Header className={sidebar('brand')}>
          <Icon name="crown" />
          <PageTitle className={sidebar('title')}>slothGPT</PageTitle>
          <IconButton
            className={sidebar('new-chat')}
            icon="compose"
            outlined
            label="New chat"
            onClick={() => create()}
          />
        </Header>
        <Box className={sidebar('scroll')}>
          <Nav className={sidebar('links')} aria-label="GPT tools">
            {links.map(([icon, panel]) => (
              <Button
                key={panel}
                className={sidebar('link')}
                onClick={() => open(panel)}
              >
                <Icon name={icon} />
                {panel}
              </Button>
            ))}
          </Nav>
          <HistoryGroup
            title="Today"
            totalSuffix=" Total"
            chats={today}
            active={active}
            select={select}
          />
          <HistoryGroup
            title="Previous 7 Days"
            chats={previous}
            active={active}
            select={select}
          />
        </Box>
        <Button
          className={sidebar('upgrade')}
          onClick={() => open('Upgrade Plan')}
        >
          <Badge className={sidebar('upgrade-badge')}>
            <Icon name="sparkle" />
          </Badge>
          <Inline className={sidebar('upgrade-details')}>
            <Strong className={sidebar('upgrade-title')}>Upgrade Plan</Strong>
            <SmallText className={sidebar('upgrade-description')}>
              Get GPT-8 and more
            </SmallText>
          </Inline>
        </Button>
      </Aside>
    </>
  );
}

export const Navigation = memo(ChatNavigation, sameNavigationProps);
