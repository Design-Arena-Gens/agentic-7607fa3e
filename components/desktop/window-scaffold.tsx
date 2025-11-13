'use client';

import { ReactNode } from 'react';
import { FullScreenIcon, MinusIcon, CloseIcon } from '@/components/ui/icons';

interface WindowScaffoldProps {
  title: string;
  chromeColor?: string;
  children: ReactNode;
  toolbar?: ReactNode;
  onClose: () => void;
  onMinimize: () => void;
  onToggleFullScreen: () => void;
}

export default function WindowScaffold({
  title,
  chromeColor = 'from-gray-800/90 via-gray-900/85 to-black/90',
  children,
  toolbar,
  onClose,
  onMinimize,
  onToggleFullScreen
}: WindowScaffoldProps) {
  return (
    <div className="h-full w-full flex flex-col">
      <div
        className={`relative flex items-center justify-between rounded-t-3xl border border-b-0 border-white/5 bg-gradient-to-r ${chromeColor} px-4 py-3 backdrop-blur-3xl`}
      >
        <div className="flex items-center gap-2">
          <button
            aria-label="Close window"
            onClick={onClose}
            className="h-3.5 w-3.5 rounded-full bg-[#ff5f57] text-black/60 flex items-center justify-center"
          >
            <CloseIcon className="w-3 h-3" />
          </button>
          <button
            aria-label="Minimize window"
            onClick={onMinimize}
            className="h-3.5 w-3.5 rounded-full bg-[#ffbd2e] text-black/60 flex items-center justify-center"
          >
            <MinusIcon className="w-3 h-3" />
          </button>
          <button
            aria-label="Enter full screen"
            onClick={onToggleFullScreen}
            className="h-3.5 w-3.5 rounded-full bg-[#28c840] text-black/60 flex items-center justify-center"
          >
            <FullScreenIcon className="w-3 h-3" />
          </button>
          <p className="ml-5 text-xs uppercase tracking-[0.4em] text-white/35">{title}</p>
        </div>
        <div className="text-xs text-white/60 flex-1 flex justify-end">{toolbar}</div>
      </div>
      <div className="flex-1 rounded-b-3xl border border-t-0 border-white/10 bg-black/40 backdrop-blur-3xl overflow-hidden p-6">
        <div className="h-full w-full overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
