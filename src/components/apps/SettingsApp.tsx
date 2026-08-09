import React, { useState } from "react";
import { useOS, WALLPAPERS, ACCENT_COLORS } from "../../context/OSContext";
import {
  Palette,
  Image as ImageIcon,
  Sun,
  Moon,
  User,
  Sliders,
  RotateCcw,
  Check,
  HardDrive,
  CheckCircle,
} from "lucide-react";

export const SettingsApp: React.FC = () => {
  const { settings, updateSettings, resetSystem } = useOS();
  const [activeTab, setActiveTab] = useState<"appearance" | "user" | "system">("appearance");
  const [customUrlInput, setCustomUrlInput] = useState(settings.customWallpaperUrl || "");
  const [resetConfirmed, setResetConfirmed] = useState(false);

  const handleCustomWallpaper = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUrlInput.trim()) return;
    updateSettings({ customWallpaperUrl: customUrlInput.trim() });
  };

  return (
    <div className="flex h-full bg-slate-950 text-slate-100 font-sans select-none overflow-hidden">
      {/* Settings Navigation Tabs */}
      <div className="w-48 bg-slate-900/60 border-r border-slate-800 p-3 flex flex-col gap-1">
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-3 mb-2">
          Settings
        </div>

        {[
          { id: "appearance", label: "Appearance & Wallpapers", icon: Palette },
          { id: "user", label: "User Profile", icon: User },
          { id: "system", label: "System & Reset", icon: Sliders },
        ].map((tab) => {
          const IconComp = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full px-3 py-2.5 rounded-xl flex items-center gap-2.5 text-xs font-semibold transition-all ${
                isActive
                  ? "bg-violet-600 text-white shadow-md shadow-violet-600/30"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              }`}
            >
              <IconComp className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Settings Panel */}
      <div className="flex-1 p-6 overflow-y-auto space-y-6">
        {activeTab === "appearance" && (
          <div className="space-y-6">
            {/* Wallpaper Selection */}
            <div>
              <h3 className="text-sm font-bold text-slate-100 mb-3 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-violet-400" />
                <span>Desktop Wallpaper</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                {WALLPAPERS.map((wp) => {
                  const isSelected =
                    !settings.customWallpaperUrl && settings.wallpaperId === wp.id;
                  return (
                    <button
                      key={wp.id}
                      onClick={() =>
                        updateSettings({ wallpaperId: wp.id, customWallpaperUrl: "" })
                      }
                      className={`relative h-24 rounded-2xl overflow-hidden border-2 transition-all group ${
                        isSelected
                          ? "border-violet-500 shadow-lg shadow-violet-500/30 scale-[1.02]"
                          : "border-slate-800 hover:border-slate-700"
                      }`}
                    >
                      <img
                        src={wp.url}
                        alt={wp.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 bg-slate-950/40 p-2 flex flex-col justify-end text-left">
                        <span className="text-[11px] font-bold text-white drop-shadow">
                          {wp.name}
                        </span>
                      </div>
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-violet-600 text-white flex items-center justify-center">
                          <Check className="w-3 h-3" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Custom Image URL */}
              <form onSubmit={handleCustomWallpaper} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Or enter custom image URL..."
                  value={customUrlInput}
                  onChange={(e) => setCustomUrlInput(e.target.value)}
                  className="flex-1 bg-slate-900 border border-slate-700/60 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-violet-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs rounded-xl shadow"
                >
                  Apply
                </button>
              </form>
            </div>

            {/* Accent Color */}
            <div className="pt-4 border-t border-slate-800">
              <h3 className="text-sm font-bold text-slate-100 mb-3 flex items-center gap-2">
                <Palette className="w-4 h-4 text-cyan-400" />
                <span>System Accent Color</span>
              </h3>

              <div className="flex items-center gap-3">
                {ACCENT_COLORS.map((color) => {
                  const isSelected = settings.accentColor === color.hex;
                  return (
                    <button
                      key={color.id}
                      onClick={() => updateSettings({ accentColor: color.hex })}
                      className={`w-9 h-9 rounded-2xl flex items-center justify-center transition-all border ${
                        isSelected
                          ? "border-white scale-110 shadow-lg"
                          : "border-transparent opacity-80 hover:opacity-100"
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {isSelected && <Check className="w-4 h-4 text-white" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === "user" && (
          <div className="space-y-6 max-w-md">
            <h3 className="text-sm font-bold text-slate-100 mb-3 flex items-center gap-2">
              <User className="w-4 h-4 text-violet-400" />
              <span>User Credentials</span>
            </h3>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 font-medium block mb-1">
                  User Display Name
                </label>
                <input
                  type="text"
                  value={settings.userName}
                  onChange={(e) => updateSettings({ userName: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700/60 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 font-medium block mb-1">
                  Avatar Image URL
                </label>
                <input
                  type="text"
                  value={settings.userAvatar}
                  onChange={(e) => updateSettings({ userAvatar: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700/60 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <img
                  src={settings.userAvatar}
                  alt={settings.userName}
                  className="w-16 h-16 rounded-full object-cover border-2 border-violet-500"
                />
                <div className="text-xs">
                  <div className="font-bold text-slate-100">{settings.userName}</div>
                  <div className="text-slate-500 font-mono">Administrator</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "system" && (
          <div className="space-y-6 max-w-md">
            <div>
              <h3 className="text-sm font-bold text-slate-100 mb-2 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-400" />
                <span>System Maintenance</span>
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                AL-OS stores files, settings, and notes locally inside your browser's IndexedDB / LocalStorage engine.
              </p>
            </div>

            <div className="p-4 bg-rose-950/30 border border-rose-900/40 rounded-2xl space-y-3">
              <div className="text-xs font-bold text-rose-300">Danger Zone: Reset AL-OS</div>
              <p className="text-[11px] text-slate-400">
                This will wipe all VFS files, restored default wallpaper, and reset all system settings.
              </p>

              {resetConfirmed ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={resetSystem}
                    className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow"
                  >
                    Yes, Wipe Data & Restart
                  </button>
                  <button
                    onClick={() => setResetConfirmed(false)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 text-xs text-slate-300 hover:bg-slate-700"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setResetConfirmed(true)}
                  className="px-3 py-1.5 rounded-xl bg-rose-950 hover:bg-rose-900 text-rose-300 border border-rose-800/60 font-bold text-xs flex items-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Factory Reset OS</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
