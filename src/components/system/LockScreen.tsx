import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useOS } from "../../context/OSContext";
import { WALLPAPERS } from "../../context/OSContext";
import { Lock, ArrowRight, Power, RefreshCw, Eye, EyeOff } from "lucide-react";

export const LockScreen: React.FC = () => {
  const { setOSState, settings, updateSettings } = useOS();
  const [time, setTime] = useState(new Date());
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const wallpaper =
    settings.customWallpaperUrl ||
    WALLPAPERS.find((w) => w.id === settings.wallpaperId)?.url ||
    WALLPAPERS[0].url;

  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setOSState("desktop");
  };

  return (
    <div
      className="fixed inset-0 bg-cover bg-center text-white flex flex-col justify-between p-8 z-40 select-none overflow-hidden font-sans"
      style={{ backgroundImage: `url(${wallpaper})` }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-slate-950/45 backdrop-blur-md" />

      {/* Top Header: Clock & Date */}
      <div className="relative z-10 flex flex-col items-center pt-8">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="text-7xl font-extralight tracking-tighter text-slate-100 drop-shadow-md">
            {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </div>
          <div className="text-lg font-medium text-slate-300 mt-1 drop-shadow">
            {time.toLocaleDateString([], {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </div>
        </motion.div>
      </div>

      {/* Center: User Login Card */}
      <div className="relative z-10 flex flex-col items-center my-auto">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm bg-slate-900/60 border border-slate-700/50 rounded-3xl p-8 backdrop-blur-2xl shadow-2xl flex flex-col items-center text-center"
        >
          {/* Avatar */}
          <div className="relative mb-4">
            <img
              src={settings.userAvatar}
              alt={settings.userName}
              className="w-24 h-24 rounded-full object-cover border-2 border-violet-500/80 shadow-lg shadow-violet-500/20"
            />
            <div className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-900" />
          </div>

          <h2 className="text-xl font-bold text-slate-100 mb-1">
            {settings.userName}
          </h2>
          <p className="text-xs text-slate-400 mb-6 font-mono">
            Standard Administrator
          </p>

          <form onSubmit={handleLogin} className="w-full space-y-3">
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password or press Enter"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950/50 border border-slate-700/60 rounded-xl px-4 py-2.5 pl-10 pr-10 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-all"
              />
              <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-500 hover:text-slate-300"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold py-2.5 rounded-xl shadow-lg shadow-violet-600/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
              <span>Unlock AL-OS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>

      {/* Bottom Controls */}
      <div className="relative z-10 flex justify-between items-center text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>System Protected</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setOSState("reboot")}
            title="Reboot System"
            className="p-2 rounded-full bg-slate-900/60 hover:bg-slate-800 text-slate-300 transition-all border border-slate-700/40"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={() => setOSState("shutdown")}
            title="Shut Down System"
            className="p-2 rounded-full bg-slate-900/60 hover:bg-slate-800 text-slate-300 transition-all border border-slate-700/40"
          >
            <Power className="w-4 h-4 text-rose-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
