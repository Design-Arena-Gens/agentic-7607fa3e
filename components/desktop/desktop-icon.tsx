'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';

interface DesktopIconProps {
  title: string;
  icon: string;
  onOpen?: () => void;
}

export default function DesktopIcon({ title, icon, onOpen }: DesktopIconProps) {
  const [selected, setSelected] = useState(false);

  return (
    <motion.button
      className={`flex w-24 flex-col items-center gap-2 rounded-xl p-3 transition ${
        selected ? 'bg-white/15 backdrop-blur-xl border border-white/20' : 'border border-transparent'
      }`}
      whileHover={{ scale: 1.02 }}
      onClick={() => setSelected(prev => !prev)}
      onDoubleClick={onOpen}
    >
      <Image src={icon} alt={title} width={64} height={64} className="h-16 w-16" />
      <span className="text-center text-xs font-medium text-white drop-shadow-sm">{title}</span>
    </motion.button>
  );
}
