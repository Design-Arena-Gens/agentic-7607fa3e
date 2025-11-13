'use client';

import { AnimatePresence, motion } from 'framer-motion';

interface NotificationCenterProps {
  open: boolean;
  onClose: () => void;
}

export default function NotificationCenter({ open, onClose }: NotificationCenterProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-y-0 right-0 z-[940] w-80 border-l border-white/10 bg-black/60 backdrop-blur-[40px] shadow-window"
          initial={{ x: 320, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 320, opacity: 0 }}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <div>
              <p className="text-sm font-semibold text-white/85">Notifications</p>
              <p className="text-xs text-white/40">Today</p>
            </div>
            <button
              className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/60 hover:bg-white/20 transition"
              onClick={onClose}
            >
              Clear
            </button>
          </div>
          <div className="space-y-4 p-5 text-sm">
            <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">Calendar</p>
              <p className="text-white/85 font-medium">Keynote rehearsal in 20 minutes</p>
              <p className="text-xs text-white/45">Steve Jobs Theater · 11:00 AM</p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">Messages</p>
              <p className="text-white/85 font-medium">Luna sent a new audio mix</p>
              <p className="text-xs text-white/45">Preview spatial audio adjustments in Music.</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
