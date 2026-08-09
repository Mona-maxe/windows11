import { FSNode } from "../types";

const STORAGE_KEY = "al_os_vfs_v1";

// System root folders
export const ROOT_ID = "root";
export const DESKTOP_ID = "desktop_folder";
export const DOCUMENTS_ID = "documents_folder";
export const DOWNLOADS_ID = "downloads_folder";
export const PICTURES_ID = "pictures_folder";
export const MUSIC_ID = "music_folder";
export const VIDEOS_ID = "videos_folder";

const INITIAL_NODES: FSNode[] = [
  // Root level folders
  {
    id: DESKTOP_ID,
    name: "Desktop",
    type: "folder",
    parentId: ROOT_ID,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: DOCUMENTS_ID,
    name: "Documents",
    type: "folder",
    parentId: ROOT_ID,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: DOWNLOADS_ID,
    name: "Downloads",
    type: "folder",
    parentId: ROOT_ID,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: PICTURES_ID,
    name: "Pictures",
    type: "folder",
    parentId: ROOT_ID,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: MUSIC_ID,
    name: "Music",
    type: "folder",
    parentId: ROOT_ID,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: VIDEOS_ID,
    name: "Videos",
    type: "folder",
    parentId: ROOT_ID,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },

  // Files inside Desktop
  {
    id: "welcome_txt",
    name: "Welcome to AL-OS.txt",
    type: "file",
    parentId: DESKTOP_ID,
    extension: "txt",
    mimeType: "text/plain",
    size: 512,
    content: `=====================================================
            WELCOME TO AL-OS VIRTUAL SYSTEM
=====================================================

AL-OS is a modern, high-performance web-based operating system.

Core System Features:
- Complete Window Manager (Drag, Resize, Snap, Minimize/Maximize)
- Virtual File System with Local Storage persistence
- Terminal Engine with Unix-like commands
- AL Assistant powered by Gemini AI
- Modular App Suite (Text Editor, Media Player, Notes, Calculator, Calendar)
- Custom Themes, Wallpapers, Accent colors & Settings

Designed & Engineered for ultimate web desktop experience.
AL-OS (c) 2026. All rights reserved.`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "getting_started_md",
    name: "Quick_Guide.md",
    type: "file",
    parentId: DESKTOP_ID,
    extension: "md",
    mimeType: "text/markdown",
    size: 320,
    content: `# AL-OS Quick Start Guide

1. **Window Navigation**: Drag windows by their top bar. Double click top bar to toggle fullscreen.
2. **Terminal**: Press \`Terminal\` in app launcher or run \`help\` to see commands like \`ls\`, \`mkdir\`, \`neofetch\`.
3. **AI Chat**: Open \`AL Assistant\` to chat with Gemini AI.
4. **Settings**: Customize wallpaper, accent colors, and dark/light themes.
5. **File Manager**: Store, edit, and organize files locally on your browser.`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },

  // Files inside Documents
  {
    id: "project_plan_txt",
    name: "System_Architecture.txt",
    type: "file",
    parentId: DOCUMENTS_ID,
    extension: "txt",
    mimeType: "text/plain",
    size: 240,
    content: `AL-OS Kernel Specs:
- React 19 Frontend Frame
- Express Node Server with Gemini AI SDK Integration
- Virtual Local Storage VFS Engine
- Window Z-Index Manager & Physics Drag Engine`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },

  // Files inside Pictures
  {
    id: "wallpaper_nebula",
    name: "Cyber_Nebula.png",
    type: "file",
    parentId: PICTURES_ID,
    extension: "png",
    mimeType: "image/png",
    size: 102400,
    content: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "wallpaper_minimal",
    name: "Minimal_Dark.png",
    type: "file",
    parentId: PICTURES_ID,
    extension: "png",
    mimeType: "image/png",
    size: 98000,
    content: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1200&auto=format&fit=crop",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },

  // Sample Music track
  {
    id: "sample_track_1",
    name: "Synthwave_Ambient.mp3",
    type: "file",
    parentId: MUSIC_ID,
    extension: "mp3",
    mimeType: "audio/mp3",
    size: 3100000,
    content: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=synthwave-80s-110045.mp3",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

class VFS {
  private nodes: Map<string, FSNode> = new Map();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: FSNode[] = JSON.parse(stored);
        this.nodes.clear();
        parsed.forEach((node) => this.nodes.set(node.id, node));
      } else {
        this.resetToDefaults();
      }
    } catch (e) {
      console.error("VFS load error, resetting to defaults", e);
      this.resetToDefaults();
    }
  }

  public resetToDefaults() {
    this.nodes.clear();
    INITIAL_NODES.forEach((node) => this.nodes.set(node.id, node));
    this.saveToStorage();
  }

  public saveToStorage() {
    try {
      const array = Array.from(this.nodes.values());
      localStorage.setItem(STORAGE_KEY, JSON.stringify(array));
    } catch (e) {
      console.error("VFS save error", e);
    }
  }

  public getAllNodes(): FSNode[] {
    return Array.from(this.nodes.values());
  }

  public getNode(id: string): FSNode | undefined {
    return this.nodes.get(id);
  }

  public getChildren(parentId: string | null): FSNode[] {
    return Array.from(this.nodes.values()).filter(
      (node) => node.parentId === parentId
    );
  }

  public createFolder(parentId: string, name: string): FSNode {
    const id = `folder_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`;
    const folderNode: FSNode = {
      id,
      name,
      type: "folder",
      parentId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.nodes.set(id, folderNode);
    this.saveToStorage();
    return folderNode;
  }

  public createFile(
    parentId: string,
    name: string,
    content: string = "",
    extension: string = "txt"
  ): FSNode {
    const id = `file_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`;
    const mimeMap: Record<string, string> = {
      txt: "text/plain",
      md: "text/markdown",
      js: "text/javascript",
      json: "application/json",
      png: "image/png",
      jpg: "image/jpeg",
      mp3: "audio/mp3",
      mp4: "video/mp4",
    };

    const fileNode: FSNode = {
      id,
      name: name.includes(".") ? name : `${name}.${extension}`,
      type: "file",
      parentId,
      extension,
      mimeType: mimeMap[extension] || "text/plain",
      content,
      size: new Blob([content]).size,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.nodes.set(id, fileNode);
    this.saveToStorage();
    return fileNode;
  }

  public updateFileContent(id: string, content: string): FSNode | null {
    const node = this.nodes.get(id);
    if (!node || node.type !== "file") return null;

    node.content = content;
    node.size = new Blob([content]).size;
    node.updatedAt = new Date().toISOString();
    this.nodes.set(id, node);
    this.saveToStorage();
    return node;
  }

  public renameNode(id: string, newName: string): FSNode | null {
    const node = this.nodes.get(id);
    if (!node) return null;

    node.name = newName;
    node.updatedAt = new Date().toISOString();
    this.nodes.set(id, node);
    this.saveToStorage();
    return node;
  }

  public deleteNode(id: string): boolean {
    const node = this.nodes.get(id);
    if (!node) return false;

    // Recursive delete children if folder
    if (node.type === "folder") {
      const children = this.getChildren(id);
      children.forEach((child) => this.deleteNode(child.id));
    }

    this.nodes.delete(id);
    this.saveToStorage();
    return true;
  }

  public searchFiles(query: string): FSNode[] {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return Array.from(this.nodes.values()).filter((node) =>
      node.name.toLowerCase().includes(q)
    );
  }

  public getPath(nodeId: string): FSNode[] {
    const pathNodes: FSNode[] = [];
    let current = this.nodes.get(nodeId);

    while (current) {
      pathNodes.unshift(current);
      if (!current.parentId || current.parentId === ROOT_ID) break;
      current = this.nodes.get(current.parentId);
    }

    return pathNodes;
  }

  public getStorageStats() {
    const all = Array.from(this.nodes.values());
    const totalFiles = all.filter((n) => n.type === "file").length;
    const totalFolders = all.filter((n) => n.type === "folder").length;
    const totalBytes = all.reduce((acc, curr) => acc + (curr.size || 0), 0);

    return {
      totalFiles,
      totalFolders,
      totalBytes,
      usedFormatted: `${(totalBytes / 1024).toFixed(2)} KB`,
    };
  }
}

export const vfs = new VFS();
