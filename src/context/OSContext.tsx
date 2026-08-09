import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  OSState,
  WindowItem,
  AppItem,
  NotificationItem,
  SystemSettings,
  Wallpaper,
  AccentColor,
} from "../types";
import { vfs } from "../services/vfs";

export const ACCENT_COLORS: AccentColor[] = [
  { id: "violet", name: "Electric Violet", hex: "#8b5cf6", twClass: "bg-violet-600" },
  { id: "emerald", name: "Emerald Green", hex: "#10b981", twClass: "bg-emerald-500" },
  { id: "cyan", name: "Cyber Cyan", hex: "#06b6d4", twClass: "bg-cyan-500" },
  { id: "gold", name: "Sunset Gold", hex: "#f59e0b", twClass: "bg-amber-500" },
  { id: "rose", name: "Crimson Rose", hex: "#f43f5e", twClass: "bg-rose-500" },
  { id: "blue", name: "Royal Blue", hex: "#3b82f6", twClass: "bg-blue-600" },
];

export const WALLPAPERS: Wallpaper[] = [
  {
    id: "wallpaper_nebula",
    name: "Cyber Nebula",
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1920&auto=format&fit=crop",
    type: "gradient",
  },
  {
    id: "wallpaper_emerald",
    name: "Emerald Glass",
    url: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1920&auto=format&fit=crop",
    type: "abstract",
  },
  {
    id: "wallpaper_space",
    name: "Deep Cosmos",
    url: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1920&auto=format&fit=crop",
    type: "nature",
  },
  {
    id: "wallpaper_dark",
    name: "Minimal Dark",
    url: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1920&auto=format&fit=crop",
    type: "abstract",
  },
  {
    id: "wallpaper_aurora",
    name: "Nordic Lights",
    url: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=1920&auto=format&fit=crop",
    type: "nature",
  },
];

export const ALL_APPS: AppItem[] = [
  {
    id: "file-manager",
    name: "File Manager",
    iconName: "Folder",
    category: "system",
    description: "Explore virtual files, folders, and storage.",
    defaultWidth: 800,
    defaultHeight: 520,
    isPinned: true,
  },
  {
    id: "ai-assistant",
    name: "AL Assistant",
    iconName: "Sparkles",
    category: "ai",
    description: "AI companion powered by Gemini API.",
    defaultWidth: 720,
    defaultHeight: 560,
    isPinned: true,
  },
  {
    id: "terminal",
    name: "Terminal",
    iconName: "Terminal",
    category: "system",
    description: "Command-line shell for system control.",
    defaultWidth: 700,
    defaultHeight: 460,
    isPinned: true,
  },
  {
    id: "text-editor",
    name: "Text Editor",
    iconName: "FileText",
    category: "productivity",
    description: "Edit text and code documents.",
    defaultWidth: 750,
    defaultHeight: 500,
    isPinned: true,
  },
  {
    id: "notes",
    name: "Sticky Notes",
    iconName: "StickyNote",
    category: "productivity",
    description: "Quick notes board and reminders.",
    defaultWidth: 760,
    defaultHeight: 500,
    isPinned: true,
  },
  {
    id: "calculator",
    name: "Calculator",
    iconName: "Calculator",
    category: "tools",
    description: "Standard and scientific calculator.",
    defaultWidth: 360,
    defaultHeight: 480,
    isPinned: false,
  },
  {
    id: "calendar",
    name: "Calendar",
    iconName: "Calendar",
    category: "productivity",
    description: "Schedule & event calendar.",
    defaultWidth: 680,
    defaultHeight: 480,
    isPinned: false,
  },
  {
    id: "settings",
    name: "Settings",
    iconName: "Settings",
    category: "system",
    description: "Personalize system appearance, theme, and sounds.",
    defaultWidth: 720,
    defaultHeight: 520,
    isPinned: true,
  },
  {
    id: "image-viewer",
    name: "Image Viewer",
    iconName: "Image",
    category: "media",
    description: "View and inspect high-resolution images.",
    defaultWidth: 720,
    defaultHeight: 500,
    isPinned: false,
  },
  {
    id: "media-player",
    name: "Media Player",
    iconName: "PlayCircle",
    category: "media",
    description: "Play music and video loops.",
    defaultWidth: 680,
    defaultHeight: 480,
    isPinned: false,
  },
  {
    id: "about-os",
    name: "About AL-OS",
    iconName: "Info",
    category: "system",
    description: "System details, kernel status, and stats.",
    defaultWidth: 580,
    defaultHeight: 460,
    isPinned: false,
  },
];

