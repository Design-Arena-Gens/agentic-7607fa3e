'use client';

import type { AppWindowProps } from '@/types/desktop';
import WindowScaffold from '@/components/desktop/window-scaffold';

const memories = [
  {
    title: 'Sierra Sunrise',
    description: 'Capturing the first light over Half Dome.',
    palette: 'from-amber-400/40 via-rose-400/30 to-purple-500/30'
  },
  {
    title: 'Reflections',
    description: 'A calm moment before the keynote.',
    palette: 'from-blue-400/40 via-indigo-400/30 to-violet-500/30'
  },
  {
    title: 'Neon Nights',
    description: 'Prototype lab in Cupertino after hours.',
    palette: 'from-pink-400/40 via-purple-400/30 to-sky-400/30'
  }
];

const gridItems = new Array(12).fill(null).map((_, idx) => ({
  id: idx,
  transform: `rotate(${Math.sin(idx) * 1.5}deg)`
}));

export default function PhotosApp({ onClose, onMinimize, onToggleFullScreen }: AppWindowProps) {
  return (
    <WindowScaffold
      title="Photos"
      chromeColor="from-amber-500/40 via-pink-500/30 to-purple-500/30"
      onClose={onClose}
      onMinimize={onMinimize}
      onToggleFullScreen={onToggleFullScreen}
      toolbar={<div className="text-sm text-white/70">Memories · Shared Albums</div>}
    >
      <div className="flex h-full gap-5">
        <aside className="w-56 space-y-4">
          <div className="rounded-2xl bg-white/10 p-4 border border-white/10">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40 mb-3">Memories</p>
            <div className="space-y-2">
              {memories.map(memory => (
                <div key={memory.title} className={`rounded-2xl p-[1px] bg-gradient-to-br ${memory.palette}`}>
                  <div className="rounded-2xl bg-black/70 p-4 border border-white/10">
                    <p className="text-sm font-semibold text-white">{memory.title}</p>
                    <p className="text-xs text-white/60">{memory.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
        <section className="flex-1 rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-3xl overflow-hidden flex flex-col gap-6">
          <header className="flex items-center justify-between text-sm text-white/70">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/45">Featured Story</p>
              <p className="text-xl text-white font-semibold">Aurora Studio</p>
            </div>
            <button className="rounded-full bg-white/10 px-4 py-2 hover:bg-white/20 transition">Play Memory</button>
          </header>
          <div className="grid grid-cols-4 gap-3 flex-1">
            {gridItems.map(item => (
              <div
                key={item.id}
                style={{ transform: item.transform }}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/15 via-white/5 to-white/10"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </WindowScaffold>
  );
}
