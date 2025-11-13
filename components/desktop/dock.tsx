'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import type { DesktopApp, WindowInstance } from '@/types/desktop';
import LaunchpadIcon from '@/components/ui/launchpad-icon';

interface DockProps {
  apps: DesktopApp[];
  openWindows: WindowInstance[];
  activeAppId: string | null;
  onOpenLaunchpad: () => void;
  onOpenApp: (appId: DesktopApp['id']) => void;
}

export default function Dock({ apps, openWindows, activeAppId, onOpenLaunchpad, onOpenApp }: DockProps) {
  const isAppActive = (appId: DesktopApp['id']) => openWindows.some(win => win.appId === appId && !win.isMinimized);

  return (
    <div className="fixed bottom-6 left-1/2 z-[900] -translate-x-1/2">
      <div className="mx-auto flex items-end gap-3 rounded-[28px] border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-3xl shadow-dock">
        <motion.button
          whileHover={{ y: -6, scale: 1.08 }}
          whileTap={{ scale: 0.96 }}
          onClick={onOpenLaunchpad}
          className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white/90"
        >
          <LaunchpadIcon />
        </motion.button>
        {apps.map(app => (
          <motion.button
            key={app.id}
            whileHover={{ y: -12, scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onOpenApp(app.id)}
            className="relative flex h-16 w-16 items-center justify-center rounded-2xl"
          >
            <span className={`absolute -bottom-1 left-1/2 h-1 w-3 -translate-x-1/2 rounded-full transition ${
              isAppActive(app.id) ? 'bg-white/90' : 'bg-white/0'
            }`} />
            <div className={`rounded-2xl bg-white/10 p-[1px] ${activeAppId === app.id ? 'ring-2 ring-white/40' : ''}`}>
              <div className="rounded-2xl bg-black/60 p-2">
                <Image src={app.icon} alt={app.name} width={64} height={64} className="h-12 w-12 object-contain" />
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