interface OSContextType {
  osState: OSState;
  setOSState: (state: OSState) => void;
  settings: SystemSettings;
  updateSettings: (newSettings: Partial<SystemSettings>) => void;
  windows: WindowItem[];
  activeWindowId: string | null;
  openApp: (appId: string, initialData?: any) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  updateWindowPosition: (id: string, x: number, y: number) => void;
  updateWindowSize: (id: string, width: number, height: number) => void;
  notifications: NotificationItem[];
  addNotification: (notif: Omit<NotificationItem, "id" | "time" | "read">) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
  isStartOpen: boolean;
  setIsStartOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  isNotificationOpen: boolean;
  setIsNotificationOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  isTrayOpen: boolean;
  setIsTrayOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  isCalendarOpen: boolean;
  setIsCalendarOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  resetSystem: () => void;
  bootProgress: number;
}

const OSContext = createContext<OSContextType | undefined>(undefined);

const SETTINGS_KEY = "al_os_settings_v1";

const DEFAULT_SETTINGS: SystemSettings = {
  themeMode: "dark",
  accentColor: "#8b5cf6", // Electric Violet
  wallpaperId: "wallpaper_nebula",
  customWallpaperUrl: "",
  scale: 1.0,
  volume: 75,
  brightness: 90,
  wifiConnected: true,
  bluetoothConnected: true,
  soundEnabled: true,
  userName: "Alaa User",
  userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
};

