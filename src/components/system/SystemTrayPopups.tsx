import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useOS } from "../../context/OSContext";
import {
  Wifi,
  Bluetooth,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  Sliders,
  Sparkles,
} from "lucide-react";

export const SystemTrayPopups: React.FC = () => {
  const {
    isTrayOpen,
    setIsTrayOpen,
    isCalendarOpen,
    setIsCalendarOpen,
    settings,
    updateSettings,
  } = useOS();

  const [currentDate, setCurrentDate] = useState(new Date());

  // Calendar logic
  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();
  const firstDayIndex = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const prevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  const nextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  const today = new Date();

  return (
    <>
      {/* System Quick Settings Tray */}
      <AnimatePresence>
        {isTrayOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-14 right-3 w-80 bg-slate-950/90 border border-slate-800 rounded-3xl p-5 shadow-2xl backdrop-blur-2xl z-50 text-slate-100 font-sans flex flex-col gap-4 select-none"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-violet-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Quick Controls
                </h3>
              </div>
            </div>

            {/* Grid Toggles */}
            <div className="grid grid-cols-2 gap-2.5">
              {/* Wi-Fi */}
              <button
                onClick={() =>
                  updateSettings({ wifiConnected: !settings.wifiConnected })
                }
                className={`p-3 rounded-2xl flex flex-col items-start gap-2 border transition-all ${
                  settings.wifiConnected
                    ? "bg-violet-600/30 border-violet-500 text-white"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800"
                }`}
              >
                <Wifi className="w-5 h-5 text-violet-400" />
                <div className="text-left">
                  <div className="text-xs font-bold">Wi-Fi</div>
                  <div className="text-[10px] text-slate-400">
                    {settings.wifiConnected ? "AL-Net 5G" : "Disconnected"}
                  </div>
                </div>
              </button>

              {/* Bluetooth */}
              <button
                onClick={() =>
                  updateSettings({
                    bluetoothConnected: !settings.bluetoothConnected,
                  })
                }
                className={`p-3 rounded-2xl flex flex-col items-start gap-2 border transition-all ${
                  settings.bluetoothConnected
                    ? "bg-cyan-600/30 border-cyan-500 text-white"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800"
                }`}
              >
                <Bluetooth className="w-5 h-5 text-cyan-400" />
                <div className="text-left">
                  <div className="text-xs font-bold">Bluetooth</div>
                  <div className="text-[10px] text-slate-400">
                    {settings.bluetoothConnected ? "Active" : "Off"}
                  </div>
                </div>
              </button>
            </div>

            {/* Sliders */}
            <div className="space-y-3 pt-1">
              {/* Volume Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    {settings.volume === 0 ? (
                      <VolumeX className="w-3.5 h-3.5" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
                    )}
                    Volume
                  </span>
                  <span className="font-mono text-slate-300">
                    {settings.volume}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={settings.volume}
                  onChange={(e) =>
                    updateSettings({ volume: Number(e.target.value) })
                  }
                  className="w-full accent-violet-500 bg-slate-800 rounded-lg h-1.5 cursor-pointer"
                />
              </div>

              {/* Brightness Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Sun className="w-3.5 h-3.5 text-amber-400" /> Brightness
                  </span>
                  <span className="font-mono text-slate-300">
                    {settings.brightness}%
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={settings.brightness}
                  onChange={(e) =>
                    updateSettings({ brightness: Number(e.target.value) })
                  }
                  className="w-full accent-amber-500 bg-slate-800 rounded-lg h-1.5 cursor-pointer"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Calendar Flyout */}
      <AnimatePresence>
        {isCalendarOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-14 right-3 w-80 bg-slate-950/90 border border-slate-800 rounded-3xl p-5 shadow-2xl backdrop-blur-2xl z-50 text-slate-100 font-sans flex flex-col gap-3 select-none"
          >
            {/* Calendar Month Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-sm font-bold text-slate-100">
                {currentDate.toLocaleDateString([], {
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={prevMonth}
                  className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextMonth}
                  className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Days of Week */}
            <div className="grid grid-cols-7 text-center text-[10px] font-bold text-slate-500 uppercase">
              <span>Su</span>
              <span>Mo</span>
              <span>Tu</span>
              <span>We</span>
              <span>Th</span>
              <span>Fr</span>
              <span>Sa</span>
            </div>

            {/* Month Grid */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs">
              {Array.from({ length: firstDayIndex }).map((_, idx) => (
                <div key={`empty_${idx}`} className="h-7" />
              ))}

              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const dayNum = idx + 1;
                const isToday =
                  today.getDate() === dayNum &&
                  today.getMonth() === currentDate.getMonth() &&
                  today.getFullYear() === currentDate.getFullYear();

                return (
                  <div
                    key={`day_${dayNum}`}
                    className={`h-7 w-7 rounded-xl flex items-center justify-center mx-auto text-xs font-semibold ${
                      isToday
                        ? "bg-violet-600 text-white font-extrabold shadow-md shadow-violet-600/40"
                        : "hover:bg-slate-800 text-slate-300"
                    }`}
                  >
                    {dayNum}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
