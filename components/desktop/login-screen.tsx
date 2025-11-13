'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface LoginScreenProps {
  visible: boolean;
  onUnlock: () => void;
}

export default function LoginScreen({ visible, onUnlock }: LoginScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[2000] flex flex-col items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-black"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="text-center text-white space-y-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div>
              <p className="text-7xl font-light tracking-tight">{new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(new Date())}</p>
              <p className="text-lg text-white/70">{new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())}</p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="h-24 w-24 rounded-full bg-white/10 backdrop-blur-3xl border border-white/20 flex items-center justify-center text-3xl font-semibold">
                ⌁
              </div>
              <p className="text-2xl font-semibold">Aurora</p>
              <button
                onClick={onUnlock}
                className="rounded-full bg-white/15 px-5 py-2 text-sm uppercase tracking-[0.3em] text-white/80 hover:bg-white/25 transition"
              >
                Unlock
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
