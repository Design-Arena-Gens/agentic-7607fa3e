'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import type { DesktopApp } from '@/types/desktop';

interface LaunchpadProps {
  open: boolean;
  apps: DesktopApp[];
  onClose: () => void;
  onLaunch: (appId: DesktopApp['id']) => void;
}

export default function Launchpad({ open, apps, onClose, onLaunch }: LaunchpadProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[1200] backdrop-blur-[50px] bg-black/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-12"
            onClick={event => event.stopPropagation()}
          >
            <div className="text-center">
              <h2 className="text-3xl font-semibold text-white">Launchpad</h2>
              <p className="text-sm text-white/70">Quickly open apps across your workspace.</p>
            </div>
            <div className="grid w-full max-w-4xl grid-cols-5 gap-6">
              {apps.map(app => (
                <motion.button
                  key={app.id}
                  onClick={() => onLaunch(app.id)}
                  className="flex flex-col items-center gap-3 rounded-2xl p-4 hover:bg-white/10 transition"
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <div className="rounded-3xl bg-white/10 p-[1px]">
                    <div className="rounded-3xl bg-black/70 p-4">
                      <Image src={app.icon} alt={app.name} width={64} height={64} className="h-12 w-12" />
                    </div>
                  </div>
                  <span className="text-sm font-medium text-white/85">{app.name}</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-white/45">{app.subtitle}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
