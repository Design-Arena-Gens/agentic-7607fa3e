import type { ComponentType, ReactNode } from 'react';

export type AppID =
  | 'finder'
  | 'safari'
  | 'music'
  | 'notes'
  | 'settings'
  | 'calendar'
  | 'photos'
  | 'terminal'
  | 'messages';

export interface MenuItem {
  id: string;
  label: string;
  shortcut?: string;
  disabled?: boolean;
  action?: () => void;
  divider?: boolean;
}

export interface MenuDefinition {
  id: string;
  label: string;
  items: MenuItem[];
}

export interface AppWindowPreferences {
  width: number;
  height: number;
  minWidth?: number;
  minHeight?: number;
  allowResize?: boolean;
  initialPosition?: { x: number; y: number };
}

export interface AppWindowProps {
  onClose: () => void;
  onMinimize: () => void;
  onToggleFullScreen: () => void;
}

export interface DesktopApp {
  id: AppID;
  name: string;
  subtitle?: string;
  icon: string;
  accentColor: string;
  component: ComponentType<AppWindowProps>;
  menu: MenuDefinition[];
  window: AppWindowPreferences;
  dock?: {
    badgeCount?: number;
    showIndicator?: boolean;
  };
  desktop?: {
    widget?: ReactNode;
  };
}

export interface WindowInstance {
  id: string;
  appId: AppID;
  title: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
  isFocused: boolean;
  isFullScreen: boolean;
  isMinimized: boolean;
}
