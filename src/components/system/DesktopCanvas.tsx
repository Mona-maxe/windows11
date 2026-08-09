import React, { useState } from "react";
import { useOS } from "../../context/OSContext";
import { ALL_APPS, WALLPAPERS } from "../../context/OSContext";
import { vfs, DESKTOP_ID } from "../../services/vfs";
import { Icon } from "../common/Icon";
import {
  FolderPlus,
  FilePlus,
  RefreshCw,
  Image,
  Info,
  Folder,
  FileText,
} from "lucide-react";

export const DesktopCanvas: React.FC = () => {
  const {
    openApp,
    settings,
    setIsStartOpen,
    setIsNotificationOpen,
    setIsTrayOpen,
    setIsCalendarOpen,
  } = useOS();

  const [contextMenu, setContextMenu] = useState<{
    visible: boolean;
    x: number;
    y: number;
  } | null>(null);

  const [desktopFiles, setDesktopFiles] = useState(() =>
    vfs.getChildren(DESKTOP_ID)
  );

  const refreshDesktop = () => {
    setDesktopFiles(vfs.getChildren(DESKTOP_ID));
  };

  const wallpaper =
    settings.customWallpaperUrl ||
    WALLPAPERS.find((w) => w.id === settings.wallpaperId)?.url ||
    WALLPAPERS[0].url;

  const handleCanvasClick = () => {
    if (contextMenu) setContextMenu(null);
    setIsStartOpen(false);
    setIsNotificationOpen(false);
    setIsTrayOpen(false);
    setIsCalendarOpen(false);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({
      visible: true,
      x: Math.min(e.clientX, window.innerWidth - 200),
      y: Math.min(e.clientY, window.innerHeight - 200),
    });
  };

  const handleCreateFolder = () => {
    vfs.createFolder(DESKTOP_ID, "New Folder");
    refreshDesktop();
    setContextMenu(null);
  };

  const handleCreateFile = () => {
    const file = vfs.createFile(DESKTOP_ID, "New Document.txt", "", "txt");
    refreshDesktop();
    setContextMenu(null);
    openApp("text-editor", { fileId: file.id });
  };

  return (
    <div
      onClick={handleCanvasClick}
      onContextMenu={handleContextMenu}
      className="fixed inset-0 bg-cover bg-center select-none overflow-hidden font-sans pb-12"
      style={{ backgroundImage: `url(${wallpaper})` }}
    >
      {/* Background Dim / Overlay */}
      <div className="absolute inset-0 bg-slate-950/20 backdrop-brightness-[0.95]" />

      {/* Desktop Grid Icons */}
      <div className="relative z-10 p-6 grid grid-flow-col grid-rows-6 auto-cols-[100px] gap-4 h-full max-h-[calc(100vh-60px)]">
        {/* Core System App Icons */}
        {ALL_APPS.map((app) => (
          <div
            key={app.id}
            onDoubleClick={(e) => {
              e.stopPropagation();
              openApp(app.id);
            }}
            className="w-24 h-24 p-2 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-slate-900/40 hover:backdrop-blur-md border border-transparent hover:border-slate-700/50 transition-all cursor-pointer group"
          >
            <div className="p-3 rounded-2xl bg-slate-900/60 group-hover:scale-110 group-hover:bg-violet-600/30 text-violet-300 shadow-lg border border-slate-700/40 transition-all mb-1">
              <Icon name={app.iconName} className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold text-slate-100 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] line-clamp-1">
              {app.name}
            </span>
          </div>
        ))}

        {/* User Desktop Files & Folders */}
        {desktopFiles.map((file) => (
          <div
            key={file.id}
            onDoubleClick={(e) => {
              e.stopPropagation();
              if (file.type === "folder") {
                openApp("file-manager", { folderId: file.id });
              } else if (file.extension === "txt" || file.extension === "md") {
                openApp("text-editor", { fileId: file.id });
              } else if (file.extension === "png" || file.extension === "jpg") {
                openApp("image-viewer", { fileId: file.id });
              } else {
                openApp("file-manager", { folderId: DESKTOP_ID });
              }
            }}
            className="w-24 h-24 p-2 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-slate-900/40 hover:backdrop-blur-md border border-transparent hover:border-slate-700/50 transition-all cursor-pointer group"
          >
            <div className="p-3 rounded-2xl bg-slate-900/60 group-hover:scale-110 text-slate-200 shadow-lg border border-slate-700/40 transition-all mb-1">
              {file.type === "folder" ? (
                <Folder className="w-6 h-6 text-amber-400" />
              ) : (
                <FileText className="w-6 h-6 text-cyan-400" />
              )}
            </div>
            <span className="text-xs font-semibold text-slate-100 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] line-clamp-1">
              {file.name}
            </span>
          </div>
        ))}
      </div>

      {/* Desktop Context Menu */}
      {contextMenu && (
        <div
          style={{ top: contextMenu.y, left: contextMenu.x }}
          onClick={(e) => e.stopPropagation()}
          className="fixed w-48 bg-slate-950/90 border border-slate-800 rounded-2xl p-1.5 shadow-2xl backdrop-blur-2xl z-50 text-xs text-slate-200 font-sans space-y-0.5"
        >
          <button
            onClick={handleCreateFolder}
            className="w-full px-3 py-2 rounded-xl hover:bg-slate-800/80 flex items-center gap-2.5 transition-colors text-left font-medium"
          >
            <FolderPlus className="w-4 h-4 text-amber-400" />
            <span>New Folder</span>
          </button>
          <button
            onClick={handleCreateFile}
            className="w-full px-3 py-2 rounded-xl hover:bg-slate-800/80 flex items-center gap-2.5 transition-colors text-left font-medium"
          >
            <FilePlus className="w-4 h-4 text-cyan-400" />
            <span>New Text Document</span>
          </button>

          <div className="h-[1px] bg-slate-800 my-1" />

          <button
            onClick={() => {
              openApp("settings");
              setContextMenu(null);
            }}
            className="w-full px-3 py-2 rounded-xl hover:bg-slate-800/80 flex items-center gap-2.5 transition-colors text-left font-medium"
          >
            <Image className="w-4 h-4 text-violet-400" />
            <span>Change Wallpaper</span>
          </button>
          <button
            onClick={() => {
              refreshDesktop();
              setContextMenu(null);
            }}
            className="w-full px-3 py-2 rounded-xl hover:bg-slate-800/80 flex items-center gap-2.5 transition-colors text-left font-medium"
          >
            <RefreshCw className="w-4 h-4 text-emerald-400" />
            <span>Refresh Desktop</span>
          </button>

          <div className="h-[1px] bg-slate-800 my-1" />

          <button
            onClick={() => {
              openApp("about-os");
              setContextMenu(null);
            }}
            className="w-full px-3 py-2 rounded-xl hover:bg-slate-800/80 flex items-center gap-2.5 transition-colors text-left font-medium"
          >
            <Info className="w-4 h-4 text-slate-400" />
            <span>About AL-OS</span>
          </button>
        </div>
      )}
    </div>
  );
};
