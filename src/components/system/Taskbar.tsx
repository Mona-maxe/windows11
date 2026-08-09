import React, { useState, useEffect } from "react";
import { useOS } from "../../context/OSContext";
import { ALL_APPS } from "../../context/OSContext";
import { Icon } from "../common/Icon";
import {
  Wifi,
  Volume2,
  VolumeX,
  Battery,
  Bell,
  Sliders,
  ChevronUp,
} from "lucide-react";

export const Taskbar: React.FC = () => {
  const {
    windows,
    activeWindowId,
    focusWindow,
    minimizeWindow,
    openApp,
    isStartOpen,
    setIsStartOpen,
    isNotificationOpen,
    setIsNotificationOpen,
    isTrayOpen,
    setIsTrayOpen,
    isCalendarOpen,
    setIsCalendarOpen,
    notifications,
    settings,
  } = useOS();

  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Running app list combined with pinned apps
  const pinnedApps = ALL_APPS.filter((a) => a.isPinned);
  const runningAppIds = Array.from(new Set(windows.map((w) => w.appId)));
  
  // Combine pinned + running that are not pinned
  const taskbarApps = [...pinnedApps];
  runningAppIds.forEach((id) => {
    if (!taskbarApps.some((a) => a.id === id)) {
      const found = ALL_APPS.find((a) => a.id === id);
      if (found) taskbarApps.push(found);
    }
  });

  const handleAppClick = (appId: string) => {
    const win = windows.find((w) => w.appId === appId);
    if (!win) {
      openApp(appId);
    } else {
      if (win.isMinimized) {
        focusWindow(win.id);
      } else if (activeWindowId === win.id) {
        minimizeWindow(win.id);
      } else {
        focusWindow(win.id);
      }
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-12 bg-slate-950/80 backdrop-blur-2xl border-t border-slate-800/80 z-40 flex items-center justify-between px-3 select-none font-sans">
      {/* Left: Start Menu Trigger & Quick Apps */}
      <div className="flex items-center gap-2">
        {/* Start Button */}
        <button
          onClick={() => {
            setIsStartOpen((prev) => !prev);
            setIsNotificationOpen(false);
            setIsTrayOpen(false);
            setIsCalendarOpen(false);
          }}
          className={`h-9 px-3 rounded-xl flex items-center gap-2 transition-all duration-200 border ${
            isStartOpen
              ? "bg-violet-600/30 border-violet-500 text-white shadow-lg shadow-violet-500/20"
              : "bg-slate-900/60 border-slate-800 hover:bg-slate-800/80 text-slate-200"
          }`}
        >
          <div className="w-5 h-5 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-400 flex items-center justify-center font-black text-[11px] text-white">
            AL
          </div>
          <span className="text-xs font-bold tracking-wider hidden sm:inline">Start</span>
        </button>

        {/* Taskbar App Icons */}
        <div className="h-7 w-[1px] bg-slate-800 my-auto mx-1 hidden sm:block" />

        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {taskbarApps.map((app) => {
            const win = windows.find((w) => w.appId === app.id);
            const isRunning = !!win;
            const isActive = win && activeWindowId === win.id && !win.isMinimized;

            return (
              <button
                key={app.id}
                onClick={() => handleAppClick(app.id)}
                className={`relative group h-9 px-3 rounded-xl flex items-center gap-2 transition-all duration-150 ${
                  isActive
                    ? "bg-slate-800/90 text-white border border-slate-700 shadow"
                    : isRunning
                    ? "bg-slate-900/40 text-slate-200 hover:bg-slate-800/50"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-900/50"
                }`}
                title={app.name}
              >
                <Icon name={app.iconName} className="w-4 h-4 text-violet-400" />
                <span className="text-xs font-medium hidden md:inline truncate max-w-[100px]">
                  {app.name}
                </span>

                {/* Running Indicator Dot */}
                {isRunning && (
                  <span
                    className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-1 rounded-full transition-all ${
                      isActive ? "w-5 bg-violet-400" : "w-1.5 bg-slate-500"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: System Tray & Clock */}
      <div className="flex items-center gap-1.5">
        {/* Quick System Controls Tray Trigger */}
        <button
          onClick={() => {
            setIsTrayOpen((prev) => !prev);
            setIsStartOpen(false);
            setIsNotificationOpen(false);
            setIsCalendarOpen(false);
          }}
          className={`h-9 px-2.5 rounded-xl flex items-center gap-2 transition-all border ${
            isTrayOpen
              ? "bg-violet-600/20 border-violet-500/60 text-white"
              : "bg-slate-900/50 border-slate-800 hover:bg-slate-800/60 text-slate-300"
          }`}
        >
          <Wifi className={`w-3.5 h-3.5 ${settings.wifiConnected ? "text-emerald-400" : "text-slate-500"}`} />
          {settings.volume === 0 ? (
            <VolumeX className="w-3.5 h-3.5 text-slate-500" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
          )}
          <Battery className="w-3.5 h-3.5 text-violet-400" />
          <ChevronUp className="w-3 h-3 text-slate-500 hidden sm:block" />
        </button>

        {/* Notification Bell */}
        <button
          onClick={() => {
            setIsNotificationOpen((prev) => !prev);
            setIsStartOpen(false);
            setIsTrayOpen(false);
            setIsCalendarOpen(false);
          }}
          className={`relative h-9 w-9 rounded-xl flex items-center justify-center transition-all border ${
            isNotificationOpen
              ? "bg-violet-600/20 border-violet-500 text-white"
              : "bg-slate-900/50 border-slate-800 hover:bg-slate-800/60 text-slate-300"
          }`}
          title="Notification Center"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-violet-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-slate-950">
              {unreadCount}
            </span>
          )}
        </button>

        {/* Date & Time Flyout Trigger */}
        <button
          onClick={() => {
            setIsCalendarOpen((prev) => !prev);
            setIsStartOpen(false);
            setIsNotificationOpen(false);
            setIsTrayOpen(false);
          }}
          className={`h-9 px-3 rounded-xl flex flex-col justify-center items-end text-right transition-all border ${
            isCalendarOpen
              ? "bg-violet-600/20 border-violet-500 text-white"
              : "bg-slate-900/50 border-slate-800 hover:bg-slate-800/60 text-slate-300"
          }`}
        >
          <span className="text-xs font-semibold leading-none">
            {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
          <span className="text-[10px] text-slate-400 leading-none mt-0.5">
            {time.toLocaleDateString([], { month: "short", day: "numeric" })}
          </span>
        </button>
      </div>
    </div>
  );
};