export const OSProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [osState, setOSState] = useState<OSState>("booting");
  const [bootProgress, setBootProgress] = useState(0);
  const [settings, setSettings] = useState<SystemSettings>(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [windows, setWindows] = useState<WindowItem[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [nextZIndex, setNextZIndex] = useState(10);

  const [isStartOpen, setIsStartOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isTrayOpen, setIsTrayOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: "init_1",
      title: "Welcome to AL-OS",
      message: "Kernel initialized successfully. High performance graphics and VFS active.",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      type: "info",
      read: false,
    },
    {
      id: "init_2",
      title: "AI Assistant Ready",
      message: "AL Assistant is online and ready for queries via Gemini API.",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      type: "success",
      read: false,
    },
  ]);

  // Boot simulation
  useEffect(() => {
    if (osState === "booting") {
      setBootProgress(0);
      const interval = setInterval(() => {
        setBootProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setOSState("login"), 300);
            return 100;
          }
          return prev + 25;
        });
      }, 300);

      return () => clearInterval(interval);
    }
  }, [osState]);

  // Save settings
  const updateSettings = (newSet: Partial<SystemSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSet };
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const addNotification = (notif: Omit<NotificationItem, "id" | "time" | "read">) => {
    const newNotif: NotificationItem = {
      ...notif,
      id: `notif_${Date.now()}`,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  // Window Manager logic
  const openApp = (appId: string, initialData?: any) => {
    const appInfo = ALL_APPS.find((a) => a.id === appId);
    if (!appInfo) return;

    // Check if window for this app already exists
    const existing = windows.find((w) => w.appId === appId);
    if (existing) {
      if (existing.isMinimized) {
        setWindows((prev) =>
          prev.map((w) =>
            w.id === existing.id ? { ...w, isMinimized: false, zIndex: nextZIndex } : w
          )
        );
      } else {
        setWindows((prev) =>
          prev.map((w) => (w.id === existing.id ? { ...w, zIndex: nextZIndex } : w))
        );
      }
      if (initialData) {
        setWindows((prev) =>
          prev.map((w) => (w.id === existing.id ? { ...w, data: initialData } : w))
        );
      }
      setActiveWindowId(existing.id);
      setNextZIndex((z) => z + 1);
      setIsStartOpen(false);
      return;
    }

    // Create new window
    const newWindowId = `win_${appId}_${Date.now()}`;

    // Offset cascade positioning
    const offset = (windows.length % 6) * 28;
    const screenW = typeof window !== "undefined" ? window.innerWidth : 1200;
    const screenH = typeof window !== "undefined" ? window.innerHeight : 800;

    const startX = Math.max(40, (screenW - appInfo.defaultWidth) / 2 + offset);
    const startY = Math.max(40, (screenH - appInfo.defaultHeight) / 2 - 20 + offset);

    const newWin: WindowItem = {
      id: newWindowId,
      appId: appInfo.id,
      title: appInfo.name,
      iconName: appInfo.iconName,
      isMinimized: false,
      isMaximized: false,
      x: startX,
      y: startY,
      width: appInfo.defaultWidth,
      height: appInfo.defaultHeight,
      minWidth: 320,
      minHeight: 280,
      zIndex: nextZIndex,
      data: initialData,
    };

    setWindows((prev) => [...prev, newWin]);
    setActiveWindowId(newWindowId);
    setNextZIndex((z) => z + 1);
    setIsStartOpen(false);
  };

  const closeWindow = (id: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
    if (activeWindowId === id) {
      const remaining = windows.filter((w) => w.id !== id);
      if (remaining.length > 0) {
        // focus the window with highest zIndex
        const highest = remaining.reduce((prev, current) =>
          current.zIndex > prev.zIndex ? current : prev
        );
        setActiveWindowId(highest.id);
      } else {
        setActiveWindowId(null);
      }
    }
  };

  const minimizeWindow = (id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    );
    if (activeWindowId === id) {
      const remaining = windows.filter((w) => w.id !== id && !w.isMinimized);
      if (remaining.length > 0) {
        const highest = remaining.reduce((prev, current) =>
          current.zIndex > prev.zIndex ? current : prev
        );
        setActiveWindowId(highest.id);
      } else {
        setActiveWindowId(null);
      }
    }
  };

  const maximizeWindow = (id: string) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, isMaximized: !w.isMaximized, zIndex: nextZIndex } : w
      )
    );
    setActiveWindowId(id);
    setNextZIndex((z) => z + 1);
  };

  const focusWindow = (id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: nextZIndex } : w))
    );
    setActiveWindowId(id);
    setNextZIndex((z) => z + 1);
  };

  const updateWindowPosition = (id: string, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, x, y } : w))
    );
  };

  const updateWindowSize = (id: string, width: number, height: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, width, height } : w))
    );
  };

  const resetSystem = () => {
    localStorage.clear();
    vfs.resetToDefaults();
    setSettings(DEFAULT_SETTINGS);
    setWindows([]);
    setOSState("booting");
  };

  return (
    <OSContext.Provider
      value={{
        osState,
        setOSState,
        settings,
        updateSettings,
        windows,
        activeWindowId,
        openApp,
        closeWindow,
        minimizeWindow,
        maximizeWindow,
        focusWindow,
        updateWindowPosition,
        updateWindowSize,
        notifications,
        addNotification,
        removeNotification,
        clearNotifications,
        isStartOpen,
        setIsStartOpen,
        isNotificationOpen,
        setIsNotificationOpen,
        isTrayOpen,
        setIsTrayOpen,
        isCalendarOpen,
        setIsCalendarOpen,
        resetSystem,
        bootProgress,
      }}
    >
      {children}
    </OSContext.Provider>
  );
};

export const useOS = () => {
  const context = useContext(OSContext);
  if (!context) {
    throw new Error("useOS must be used within an OSProvider");
  }
  return context;
};
