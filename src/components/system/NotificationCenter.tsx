import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { useOS } from "../../context/OSContext";
import { Bell, Trash2, X, Info, CheckCircle2, AlertTriangle, AlertCircle, Plus } from "lucide-react";

export const NotificationCenter: React.FC = () => {
  const {
    isNotificationOpen,
    setIsNotificationOpen,
    notifications,
    removeNotification,
    clearNotifications,
    addNotification,
  } = useOS();

  if (!isNotificationOpen) return null;

  const handleTestNotification = () => {
    const types: Array<"info" | "success" | "warning" | "error"> = [
      "info",
      "success",
      "warning",
      "error",
    ];
    const type = types[Math.floor(Math.random() * types.length)];
    const titles = {
      info: "Software Update Available",
      success: "File Saved Successfully",
      warning: "Memory Usage High",
      error: "Connection Interrupted",
    };
    const messages = {
      info: "AL-OS v2.6.1 is ready to download.",
      success: "Changes have been written to VFS Local Storage.",
      warning: "Virtual memory allocation reached 82%.",
      error: "Unable to reach remote repository server.",
    };

    addNotification({
      title: titles[type],
      message: messages[type],
      type,
    });
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-amber-400" />;
      case "error":
        return <AlertCircle className="w-4 h-4 text-rose-400" />;
      default:
        return <Info className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        transition={{ duration: 0.2 }}
        className="fixed bottom-14 right-3 w-80 sm:w-96 bg-slate-950/90 border border-slate-800 rounded-3xl p-5 shadow-2xl backdrop-blur-2xl z-50 text-slate-100 font-sans flex flex-col gap-4 select-none"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-violet-400" />
            <h3 className="text-sm font-bold tracking-wide">Notification Center</h3>
            <span className="bg-slate-800 text-violet-400 text-xs px-2 py-0.5 rounded-full font-mono">
              {notifications.length}
            </span>
          </div>

          <div className="flex items-center gap-1">
            {notifications.length > 0 && (
              <button
                onClick={clearNotifications}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-900 transition-colors"
                title="Clear All"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => setIsNotificationOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-900 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="max-h-80 overflow-y-auto space-y-2.5 pr-1">
          {notifications.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs">
              No new notifications
            </div>
          ) : (
            notifications.map((notif) => (
              <div
                key={notif.id}
                className="p-3.5 bg-slate-900/60 border border-slate-800/80 rounded-2xl flex items-start justify-between gap-3 group transition-all"
              >
                <div className="mt-0.5">{getTypeIcon(notif.type)}</div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="text-xs font-bold text-slate-200">{notif.title}</h4>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {notif.time}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {notif.message}
                  </p>
                </div>
                <button
                  onClick={() => removeNotification(notif.id)}
                  className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 p-1 transition-opacity"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Quick Test Trigger Footer */}
        <div className="pt-2 border-t border-slate-800">
          <button
            onClick={handleTestNotification}
            className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-violet-400 font-semibold flex items-center justify-center gap-2 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Simulate System Event</span>
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
