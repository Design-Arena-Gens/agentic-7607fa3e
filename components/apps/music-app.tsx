'use client';

import { useState } from 'react';
import { PlaySolidIcon, PauseSolidIcon, SkipForwardIcon, SkipBackIcon } from '@/components/ui/icons';
import type { AppWindowProps } from '@/types/desktop';
import WindowScaffold from '@/components/desktop/window-scaffold';

const playlists = [
  {
    title: 'Focus Vibes',
    subtitle: 'Instrumental electronica',
    accent: 'from-blue-500/40 to-cyan-500/30'
  },
  {
    title: 'Golden Hour',
    subtitle: 'Cinematic soundscapes',
    accent: 'from-amber-400/40 to-pink-500/30'
  },
  {
    title: 'Deep Work',
    subtitle: 'Ambient minimalism',
    accent: 'from-emerald-400/40 to-teal-500/30'
  }
];

export default function MusicApp({ onClose, onMinimize, onToggleFullScreen }: AppWindowProps) {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <WindowScaffold
      title="Music"
      chromeColor="from-rose-900/90 via-pink-900/90 to-black/90"
      onClose={onClose}
      onMinimize={onMinimize}
      onToggleFullScreen={onToggleFullScreen}
      toolbar={<div className="text-sm text-white/70">Up Next · Focus Vibes</div>}
    >
      <div className="flex h-full gap-6">
        <aside className="w-64 space-y-3">
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">Library</p>
          <nav className="flex flex-col gap-2 text-sm text-white/70">
            <button className="rounded-xl px-3 py-2 text-left hover:bg-white/10 transition">Listen Now</button>
            <button className="rounded-xl px-3 py-2 text-left hover:bg-white/10 transition">Browse</button>
            <button className="rounded-xl px-3 py-2 text-left hover:bg-white/10 transition">Radio</button>
            <button className="rounded-xl px-3 py-2 text-left hover:bg-white/10 transition">Recently Added</button>
          </nav>
          <div className="pt-2">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">Playlists</p>
            <div className="mt-3 space-y-3">
              {playlists.map(list => (
                <div
                  key={list.title}
                  className={`rounded-2xl p-[1px] bg-gradient-to-br ${list.accent} shadow-lg`}
                >
                  <div className="rounded-2xl bg-black/80 p-4 border border-white/5">
                    <p className="text-xs uppercase tracking-[0.3em] text-white/40">Curated</p>
                    <p className="text-lg font-semibold text-white">{list.title}</p>
                    <p className="text-xs text-white/60">{list.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
        <section className="flex-1 flex flex-col gap-6">
          <div className="flex-1 rounded-3xl bg-gradient-to-br from-red-500/40 via-rose-500/30 to-amber-500/20 border border-white/10 shadow-window p-8 flex flex-col">
            <div className="flex-1 flex flex-col items-start justify-end">
              <p className="uppercase text-xs tracking-[0.3em] text-white/45">Now Playing</p>
              <h2 className="text-4xl font-semibold text-white">Aurora Bloom</h2>
              <p className="text-white/70">Luna Aria · Single · 2024</p>
            </div>
            <div className="mt-6 space-y-4">
              <div className="h-1.5 rounded-full bg-white/20">
                <div className="h-full w-2/3 rounded-full bg-white/90" />
              </div>
              <div className="flex items-center gap-4">
                <button className="rounded-full bg-white/10 p-3 hover:bg-white/20 transition">
                  <SkipBackIcon className="w-5 h-5" />
                </button>
                <button
                  className="rounded-full bg-white p-5 text-black hover:scale-105 transition"
                  onClick={() => setIsPlaying(play => !play)}
                >
                  {isPlaying ? <PauseSolidIcon className="w-8 h-8" /> : <PlaySolidIcon className="w-8 h-8" />}
                </button>
                <button className="rounded-full bg-white/10 p-3 hover:bg-white/20 transition">
                  <SkipForwardIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
          <div className="rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-3xl">
            <p className="uppercase text-xs tracking-[0.3em] text-white/45">Spatial Mix</p>
            <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
              {['Studio', 'Cinema', 'Theater'].map(mode => (
                <div key={mode} className="rounded-2xl bg-white/5 border border-white/10 px-4 py-5 text-center">
                  <p className="text-white/80 font-semibold">{mode}</p>
                  <p className="text-xs text-white/45">Immersive profile</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </WindowScaffold>
  );
}
