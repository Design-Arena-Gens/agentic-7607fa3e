'use client';

import { useState } from 'react';
import { GlobeIcon, SearchIcon, ExternalLinkIcon } from '@/components/ui/icons';
import type { AppWindowProps } from '@/types/desktop';
import WindowScaffold from '@/components/desktop/window-scaffold';

const tabs = [
  {
    title: 'Design Language',
    url: 'https://developer.apple.com/design/human-interface-guidelines',
    gradient: 'from-blue-500/30 via-purple-500/30 to-indigo-500/40',
    description: 'Apple Design Resources'
  },
  {
    title: 'Product Launch',
    url: 'https://www.apple.com/mac/',
    gradient: 'from-amber-500/30 via-pink-500/30 to-rose-500/40',
    description: 'Latest Mac lineup'
  }
];

const readingList = [
  {
    title: 'WWDC 2024 Highlights',
    domain: 'developer.apple.com'
  },
  {
    title: 'Vision Pro Design Kit',
    domain: 'design.apple.com'
  }
];

export default function SafariApp({ onClose, onMinimize, onToggleFullScreen }: AppWindowProps) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <WindowScaffold
      title="Safari"
      chromeColor="from-sky-900/90 via-slate-900/90 to-black/90"
      onClose={onClose}
      onMinimize={onMinimize}
      onToggleFullScreen={onToggleFullScreen}
      toolbar={
        <div className="flex items-center gap-2 w-full">
          <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/70 w-full">
            <SearchIcon className="w-4 h-4" />
            <input
              className="bg-transparent outline-none flex-1 placeholder:text-white/40"
              placeholder="Search or enter website name"
            />
            <GlobeIcon className="w-4 h-4" />
          </div>
          <button className="rounded-full bg-white/10 p-2 hover:bg-white/20 transition">
            <ExternalLinkIcon className="w-4 h-4" />
          </button>
        </div>
      }
    >
      <div className="flex h-full gap-5">
        <aside className="w-48 space-y-6 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/40 px-1">Favorites</p>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              {tabs.map((tab, index) => (
                <li
                  key={tab.url}
                  className={`rounded-xl px-3 py-2 cursor-pointer transition ${
                    activeTab === index ? 'bg-white/15 text-white' : 'hover:bg-white/10'
                  }`}
                  onClick={() => setActiveTab(index)}
                >
                  {tab.title}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/40 px-1">Reading List</p>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              {readingList.map(item => (
                <li key={item.title} className="rounded-xl px-3 py-2 bg-white/5 border border-white/10">
                  <p className="font-semibold text-white/85">{item.title}</p>
                  <p className="text-xs text-white/40">{item.domain}</p>
                </li>
              ))}
            </ul>
          </div>
        </aside>
        <section className="flex-1 rounded-3xl bg-gradient-to-br from-slate-900/70 via-black/60 to-black/80 border border-white/10 shadow-window overflow-hidden relative">
          <div className={`absolute inset-0 bg-gradient-to-br ${tabs[activeTab].gradient}`} />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/90" />
          <div className="relative z-10 h-full flex flex-col p-8 gap-4">
            <p className="uppercase text-xs tracking-[0.4em] text-white/40">Featured</p>
            <h2 className="text-4xl font-semibold text-white drop-shadow-lg">{tabs[activeTab].title}</h2>
            <p className="text-white/70 max-w-xl text-base">{tabs[activeTab].description}</p>
            <div className="mt-auto">
              <button className="rounded-full bg-white/15 px-6 py-3 text-sm font-semibold hover:bg-white/20 transition">Discover</button>
            </div>
          </div>
        </section>
      </div>
    </WindowScaffold>
  );
}
