'use client';

import { useEffect, useMemo, useState } from 'react';
import { WifiIcon, SpeakerIcon, BatteryIcon } from '@/components/ui/icons';
import type { MenuDefinition } from '@/types/desktop';

interface MenuBarProps {
  activeApp: { name: string } | null;
  menu: MenuDefinition[];
  onToggleControlCenter: () => void;
  onToggleNotificationCenter: () => void;
}

export default function MenuBar({ activeApp, menu, onToggleControlCenter, onToggleNotificationCenter }: MenuBarProps) {
  const [time, setTime] = useState(() => new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(new Date()));

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(new Date()));
    }, 30_000);
    return () => clearInterval(id);
  }, []);

  const menus = useMemo(() => menu, [menu]);

  return (
    <div className="fixed left-0 right-0 top-0 z-[1000] flex h-10 items-center justify-between bg-black/30 px-4 backdrop-blur-3xl border-b border-white/10">
      <div className="flex items-center gap-6 text-sm text-white/80">
        <div className="font-semibold text-white/90"></div>
        <div className="font-semibold text-white">{activeApp?.name ?? 'Finder'}</div>
        {menus.map(menuGroup => (
          <div key={menuGroup.id} className="flex items-center gap-4 text-white/70">
            <span className="font-medium">{menuGroup.label}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-4 text-sm text-white/80">
        <button className="flex items-center gap-1 hover:text-white transition">
          <WifiIcon className="w-4 h-4" />
          <span>Wi-Fi</span>
        </button>
        <button className="flex items-center gap-1 hover:text-white transition">
          <SpeakerIcon className="w-4 h-4" />
          <span>100%</span>
        </button>
        <button className="flex items-center gap-1 hover:text-white transition" onClick={onToggleControlCenter}>
          <BatteryIcon className="w-4 h-4" />
        </button>
        <button className="hover:text-white transition" onClick={onToggleNotificationCenter}>
          {time}
        </button>
      </div>
    </div>
  );
}
