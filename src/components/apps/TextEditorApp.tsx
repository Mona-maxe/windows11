import React, { useState, useEffect } from "react";
import { vfs, DOCUMENTS_ID } from "../../services/vfs";
import { FSNode } from "../../types";
import { Save, FileText, Plus, Check } from "lucide-react";

interface TextEditorAppProps {
  initialFileId?: string;
}

export const TextEditorApp: React.FC<TextEditorAppProps> = ({ initialFileId }) => {
  const [currentFileId, setCurrentFileId] = useState<string | null>(
    initialFileId || null
  );
  const [fileName, setFileName] = useState("Untitled.txt");
  const [content, setContent] = useState("");
  const [isSaved, setIsSaved] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (initialFileId) {
      const file = vfs.getNode(initialFileId);
      if (file && file.type === "file") {
        setCurrentFileId(file.id);
        setFileName(file.name);
        setContent(file.content || "");
        setIsSaved(true);
      }
    }
  }, [initialFileId]);

  const handleSave = () => {
    if (currentFileId) {
      vfs.updateFileContent(currentFileId, content);
      setIsSaved(true);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    } else {
      // Save As new file
      const newFile = vfs.createFile(DOCUMENTS_ID, fileName, content, "txt");
      setCurrentFileId(newFile.id);
      setFileName(newFile.name);
      setIsSaved(true);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    }
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    setIsSaved(false);
  };

  const handleNewFile = () => {
    setCurrentFileId(null);
    setFileName("Untitled.txt");
    setContent("");
    setIsSaved(true);
  };

  const lineCount = content.split("\n").length;
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 font-sans select-none overflow-hidden">
      {/* Top Toolbar */}
      <div className="h-11 px-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={handleNewFile}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1.5 transition-colors"
            title="New File"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New</span>
          </button>

          <input
            type="text"
            value={fileName}
            onChange={(e) => {
              setFileName(e.target.value);
              setIsSaved(false);
            }}
            className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-slate-200 focus:outline-none focus:border-violet-500 w-44 font-mono"
          />

          {!isSaved && (
            <span className="w-2 h-2 rounded-full bg-amber-400" title="Unsaved changes" />
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleSave}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow ${
              saveSuccess
                ? "bg-emerald-600 text-white"
                : "bg-violet-600 hover:bg-violet-500 text-white shadow-violet-600/30"
            }`}
          >
            {saveSuccess ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
            <span>{saveSuccess ? "Saved!" : "Save"}</span>
          </button>
        </div>
      </div>

      {/* Editor Main Canvas with Line Numbers */}
      <div className="flex-1 flex overflow-hidden font-mono text-sm relative bg-slate-950">
        {/* Line Numbers Sidebar */}
        <div className="w-12 bg-slate-900/60 border-r border-slate-800 text-slate-600 py-3 text-right pr-3 select-none overflow-hidden">
          {Array.from({ length: lineCount }).map((_, i) => (
            <div key={i} className="leading-6 text-xs">
              {i + 1}
            </div>
          ))}
        </div>

        {/* Textarea Code Canvas */}
        <textarea
          value={content}
          onChange={handleContentChange}
          placeholder="Type or paste content here..."
          className="flex-1 bg-transparent text-slate-200 p-3 leading-6 resize-none focus:outline-none font-mono text-xs sm:text-sm selection:bg-violet-600/40"
        />
      </div>

      {/* Status Bar Footer */}
      <div className="h-7 px-4 bg-slate-900/80 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500 font-mono">
        <div className="flex items-center gap-3">
          <span>Lines: {lineCount}</span>
          <span>Words: {wordCount}</span>
          <span>Chars: {charCount}</span>
        </div>
        <div>
          <span>{currentFileId ? "VFS Linked" : "Local Memory"}</span>
        </div>
      </div>
    </div>
  );
};
