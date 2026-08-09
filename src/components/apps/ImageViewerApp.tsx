import React, { useState, useEffect } from "react";
import { vfs, PICTURES_ID } from "../../services/vfs";
import { FSNode } from "../../types";
import { ZoomIn, ZoomOut, RotateCw, Maximize2, Image as ImageIcon } from "lucide-react";

interface ImageViewerAppProps {
  initialFileId?: string;
}

export const ImageViewerApp: React.FC<ImageViewerAppProps> = ({ initialFileId }) => {
  const [currentFile, setCurrentFile] = useState<FSNode | null>(null);
  const [pictures, setPictures] = useState<FSNode[]>([]);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const pics = vfs.getChildren(PICTURES_ID).filter((n) => n.type === "file");
    setPictures(pics);

    if (initialFileId) {
      const node = vfs.getNode(initialFileId);
      if (node) setCurrentFile(node);
    } else if (pics.length > 0) {
      setCurrentFile(pics[0]);
    }
  }, [initialFileId]);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 0.5));
  const handleRotate = () => setRotation((prev) => (prev + 90) % 360);

  const imgUrl = currentFile?.content || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop";

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 font-sans select-none overflow-hidden">
      {/* Top Toolbar */}
      <div className="h-11 px-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2 truncate">
          <ImageIcon className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-slate-200 truncate">
            {currentFile ? currentFile.name : "Image Viewer"}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleZoomOut}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[10px] font-mono text-slate-400 px-1">{Math.round(zoom * 100)}%</span>
          <button
            onClick={handleZoomIn}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleRotate}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 ml-2"
            title="Rotate"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Display Canvas */}
      <div className="flex-1 bg-slate-950 flex items-center justify-center p-4 overflow-hidden relative">
        <img
          src={imgUrl}
          alt="Viewer"
          style={{
            transform: `scale(${zoom}) rotate(${rotation}deg)`,
            transition: "transform 0.2s ease-out",
          }}
          className="max-h-full max-w-full object-contain rounded-xl shadow-2xl"
        />
      </div>

      {/* Bottom Thumbnails Strip */}
      {pictures.length > 1 && (
        <div className="h-16 bg-slate-900/80 border-t border-slate-800 px-4 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {pictures.map((pic) => (
            <button
              key={pic.id}
              onClick={() => {
                setCurrentFile(pic);
                setZoom(1);
                setRotation(0);
              }}
              className={`h-12 w-16 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                currentFile?.id === pic.id
                  ? "border-emerald-500 scale-105 shadow-md"
                  : "border-slate-800 opacity-60 hover:opacity-100"
              }`}
            >
              <img src={pic.content} alt={pic.name} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
