'use client';

import { useMemo, useState } from 'react';
import { AdjustmentsIcon, PencilIcon } from '@/components/ui/icons';
import type { AppWindowProps } from '@/types/desktop';
import WindowScaffold from '@/components/desktop/window-scaffold';

const storedNotes = [
  {
    title: 'Vision Roadmap',
    updated: 'April 12, 2024',
    tags: ['product', 'milestones'],
    body: `Q3 goals
- Finalize immersive desktop prototype
- Ship adaptive control center
- Prepare design keynote assets`
  },
  {
    title: 'Launch Checklist',
    updated: 'April 2, 2024',
    tags: ['ops', 'launch'],
    body: `Pre-flight
• Finalize go-to-market messaging
• Sync with Vercel deployment team
• Update macOS experience QA board`
  }
];

export default function NotesApp({ onClose, onMinimize, onToggleFullScreen }: AppWindowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeNote = useMemo(() => storedNotes[activeIndex], [activeIndex]);

  return (
    <WindowScaffold
      title="Notes"
      chromeColor="from-amber-500/50 via-orange-400/30 to-yellow-300/20"
      onClose={onClose}
      onMinimize={onMinimize}
      onToggleFullScreen={onToggleFullScreen}
      toolbar={
        <div className="flex items-center gap-2 text-sm text-white/70">
          <button className="rounded-full bg-white/10 px-3 py-1 hover:bg-white/20 transition">Folders</button>
          <button className="rounded-full bg-white/10 px-3 py-1 hover:bg-white/20 transition flex items-center gap-2">
            <AdjustmentsIcon className="w-4 h-4" /> Filters
          </button>
        </div>
      }
    >
      <div className="flex h-full">
        <aside className="w-64 border-r border-white/10 p-4 space-y-4 bg-white/5">
          <button className="w-full rounded-xl bg-white/15 px-4 py-3 text-sm font-semibold text-white flex items-center justify-center gap-2 hover:bg-white/20 transition">
            <PencilIcon className="w-4 h-4" /> New Note
          </button>
          <div className="space-y-2">
            {storedNotes.map((note, index) => (
              <button
                key={note.title}
                onClick={() => setActiveIndex(index)}
                className={`w-full text-left rounded-xl px-4 py-3 transition border ${
                  index === activeIndex
                    ? 'bg-white/20 border-white/40 text-white'
                    : 'bg-white/5 border-transparent text-white/70 hover:bg-white/10'
                }`}
              >
                <p className="text-sm font-semibold">{note.title}</p>
                <p className="text-xs text-white/50">{note.updated}</p>
              </button>
            ))}
          </div>
        </aside>
        <section className="flex-1 p-8 flex flex-col gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/45">{activeNote.updated}</p>
            <h2 className="text-3xl font-semibold text-white">{activeNote.title}</h2>
            <div className="mt-3 flex gap-2">
              {activeNote.tags.map(tag => (
                <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/55">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
          <article className="space-y-2 text-[15px] leading-7 text-white/80 whitespace-pre-wrap">
            {activeNote.body}
          </article>
        </section>
      </div>
    </WindowScaffold>
  );
}
