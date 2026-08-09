export type OSState = "booting" | "login" | "desktop" | "shutdown" | "reboot";

export type ThemeMode = "dark" | "light";

export type AccentColor = {
  id: string;
  name: string;
  hex: string;
  twClass: string;
};

export type Wallpaper = {
  id: string;
  name: string;
  url: string;
  thumbnail?: string;
  type: "gradient" | "abstract" | "nature" | "custom";
};

export interface FSNode {
  id: string;
  name: string;
  type: "file" | "folder";
  parentId: string | null;
  content?: string;
  extension?: string;
  mimeType?: string;
  size?: number;
  createdAt: string;
  updatedAt: string;
  icon?: string;
}

export interface WindowItem {
  id: string;
  appId: string;
  title: string;
  iconName: string;
  isMinimized: boolean;
  isMaximized: boolean;
  x: number;
  y: number;
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
  zIndex: number;
  data?: any; // App-specific state or file ID passed when opening
}

export interface AppItem {
  id: string;
  name: string;
  iconName: string;
  category: "system" | "productivity" | "media" | "tools" | "ai";
  description: string;
  defaultWidth: number;
  defaultHeight: number;
  isPinned: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  appId?: string;
}

export interface SystemSettings {
  themeMode: ThemeMode;
  accentColor: string;
  wallpaperId: string;
  customWallpaperUrl?: string;
  scale: number; // 0.9, 1.0, 1.1
  volume: number; // 0 to 100
  brightness: number; // 20 to 100
  wifiConnected: boolean;
  bluetoothConnected: boolean;
  soundEnabled: boolean;
  userName: string;
  userAvatar: string;
}

export interface NoteItem {
  id: string;
  title: string;
  content: string;
  color: string;
  createdAt: string;
  updatedAt: string;
}

export interface CalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  category: "work" | "personal" | "reminder";
}
