'use client';

import { Switch } from '@headlessui/react';
import { useState } from 'react';
import type { AppWindowProps } from '@/types/desktop';
import WindowScaffold from '@/components/desktop/window-scaffold';

const preferenceSections = [
  {
    title: 'Appearance',
    description: 'Light, Dark, and Auto settings',
    accent: 'bg-gradient-to-br from-blue-500/40 to-indigo-500/20'
  },
  {
    title: 'Focus Modes',
    description: 'Control notifications & automations',
    accent: 'bg-gradient-to-br from-purple-500/40 to-pink-500/20'
  },
  {
    title: 'Control Center',
    description: 'Customize quick toggles',
    accent: 'bg-gradient-to-br from-emerald-500/30 to-teal-500/10'
  }
];

export default function SettingsApp({ onClose, onMinimize, onToggleFullScreen }: AppWindowProps) {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isStageManager, setIsStageManager] = useState(false);

  return (
    <WindowScaffold
      title="Settings"
      chromeColor="from-slate-900/85 via-slate-950/90 to-black/90"
      onClose={onClose}
      onMinimize={onMinimize}
      onToggleFullScreen={onToggleFullScreen}
      toolbar={<div className="text-sm text-white/60">Apple ID · iCloud · Media & Purchases</div>}
    >
      <div className="flex h-full gap-6">
        <aside className="w-60 space-y-3">
          <input
            className="w-full rounded-xl bg-white/10 px-4 py-2 text-sm placeholder:text-white/40 outline-none border border-white/10 focus:border-white/30"
            placeholder="Search settings"
          />
          <nav className="space-y-1 text-sm text-white/70">
            {['Appearance', 'Displays', 'Focus', 'Control Center', 'Desktop & Dock', 'Mission Control'].map(item => (
              <button key={item} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition">
                {item}
              </button>
            ))}
          </nav>
        </aside>
        <section className="flex-1 space-y-6">
          <div className="rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-3xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white/85">Appearance</p>
                <p className="text-xs text-white/45">Automatically adapt interface style to your wallpaper.</p>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/70">
                <span>Dark Mode</span>
                <Switch
                  checked={isDarkMode}
                  onChange={setIsDarkMode}
                  className={`inline-flex h-6 w-11 items-center rounded-full transition ${
                    isDarkMode ? 'bg-macosBlue/90' : 'bg-white/20'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition ${
                      isDarkMode ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </Switch>
              </div>
            </div>
          </div>
          <div className="rounded-3xl bg-white/5 border border-white/10 p-6 space-y-4 backdrop-blur-3xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white/85">Stage Manager</p>
                <p className="text-xs text-white/45">Keep apps organized into a single view.</p>
              </div>
              <Switch
                checked={isStageManager}
                onChange={setIsStageManager}
                className={`inline-flex h-6 w-11 items-center rounded-full transition ${
                  isStageManager ? 'bg-macosBlue/90' : 'bg-white/20'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition ${
                    isStageManager ? 'translate-x-5' : 'translate-x-1'
                  }`}
                />
              </Switch>
            </div>
            <div className="grid grid-cols-3 gap-4 text-sm">
              {preferenceSections.map(section => (
                <div key={section.title} className={`${section.accent} rounded-2xl p-[1px]`}>
                  <div className="rounded-2xl bg-black/75 p-4 h-full border border-white/5">
                    <p className="text-xs uppercase tracking-[0.3em] text-white/40">{section.title}</p>
                    <p className="mt-2 text-white/75 text-sm">{section.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-3xl">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">Desktop Preview</p>
            <div className="mt-4 h-36 rounded-2xl bg-gradient-to-br from-blue-500/20 via-indigo-500/20 to-purple-500/30 border border-white/10" />
          </div>
        </section>
      </div>
    </WindowScaffold>
  );
}
