import React from "react";
import { motion } from "motion/react";
import { useOS } from "../../context/OSContext";
import { Cpu, Zap } from "lucide-react";

export const BootScreen: React.FC = () => {
  const { bootProgress, setOSState } = useOS();

  return (
    <div className="fixed inset-0 bg-slate-950 text-white flex flex-col items-center justify-between p-10 z-50 select-none overflow-hidden font-sans">
      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Glowing OS Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mb-8 flex items-center justify-center"
        >
          <div className="w-28 h-28 rounded-3xl bg-gradient-to-tr from-violet-600 via-indigo-500 to-cyan-400 p-1 shadow-2xl shadow-violet-500/30 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950/90 rounded-[22px] flex items-center justify-center backdrop-blur-md">
              <span className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                AL
              </span>
            </div>
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-3 border border-violet-500/20 rounded-[36px] pointer-events-none"
          />
        </motion.div>

        {/* Title & Tagline */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-3xl font-extrabold tracking-widest text-slate-100 uppercase mb-1">
            AL-OS
          </h1>
          <p className="text-sm font-medium text-slate-400 tracking-wider">
            Web Operating System v2.6.0
          </p>
        </motion.div>

        {/* Progress Bar & Status */}
        <div className="w-72 mt-12">
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
            <motion.div
              className="h-full bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-400 rounded-full shadow-lg shadow-violet-500/50"
              initial={{ width: "0%" }}
              animate={{ width: `${bootProgress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
          <div className="flex justify-between items-center mt-3 text-xs text-slate-400 font-mono">
            <span>Kernel Loading...</span>
            <span>{bootProgress}%</span>
          </div>
        </div>
      </div>

      {/* Footer Info & Quick Skip */}
      <div className="w-full max-w-xl flex justify-between items-center text-xs text-slate-500 border-t border-slate-900 pt-4">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-violet-400 animate-pulse" />
          <span>AL-Kernel 64-bit Virtual Runtime</span>
        </div>
        <button
          onClick={() => setOSState("login")}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 transition-all border border-slate-800 hover:border-slate-700"
        >
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>Fast Boot</span>
        </button>
      </div>
    </div>
  );
};
