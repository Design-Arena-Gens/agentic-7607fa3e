'use client';

import { memo, useMemo } from 'react';
import { Rnd } from 'react-rnd';
import { motion } from 'framer-motion';
import type { DesktopApp, WindowInstance } from '@/types/desktop';

interface WindowFrameProps {
  app: DesktopApp;
  instance: WindowInstance;
  onClose: (id: string) => void;
  onMinimize: (id: string) => void;
  onToggleFullScreen: (id: string) => void;
  onFocus: (id: string) => void;
  onDragStop: (id: string, x: number, y: number) => void;
  onResizeStop: (id: string, width: number, height: number, x: number, y: number) => void;
}

function WindowFrameComponent({
  app,
  instance,
  onClose,
  onMinimize,
  onToggleFullScreen,
  onFocus,
  onDragStop,
  onResizeStop
}: WindowFrameProps) {
  const windowContent = useMemo(() => {
    const Component = app.component;
    return (
      <Component
        onClose={() => onClose(instance.id)}
        onMinimize={() => onMinimize(instance.id)}
        onToggleFullScreen={() => onToggleFullScreen(instance.id)}
      />
    );
  }, [app.component, instance.id, onClose, onMinimize, onToggleFullScreen]);

  const borderClass = instance.isFocused ? 'border-white/30 shadow-window scale-[1.002]' : 'border-white/10';
  const opacity = instance.isMinimized ? 0 : 1;

  return (
    <motion.div
      animate={{ opacity }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      style={{ zIndex: instance.zIndex, pointerEvents: instance.isMinimized ? 'none' : 'auto' }}
      className="absolute"
      data-window-id={instance.id}
    >
      <Rnd
        size={{ width: instance.size.width, height: instance.size.height }}
        position={{ x: instance.position.x, y: instance.position.y }}
        bounds="parent"
        minWidth={app.window.minWidth ?? 560}
        minHeight={app.window.minHeight ?? 400}
        enableResizing={app.window.allowResize && !instance.isFullScreen}
        disableDragging={instance.isFullScreen}
        onMouseDown={() => onFocus(instance.id)}
        onDragStop={(_, data) => onDragStop(instance.id, data.x, data.y)}
        onResizeStop={(_, __, ref, ___, position) => {
          onResizeStop(instance.id, ref.offsetWidth, ref.offsetHeight, position.x, position.y);
        }}
        className={`transition-all duration-300 ease-smooth will-change-transform drop-shadow-[0_25px_40px_rgba(0,0,0,0.45)] ${
          instance.isFullScreen ? 'w-full h-full left-0 top-0' : ''
        }`}
        style={{ borderRadius: instance.isFullScreen ? 0 : 28 }}
      >
        <motion.div
          className={`h-full w-full overflow-hidden border ${borderClass} rounded-[28px] backdrop-blur-3xl bg-white/5`}
          animate={instance.isFullScreen ? { borderRadius: 0 } : { borderRadius: 28 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          {windowContent}
        </motion.div>
      </Rnd>
    </motion.div>
  );
}

const WindowFrame = memo(WindowFrameComponent);
WindowFrame.displayName = 'WindowFrame';

export default WindowFrame;
