import React, { useState, useEffect } from "react";
import { Cpu, HardDrive, ShieldCheck, Sparkles, Zap, Activity } from "lucide-react";
import { vfs } from "../../services/vfs";

export const AboutOSApp: React.FC = () => {
  const [cpuUsage, setCpuUsage] = useState(12);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(Math.floor(Math.random() * 20) + 8);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const stats = vfs.getStorageStats();

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 font-sans select-none p-6 justify-between overflow-y-auto">
      <div className="space-y-6">
        {/* Header Branding */}
        <div className="flex items-center gap-4 border-b border-slate-800 pb-5">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-violet-600 via-indigo-500 to-cyan-400 p-0.5 shadow-xl shadow-violet-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center">
              <span className="text-2xl font-black bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">
                AL
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-extrabold tracking-wide text-slate-100">
              AL-OS Virtual Operating System
            </h2>
            <p className="text-xs text-slate-400 font-mono">Version 2.6.0 Enterprise</p>
          </div>
        </div>

        {/* Real-time Hardware Meters */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-300">
              <span className="flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-violet-400" /> CPU Core
              </span>
              <span className="font-mono text-violet-400">{cpuUsage}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-violet-500 transition-all duration-500 rounded-full"
                style={{ width: `${cpuUsage}%` }}
              />
            </div>
          </div>

          <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-300">
              <span className="flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-cyan-400" /> Memory
              </span>
              <span className="font-mono text-cyan-400">1.2 / 8.0 GB</span>
            </div>
            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-cyan-500 w-[15%] rounded-full" />
            </div>
          </div>
        </div>

        {/* Technical Specs List */}
        <div className="p-4 bg-slate-900/60 border border-slate-800/80 rounded-2xl space-y-2 text-xs">
          <div className="flex justify-between text-slate-400">
            <span>Kernel Frame:</span>
            <span className="text-slate-200 font-mono font-bold">AL-Kernel 2.6.0 (React 19 / Vite 6)</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Backend AI Engine:</span>
            <span className="text-slate-200 font-mono font-bold">Gemini 3.6 Flash Server SDK</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Virtual File System:</span>
            <span className="text-slate-200 font-mono font-bold">IndexedDB / LocalStorage ({stats.totalFiles} files)</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Window Manager:</span>
            <span className="text-slate-200 font-mono font-bold">Z-Index Stack + Motion Animations</span>
          </div>
        </div>
      </div>

      {/* Footer Copyright */}
      <div className="pt-4 border-t border-slate-900 flex justify-between items-center text-[10px] text-slate-500 font-mono">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>AL-OS Security Certified</span>
        </div>
        <span>© 2026 AL-OS Project</span>
      </div>
    </div>
  );
};
