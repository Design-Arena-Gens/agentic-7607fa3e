'use client';

import { useState } from 'react';
import type { AppWindowProps } from '@/types/desktop';
import WindowScaffold from '@/components/desktop/window-scaffold';

const conversations = [
  {
    id: 'design-team',
    name: 'Design Team',
    preview: 'Finalizing the keynote visuals now. Sharing soon!',
    color: 'bg-gradient-to-br from-blue-500/30 to-indigo-500/30'
  },
  {
    id: 'ops',
    name: 'Launch Ops',
    preview: 'Stage lighting confirmed for rehearsal.',
    color: 'bg-gradient-to-br from-emerald-500/30 to-teal-500/30'
  },
  {
    id: 'luna',
    name: 'Luna Aria',
    preview: 'The new music suite sounds incredible on spatial audio.',
    color: 'bg-gradient-to-br from-rose-500/40 to-amber-500/30'
  }
];

type ConversationId = (typeof conversations)[number]['id'];

const messages: Record<ConversationId, { sender: string; body: string }[]> = {
  'design-team': [
    { sender: 'You', body: 'Mood board updates pushed to Figma sync.' },
    { sender: 'Mira', body: 'Just reviewed. The Aurora wallpaper is stunning.' },
    { sender: 'Leo', body: 'Adding a depth blur vignette could enhance the perception of space.' }
  ],
  ops: [
    { sender: 'Riley', body: 'Logistics locked for demo day.' },
    { sender: 'You', body: 'Great! I’ll share the macOS walkthrough build in an hour.' }
  ],
  luna: [
    { sender: 'Luna', body: 'Can we align the music gradients with the dock reflection?' },
    { sender: 'You', body: 'On it. I have a shader that mirrors the aurora hue.' }
  ]
};

export default function MessagesApp({ onClose, onMinimize, onToggleFullScreen }: AppWindowProps) {
  const [activeConversation, setActiveConversation] = useState<ConversationId>('design-team');
  const activeMessages = messages[activeConversation];

  return (
    <WindowScaffold
      title="Messages"
      chromeColor="from-sky-500/40 via-blue-500/30 to-indigo-600/30"
      onClose={onClose}
      onMinimize={onMinimize}
      onToggleFullScreen={onToggleFullScreen}
      toolbar={<div className="text-sm text-white/60">Chat Across All Devices</div>}
    >
      <div className="flex h-full">
        <aside className="w-64 border-r border-white/10 bg-white/5 p-4 space-y-3">
          <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-medium text-white/80">
            Conversations
          </div>
          <div className="space-y-3">
            {conversations.map(conversation => (
              <button
                key={conversation.id}
                onClick={() => setActiveConversation(conversation.id)}
                className={`w-full rounded-2xl p-[1px] text-left transition ${
                  activeConversation === conversation.id ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                } ${conversation.color}`}
              >
                <div className="rounded-2xl bg-black/75 p-4 h-full border border-white/5">
                  <p className="text-sm font-semibold text-white">{conversation.name}</p>
                  <p className="text-xs text-white/60 line-clamp-2">{conversation.preview}</p>
                </div>
              </button>
            ))}
          </div>
        </aside>
        <section className="flex-1 flex flex-col h-full">
          <header className="border-b border-white/10 px-6 py-4">
            <p className="text-xs uppercase tracking-[0.3em] text-white/45">Now Talking</p>
            <p className="text-xl font-semibold text-white">{conversations.find(c => c.id === activeConversation)?.name}</p>
          </header>
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
            {activeMessages.map((message, index) => {
              const isSelf = message.sender === 'You';
              return (
                <div key={`${message.sender}-${index}`} className={`flex ${isSelf ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-md rounded-2xl px-4 py-3 text-sm shadow-lg border border-white/10 ${
                      isSelf ? 'bg-macosBlue/80 text-white' : 'bg-white/10 text-white/80'
                    }`}
                  >
                    <p className="text-xs uppercase tracking-[0.3em] text-white/45 mb-1">{message.sender}</p>
                    <p>{message.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <footer className="border-t border-white/10 px-6 py-4">
            <div className="flex items-center gap-3 bg-white/5 rounded-full px-4 py-2">
              <input
                className="flex-1 bg-transparent outline-none text-sm placeholder:text-white/40"
                placeholder="Send a message"
              />
              <button className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                Send
              </button>
            </div>
          </footer>
        </section>
      </div>
    </WindowScaffold>
  );
}
