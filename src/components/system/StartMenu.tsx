import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useOS } from "../../context/OSContext";
import { ALL_APPS } from "../../context/OSContext";
import { vfs } from "../../services/vfs";
import { Icon } from "../common/Icon";
import {
  Search,
  Lock,
  RefreshCw,
  Power,
  Sparkles,
  FileText,
  Folder,
} from "lucide-react";

export const StartMenu: React.FC = () => {
  const {
    isStartOpen,
    setIsStartOpen,
    openApp,
    settings,
    setOSState,
  } = useOS();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  if (!isStartOpen) return null;

  const filteredApps = ALL_APPS.filter((app) => {
    const matchesSearch =
      app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = activeCategory === "all" || app.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  const searchedFiles = searchQuery.trim() ? vfs.searchFiles(searchQuery) : [];

  const handleAppLaunch = (appId: string) => {
    openApp(appId);
    setIsStartOpen(false);
  };

  const handleFileLaunch = (fileId: string) => {
    const file = vfs.getNode(fileId);
    if (!file) return;

    if (file.type === "folder") {
      openApp("file-manager", { folderId: file.id });
    } else if (file.extension === "txt" || file.extension === "md") {
      openApp("text-editor", { fileId: file.id });
    } else if (file.extension === "png" || file.extension === "jpg") {
      openApp("image-viewer", { fileId: file.id });
    } else {
      openApp("file-manager", { folderId: file.parentId });
    }
    setIsStartOpen(false);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 15, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 15, scale: 0.98 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="fixed bottom-14 left-3 w-full max-w-lg bg-slate-950/90 border border-slate-800 rounded-3xl p-5 shadow-2xl backdrop-blur-2xl z-50 text-slate-100 font-sans flex flex-col gap-4 select-none"
      >
        {/* Search Header */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search applications, documents, and system..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
            className="w-full bg-slate-900/80 border border-slate-700/60 rounded-2xl py-3 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-all"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
        </div>

        {/* Categories Bar */}
        {!searchQuery && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {[
              { id: "all", label: "All Apps" },
              { id: "ai", label: "AI Suite" },
              { id: "system", label: "System" },
              { id: "productivity", label: "Productivity" },
              { id: "media", label: "Media" },
              { id: "tools", label: "Tools" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? "bg-violet-600 text-white shadow-md shadow-violet-600/30"
                    : "bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {/* Search Results (Files & Apps) */}
        {searchQuery.trim() ? (
          <div className="max-h-80 overflow-y-auto space-y-4 pr-1">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Applications ({filteredApps.length})
              </div>
              <div className="grid grid-cols-2 gap-2">
                {filteredApps.map((app) => (
                  <button
                    key={app.id}
                    onClick={() => handleAppLaunch(app.id)}
                    className="p-3 bg-slate-900/60 border border-slate-800/80 hover:border-violet-500/50 hover:bg-slate-800/80 rounded-2xl flex items-center gap-3 transition-all text-left"
                  >
                    <div className="p-2 rounded-xl bg-slate-800 text-violet-400">
                      <Icon name={app.iconName} className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-100">{app.name}</div>
                      <div className="text-[10px] text-slate-400 line-clamp-1">
                        {app.description}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {searchedFiles.length > 0 && (
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Files & Folders ({searchedFiles.length})
                </div>
                <div className="space-y-1.5">
                  {searchedFiles.map((file) => (
                    <button
                      key={file.id}
                      onClick={() => handleFileLaunch(file.id)}
                      className="w-full p-2.5 bg-slate-900/40 hover:bg-slate-800/60 rounded-xl flex items-center justify-between transition-all text-left text-xs"
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        {file.type === "folder" ? (
                          <Folder className="w-4 h-4 text-amber-400" />
                        ) : (
                          <FileText className="w-4 h-4 text-cyan-400" />
                        )}
                        <span className="text-slate-200 font-medium truncate">
                          {file.name}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {file.type}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Grid of Apps */
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-80 overflow-y-auto pr-1">
            {filteredApps.map((app) => (
              <button
                key={app.id}
                onClick={() => handleAppLaunch(app.id)}
                className="p-3 bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800/60 hover:border-violet-500/50 rounded-2xl flex flex-col items-center text-center transition-all group"
              >
                <div className="p-3 rounded-2xl bg-slate-800 group-hover:scale-105 group-hover:bg-violet-600/20 text-violet-400 transition-all mb-2">
                  <Icon name={app.iconName} className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold text-slate-200 group-hover:text-white">
                  {app.name}
                </div>
                <div className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">
                  {app.description}
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Footer: User & Power Controls */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={settings.userAvatar}
              alt={settings.userName}
              className="w-8 h-8 rounded-full object-cover border border-violet-500/50"
            />
            <div>
              <div className="text-xs font-bold text-slate-100">{settings.userName}</div>
              <div className="text-[10px] text-slate-500">AL-OS Admin</div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                setIsStartOpen(false);
                setOSState("login");
              }}
              title="Lock System"
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-100 transition-colors border border-slate-800"
            >
              <Lock className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setIsStartOpen(false);
                setOSState("reboot");
              }}
              title="Reboot OS"
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-100 transition-colors border border-slate-800"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setIsStartOpen(false);
                setOSState("shutdown");
              }}
              title="Shut Down"
              className="p-2 rounded-xl bg-rose-950/40 hover:bg-rose-900/60 text-rose-400 transition-colors border border-rose-900/40"
            >
              <Power className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
