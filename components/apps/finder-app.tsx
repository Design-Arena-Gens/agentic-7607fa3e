'use client';

import { useState } from 'react';
import { FolderIcon, DocumentIcon, PhotoIcon } from '@/components/ui/icons';
import type { AppWindowProps } from '@/types/desktop';
import WindowScaffold from '@/components/desktop/window-scaffold';

const folders = [
  { name: 'Projects', detail: 'Updated 2 days ago', icon: <FolderIcon className="w-5 h-5" /> },
  { name: 'Screenshots', detail: '142 items', icon: <PhotoIcon className="w-5 h-5" /> },
  { name: 'Documents', detail: 'Updated yesterday', icon: <DocumentIcon className="w-5 h-5" /> }
];

const files = [
  {
    name: 'Vision Deck.key',
    type: 'Keynote',
    size: '28.3 MB',
    modified: 'Apr 11, 2024'
  },
  {
    name: 'Product Spec.pages',
    type: 'Pages Document',
    size: '1.8 MB',
    modified: 'Apr 8, 2024'
  },
  {
    name: 'architecture-diagram.sketch',
    type: 'Sketch Document',
    size: '45.2 MB',
    modified: 'Mar 21, 2024'
  }
];

export default function FinderApp({ onClose, onMinimize, onToggleFullScreen }: AppWindowProps) {
  const [selected, setSelected] = useState(files[0]);

  return (
    <WindowScaffold
      title="Finder"
      chromeColor="from-gray-800/95 via-gray-900/90 to-black/90"
      onClose={onClose}
      onMinimize={onMinimize}
      onToggleFullScreen={onToggleFullScreen}
      toolbar={
        <div className="flex items-center gap-2">
          <button className="rounded bg-white/10 px-3 py-1 text-sm font-medium hover:bg-white/15 transition">View</button>
          <button className="rounded bg-white/10 px-3 py-1 text-sm font-medium hover:bg-white/15 transition">Sort</button>
          <button className="rounded bg-white/10 px-3 py-1 text-sm font-medium hover:bg-white/15 transition">Share</button>
        </div>
      }
    >
      <div className="flex h-full gap-4">
        <aside className="w-52 rounded-xl bg-white/5 backdrop-blur-2xl p-3 space-y-2 border border-white/10">
          <p className="text-xs uppercase tracking-[0.2em] text-white/60">Favorites</p>
          <nav className="space-y-1">
            {folders.map(folder => (
              <button
                key={folder.name}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-white/90 hover:bg-white/10 transition"
              >
                <span className="text-white/70">{folder.icon}</span>
                <span>
                  <span className="block">{folder.name}</span>
                  <span className="block text-xs font-normal text-white/45">{folder.detail}</span>
                </span>
              </button>
            ))}
          </nav>
        </aside>
        <section className="flex-1 rounded-xl bg-white/5 backdrop-blur-2xl border border-white/10 overflow-hidden flex">
          <div className="w-2/3 border-r border-white/5">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-[0.2em] text-white/55">
                  <th className="px-4 py-3 font-normal">Name</th>
                  <th className="px-4 py-3 font-normal">Kind</th>
                  <th className="px-4 py-3 font-normal">Size</th>
                  <th className="px-4 py-3 font-normal">Modified</th>
                </tr>
              </thead>
              <tbody>
                {files.map(file => (
                  <tr
                    key={file.name}
                    onClick={() => setSelected(file)}
                    className={`cursor-default border-t border-white/5 transition hover:bg-white/5 ${
                      selected?.name === file.name ? 'bg-white/10 text-white' : 'text-white/80'
                    }`}
                  >
                    <td className="px-4 py-3 font-medium">{file.name}</td>
                    <td className="px-4 py-3 text-white/60">{file.type}</td>
                    <td className="px-4 py-3 text-white/60">{file.size}</td>
                    <td className="px-4 py-3 text-white/60">{file.modified}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex-1 h-full p-6 flex flex-col gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">Preview</p>
              <p className="text-xl font-semibold text-white/90">{selected?.name}</p>
              <p className="text-sm text-white/60">{selected?.type}</p>
            </div>
            <div className="flex-1 rounded-2xl bg-gradient-to-br from-white/10 via-white/5 to-white/10 border border-white/10 shadow-window" />
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                <p className="text-white/45 uppercase text-[0.6rem] tracking-[0.3em]">Size</p>
                <p className="text-white/85 text-sm font-semibold">{selected?.size}</p>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                <p className="text-white/45 uppercase text-[0.6rem] tracking-[0.3em]">Modified</p>
                <p className="text-white/85 text-sm font-semibold">{selected?.modified}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </WindowScaffold>
  );
}
