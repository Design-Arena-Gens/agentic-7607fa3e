'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Dock from '@/components/desktop/dock';
import MenuBar from '@/components/desktop/menu-bar';
import ControlCenter from '@/components/desktop/control-center';
import Launchpad from '@/components/desktop/launchpad';
import NotificationCenter from '@/components/desktop/notification-center';
import LoginScreen from '@/components/desktop/login-screen';
import WindowFrame from '@/components/desktop/window-frame';
import DesktopIcon from '@/components/desktop/desktop-icon';
import { wallpapers } from '@/data/wallpapers';
import { desktopApps } from '@/data/apps';
import type { AppID, DesktopApp, WindowInstance } from '@/types/desktop';

const desktopIcons = [
  { title: 'macOS Design Kit', icon: '/icons/finder.svg', appId: 'finder' as AppID },
  { title: 'Aurora Tour.key', icon: '/icons/photos.svg', appId: 'photos' as AppID },
  { title: 'Launch Checklist', icon: '/icons/notes.svg', appId: 'notes' as AppID }
];

export default function DesktopShell() {
  const [unlocked, setUnlocked] = useState(false);
  const [wallpaperIndex, setWallpaperIndex] = useState(0);
  const [windows, setWindows] = useState<WindowInstance[]>([]);
  const [launchpadOpen, setLaunchpadOpen] = useState(false);
  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [notificationCenterOpen, setNotificationCenterOpen] = useState(false);
  const [activeAppId, setActiveAppId] = useState<AppID | null>(null);

  const zCounter = useRef(200);

  const wallpaper = wallpapers[wallpaperIndex];

  useEffect(() => {
    if (unlocked) {
      handleOpenApp('finder');
    }
  }, [unlocked]);

  const activeApp = useMemo<DesktopApp | null>(() => {
    if (!activeAppId) return desktopApps.find(app => app.id === 'finder') ?? null;
    return desktopApps.find(app => app.id === activeAppId) ?? desktopApps.find(app => app.id === 'finder') ?? null;
  }, [activeAppId]);

  const bringToFront = (windowId: string) => {
    const nextZ = ++zCounter.current;
    setWindows(prev =>
      prev.map(entry =>
        entry.id === windowId
          ? { ...entry, zIndex: nextZ, isFocused: true, isMinimized: false }
          : { ...entry, isFocused: entry.id === windowId ? true : false }
      )
    );
  };

  const handleOpenApp = (appId: AppID) => {
    const app = desktopApps.find(entry => entry.id === appId);
    if (!app) return;

    setActiveAppId(appId);
    setLaunchpadOpen(false);

    setWindows(prev => {
      const existing = prev.find(win => win.appId === appId);
      if (existing) {
        const nextZ = ++zCounter.current;
        return prev.map(win =>
          win.id === existing.id
            ? {
                ...win,
                zIndex: nextZ,
                isFocused: true,
                isMinimized: false
              }
            : { ...win, isFocused: false }
        );
      }

      const nextZ = ++zCounter.current;
      const newWindow: WindowInstance = {
        id: `${appId}-${Date.now()}`,
        appId,
        title: app.name,
        position: {
          x: app.window.initialPosition?.x ?? 160,
          y: app.window.initialPosition?.y ?? 120
        },
        size: {
          width: app.window.width,
          height: app.window.height
        },
        zIndex: nextZ,
        isFocused: true,
        isFullScreen: false,
        isMinimized: false
      };

      return [...prev.map(win => ({ ...win, isFocused: false })), newWindow];
    });
  };

  const handleCloseWindow = (windowId: string) => {
    setWindows(prev => {
      const closing = prev.find(win => win.id === windowId);
      const remaining = prev.filter(win => win.id !== windowId);

      if (closing?.isFocused) {
        const nextFocus = remaining
          .filter(win => !win.isMinimized)
          .sort((a, b) => b.zIndex - a.zIndex)[0];
        setActiveAppId(nextFocus?.appId ?? null);
      }

      if (!closing?.isFocused && activeAppId) {
        const stillOpen = remaining.some(win => win.appId === activeAppId && !win.isMinimized);
        if (!stillOpen) {
          const nextFocus = remaining.filter(win => !win.isMinimized).sort((a, b) => b.zIndex - a.zIndex)[0];
          setActiveAppId(nextFocus?.appId ?? null);
        }
      }

      return remaining;
    });
  };

  const handleMinimizeWindow = (windowId: string) => {
    setWindows(prev => {
      const next = prev.map(win =>
        win.id === windowId ? { ...win, isMinimized: true, isFocused: false } : win
      );

      const minimized = prev.find(win => win.id === windowId);
      if (minimized?.isFocused) {
        const nextFocus = next
          .filter(win => !win.isMinimized)
          .sort((a, b) => b.zIndex - a.zIndex)[0];
        setActiveAppId(nextFocus?.appId ?? null);
      }

      return next;
    });
  };

  const handleToggleFullScreen = (windowId: string) => {
    setWindows(prev =>
      prev.map(win => {
        if (win.id !== windowId) {
          return { ...win, isFocused: false };
        }

        const isEnteringFullScreen = !win.isFullScreen;
        const app = desktopApps.find(entry => entry.id === win.appId);
        const defaultWindow = app?.window;

        if (isEnteringFullScreen) {
          const width = typeof window !== 'undefined' ? window.innerWidth : 1440;
          const height = typeof window !== 'undefined' ? window.innerHeight - 40 : 900;
          return {
            ...win,
            isFullScreen: true,
            isFocused: true,
            zIndex: ++zCounter.current,
            position: { x: 0, y: 40 },
            size: { width, height }
          };
        }

        return {
          ...win,
          isFullScreen: false,
          isFocused: true,
          zIndex: ++zCounter.current,
          position: {
            x: defaultWindow?.initialPosition?.x ?? 160,
            y: defaultWindow?.initialPosition?.y ?? 120
          },
          size: {
            width: defaultWindow?.width ?? 960,
            height: defaultWindow?.height ?? 600
          }
        };
      })
    );
  };

  const handleDragStop = (windowId: string, x: number, y: number) => {
    setWindows(prev =>
      prev.map(win => (win.id === windowId ? { ...win, position: { x, y } } : win))
    );
  };

  const handleResizeStop = (windowId: string, width: number, height: number, x: number, y: number) => {
    setWindows(prev =>
      prev.map(win =>
        win.id === windowId
          ? { ...win, size: { width, height }, position: { x, y } }
          : win
      )
    );
  };

  const handleUnlock = () => {
    setUnlocked(true);
  };

  const handleToggleControlCenter = () => {
    setControlCenterOpen(open => !open);
    setNotificationCenterOpen(false);
  };

  const handleToggleNotificationCenter = () => {
    setNotificationCenterOpen(open => !open);
    setControlCenterOpen(false);
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden font-[var(--font-sf-pro)]">
      <div className="absolute inset-0">
        <motion.div
          key={wallpaper.id}
          className={`absolute inset-0 bg-gradient-to-br ${wallpaper.gradient}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=200 height=200 viewBox=0 0 100 100 xmlns=\'http://www.w3.org/2000/svg\'%3E%3Ccircle cx=\'1\' cy=\'1\' r=\'1\' fill=\'rgba(255,255,255,0.05)\'/%3E%3C/svg%3E')] opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/60" />
      </div>

      <LoginScreen visible={!unlocked} onUnlock={handleUnlock} />

      <AnimatePresence>{unlocked && <MenuBar activeApp={activeApp} menu={activeApp?.menu ?? []} onToggleControlCenter={handleToggleControlCenter} onToggleNotificationCenter={handleToggleNotificationCenter} />}</AnimatePresence>

      {unlocked && (
        <div className="relative h-full w-full pt-12">
          <div className="absolute left-16 top-28 flex flex-col gap-5">
            {desktopIcons.map(icon => (
              <DesktopIcon key={icon.title} title={icon.title} icon={icon.icon} onOpen={() => handleOpenApp(icon.appId)} />
            ))}
          </div>

          <div className="pointer-events-none absolute bottom-6 right-6 flex gap-3 text-xs text-white/70">
            {wallpapers.map((item, index) => (
              <button
                key={item.id}
                className={`pointer-events-auto h-12 w-12 rounded-2xl border transition ${
                  index === wallpaperIndex
                    ? 'border-white/60 ring-2 ring-white/70'
                    : 'border-white/10 hover:border-white/30'
                } bg-gradient-to-br ${item.gradient}`}
                onClick={() => setWallpaperIndex(index)}
              />
            ))}
          </div>

          <div className="relative h-full w-full">
            {windows.map(window => {
              const app = desktopApps.find(entry => entry.id === window.appId);
              if (!app) return null;
              return (
                <WindowFrame
                  key={window.id}
                  app={app}
                  instance={window}
                  onClose={handleCloseWindow}
                  onMinimize={handleMinimizeWindow}
                  onToggleFullScreen={handleToggleFullScreen}
                  onFocus={id => {
                    bringToFront(id);
                    setActiveAppId(window.appId);
                  }}
                  onDragStop={handleDragStop}
                  onResizeStop={handleResizeStop}
                />
              );
            })}
          </div>

          <Dock
            apps={desktopApps}
            openWindows={windows}
            activeAppId={activeAppId}
            onOpenLaunchpad={() => setLaunchpadOpen(true)}
            onOpenApp={handleOpenApp}
          />

          <ControlCenter open={controlCenterOpen} />
          <NotificationCenter open={notificationCenterOpen} onClose={() => setNotificationCenterOpen(false)} />
          <Launchpad
            open={launchpadOpen}
            apps={desktopApps}
            onClose={() => setLaunchpadOpen(false)}
            onLaunch={handleOpenApp}
          />
        </div>
      )}
    </div>
  );
}
