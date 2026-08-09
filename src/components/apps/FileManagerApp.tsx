import React, { useState, useEffect } from "react";
import { vfs, ROOT_ID, DESKTOP_ID, DOCUMENTS_ID, DOWNLOADS_ID, PICTURES_ID, MUSIC_ID, VIDEOS_ID } from "../../services/vfs";
import { FSNode } from "../../types";
import { useOS } from "../../context/OSContext";
import {
  Folder,
  FileText,
  Image as ImageIcon,
  Music,
  Video,
  Download,
  Monitor,
  Plus,
  Trash2,
  Edit2,
  Search,
  Grid,
  List,
  ChevronRight,
  HardDrive,
  FileCode,
} from "lucide-react";

interface FileManagerAppProps {
  initialFolderId?: string;
}

export const FileManagerApp: React.FC<FileManagerAppProps> = ({ initialFolderId }) => {
  const { openApp } = useOS();
  const [currentFolderId, setCurrentFolderId] = useState<string>(
    initialFolderId || DESKTOP_ID
  );
  const [children, setChildren] = useState<FSNode[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // New folder modal state
  const [isNewFolderOpen, setIsNewFolderOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");

  // Rename modal state
  const [isRenameOpen, setIsRenameOpen] = useState(false);
  const [renameValue, setRenameValue] = useState("");

  const refreshNodes = () => {
    setChildren(vfs.getChildren(currentFolderId));
  };

  useEffect(() => {
    refreshNodes();
  }, [currentFolderId]);

  const currentFolder = vfs.getNode(currentFolderId);
  const pathHistory = vfs.getPath(currentFolderId);

  const handleOpenNode = (node: FSNode) => {
    if (node.type === "folder") {
      setCurrentFolderId(node.id);
    } else {
      // Open file in corresponding app
      if (node.extension === "txt" || node.extension === "md") {
        openApp("text-editor", { fileId: node.id });
      } else if (node.extension === "png" || node.extension === "jpg") {
        openApp("image-viewer", { fileId: node.id });
      } else if (node.extension === "mp3") {
        openApp("media-player", { fileId: node.id, type: "audio" });
      } else if (node.extension === "mp4") {
        openApp("media-player", { fileId: node.id, type: "video" });
      } else {
        openApp("text-editor", { fileId: node.id });
      }
    }
  };

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    vfs.createFolder(currentFolderId, newFolderName.trim());
    setNewFolderName("");
    setIsNewFolderOpen(false);
    refreshNodes();
  };

  const handleRename = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedNodeId || !renameValue.trim()) return;
    vfs.renameNode(selectedNodeId, renameValue.trim());
    setIsRenameOpen(false);
    setRenameValue("");
    refreshNodes();
  };

  const handleDelete = (id: string) => {
    vfs.deleteNode(id);
    if (selectedNodeId === id) setSelectedNodeId(null);
    refreshNodes();
  };

  const filteredChildren = searchQuery.trim()
    ? children.filter((node) =>
        node.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : children;

  const quickLinks = [
    { id: DESKTOP_ID, name: "Desktop", icon: Monitor, color: "text-violet-400" },
    { id: DOCUMENTS_ID, name: "Documents", icon: FileText, color: "text-cyan-400" },
    { id: DOWNLOADS_ID, name: "Downloads", icon: Download, color: "text-emerald-400" },
    { id: PICTURES_ID, name: "Pictures", icon: ImageIcon, color: "text-amber-400" },
    { id: MUSIC_ID, name: "Music", icon: Music, color: "text-rose-400" },
    { id: VIDEOS_ID, name: "Videos", icon: Video, color: "text-blue-400" },
  ];

  const getFileIcon = (node: FSNode) => {
    if (node.type === "folder") return <Folder className="w-8 h-8 text-amber-400" />;
    switch (node.extension) {
      case "png":
      case "jpg":
        return <ImageIcon className="w-8 h-8 text-emerald-400" />;
      case "mp3":
        return <Music className="w-8 h-8 text-rose-400" />;
      case "mp4":
        return <Video className="w-8 h-8 text-blue-400" />;
      case "md":
      case "txt":
        return <FileText className="w-8 h-8 text-cyan-400" />;
      default:
        return <FileCode className="w-8 h-8 text-slate-400" />;
    }
  };

  return (
    <div className="flex h-full bg-slate-950 text-slate-200 font-sans select-none overflow-hidden">
      {/* Sidebar Navigation */}
      <div className="w-48 bg-slate-900/60 border-r border-slate-800 p-3 flex flex-col gap-4">
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2">
          System Storage
        </div>

        <div className="space-y-1">
          {quickLinks.map((link) => {
            const IconComp = link.icon;
            const isActive = currentFolderId === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setCurrentFolderId(link.id)}
                className={`w-full px-3 py-2 rounded-xl flex items-center gap-2.5 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-violet-600/20 text-white border border-violet-500/50"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                }`}
              >
                <IconComp className={`w-4 h-4 ${link.color}`} />
                <span>{link.name}</span>
              </button>
            );
          })}
        </div>

        {/* VFS Storage Gauge */}
        <div className="mt-auto p-3 bg-slate-900 border border-slate-800 rounded-2xl">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-300 mb-1">
            <HardDrive className="w-3.5 h-3.5 text-violet-400" />
            <span>VFS Storage</span>
          </div>
          <div className="text-[10px] text-slate-500 mb-2 font-mono">
            {vfs.getStorageStats().usedFormatted} used
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-violet-500 w-1/4 rounded-full" />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Control Bar */}
        <div className="h-12 px-4 bg-slate-900/40 border-b border-slate-800 flex items-center justify-between gap-3">
          {/* Breadcrumbs Path */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
            <button
              onClick={() => setCurrentFolderId(ROOT_ID)}
              className="text-slate-400 hover:text-white font-semibold"
            >
              Root
            </button>
            {pathHistory.map((p) => (
              <React.Fragment key={p.id}>
                <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                <button
                  onClick={() => setCurrentFolderId(p.id)}
                  className={`font-semibold transition-colors ${
                    p.id === currentFolderId ? "text-violet-400" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {p.name}
                </button>
              </React.Fragment>
            ))}
          </div>

          {/* Search & Actions */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-900 border border-slate-700/60 rounded-xl py-1 px-2.5 pl-8 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500 w-36"
              />
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2" />
            </div>

            <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-0.5">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-1 rounded-lg transition-colors ${
                  viewMode === "grid" ? "bg-violet-600 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-1 rounded-lg transition-colors ${
                  viewMode === "list" ? "bg-violet-600 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              onClick={() => setIsNewFolderOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-violet-600/30"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Folder</span>
            </button>
          </div>
        </div>

        {/* File Display Area */}
        <div className="flex-1 p-4 overflow-y-auto">
          {filteredChildren.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 text-xs">
              <Folder className="w-12 h-12 text-slate-700 mb-2" />
              <span>This folder is empty</span>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {filteredChildren.map((node) => {
                const isSelected = selectedNodeId === node.id;
                return (
                  <div
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    onDoubleClick={() => handleOpenNode(node)}
                    className={`p-3 rounded-2xl border flex flex-col items-center text-center transition-all cursor-pointer group ${
                      isSelected
                        ? "bg-violet-600/20 border-violet-500 shadow-md"
                        : "bg-slate-900/40 border-slate-800/80 hover:bg-slate-800/60"
                    }`}
                  >
                    <div className="mb-2 group-hover:scale-105 transition-transform">
                      {getFileIcon(node)}
                    </div>
                    <span className="text-xs font-medium text-slate-200 line-clamp-2 w-full break-words">
                      {node.name}
                    </span>

                    {/* Action buttons on selection */}
                    {isSelected && (
                      <div className="flex items-center gap-1.5 mt-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setRenameValue(node.name);
                            setIsRenameOpen(true);
                          }}
                          className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
                          title="Rename"
                        >
                          <Edit2 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(node.id);
                          }}
                          className="p-1 rounded bg-slate-800 hover:bg-rose-900/60 text-rose-400"
                          title="Delete"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-1.5">
              {filteredChildren.map((node) => {
                const isSelected = selectedNodeId === node.id;
                return (
                  <div
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    onDoubleClick={() => handleOpenNode(node)}
                    className={`px-4 py-2.5 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                      isSelected
                        ? "bg-violet-600/20 border-violet-500"
                        : "bg-slate-900/40 border-slate-800/80 hover:bg-slate-800/60"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {getFileIcon(node)}
                      <span className="text-xs font-medium text-slate-200">{node.name}</span>
                    </div>

                    <div className="flex items-center gap-4 text-[10px] text-slate-500 font-mono">
                      <span>{node.type}</span>
                      <span>{node.size ? `${(node.size / 1024).toFixed(1)} KB` : "--"}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* New Folder Modal */}
      {isNewFolderOpen && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateFolder}
            className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-2xl"
          >
            <h3 className="text-sm font-bold text-slate-100">Create New Folder</h3>
            <input
              type="text"
              placeholder="Folder Name"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              autoFocus
              className="w-full bg-slate-950 border border-slate-700/60 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-violet-500"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsNewFolderOpen(false)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 text-xs text-slate-300 hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1.5 rounded-xl bg-violet-600 text-xs text-white font-bold hover:bg-violet-500"
              >
                Create
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Rename Modal */}
      {isRenameOpen && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleRename}
            className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-2xl"
          >
            <h3 className="text-sm font-bold text-slate-100">Rename Item</h3>
            <input
              type="text"
              value={renameValue}
              onChange={(e) => setRenameValue(e.target.value)}
              autoFocus
              className="w-full bg-slate-950 border border-slate-700/60 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-violet-500"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsRenameOpen(false)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 text-xs text-slate-300 hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1.5 rounded-xl bg-violet-600 text-xs text-white font-bold hover:bg-violet-500"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
