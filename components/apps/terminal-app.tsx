'use client';

import { useState } from 'react';
import type { AppWindowProps } from '@/types/desktop';
import WindowScaffold from '@/components/desktop/window-scaffold';

const COMMAND_HISTORY = [
  'Last login: Thu Apr 11 22:14:03 on ttys002',
  '➜  ~ neofetch',
  '      \n      \n    ▄▄▄▄    ▄▄▄       ▄▄▄▄███▄▄▄▄   ▄█  ▄████████  ▄█  ███▄▄▄▄      ▄████████ ',
  '   ▀▀▀██▄  ▀▀▀     ███▀▀▀███▀▀▀██▄ ███ ███    ███ ███  ███▀▀▀██▄   ███    ███ ',
  '       ▀███▄       ███   ███   ███ ███▌ ███    █▀  ███▌ ███   ███   ███    █▀  ',
  '   ▄█   ███      ▀█████████████▀  ███▌ ███        ███▌ ███   ███  ▄███▄▄▄     ',
  ' ▄███▄▄▄███▄▄       ███        ███ ▀▀  ███      ███ ▀███████▀   ▀▀███▀▀▀     ',
  '▀▀███▀▀▀███▀     ▄█    ███      ███   ███    ███  ███         ███    █▄    ',
  '  ███   ███     ▄████████▀     █▀     ████████▀   █▀          ████████▀    '
];

export default function TerminalApp({ onClose, onMinimize, onToggleFullScreen }: AppWindowProps) {
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState(COMMAND_HISTORY);

  const handleSubmit = (value: string) => {
    if (!value.trim()) return;
    setHistory(prev => [...prev, `➜  ~ ${value}`, 'command not found: ' + value]);
    setCommand('');
  };

  return (
    <WindowScaffold
      title="Terminal"
      chromeColor="from-black/90 via-slate-950/90 to-black/90"
      onClose={onClose}
      onMinimize={onMinimize}
      onToggleFullScreen={onToggleFullScreen}
      toolbar={<div className="text-xs text-white/50">zsh · 80×24</div>}
    >
      <div className="h-full w-full rounded-3xl bg-black border border-white/10 shadow-window overflow-hidden">
        <div className="h-full w-full p-6 font-mono text-[13px] leading-relaxed text-green-400/90 overflow-y-auto">
          {history.map((line, idx) => (
            <pre key={`${line}-${idx}`} className="whitespace-pre-wrap">
              {line}
            </pre>
          ))}
          <div className="flex items-center gap-2 text-green-300 mt-4">
            <span>➜</span>
            <input
              value={command}
              onChange={event => setCommand(event.target.value)}
              onKeyDown={event => {
                if (event.key === 'Enter') {
                  handleSubmit(command);
                }
              }}
              className="flex-1 bg-transparent outline-none border-none text-green-200 font-mono"
              autoFocus
            />
          </div>
        </div>
      </div>
    </WindowScaffold>
  );
}
