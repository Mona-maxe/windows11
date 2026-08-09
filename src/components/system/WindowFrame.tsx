import React, { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { WindowItem } from "../../types";
import { useOS } from "../../context/OSContext";
import { Icon } from "../common/Icon";
import { Minus, Square, Copy, X } from "lucide-react";

interface WindowFrameProps {
  window: WindowItem;
  children: React.ReactNode;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({ window: win, children }) => {
  const {
    activeWindowId,
    focusWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    updateWindowPosition,
    updateWindowSize,
  } = useOS();

  const isFocused = activeWindowId === win.id;
  const isMax = win.isMaximized;

  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; winX: number; winY: number }>({
    x: 0,
    y: 0,
    winX: win.x,
    winY: win.y,
  });

  const [isResizing, setIsResizing] = useState(false);
  const resizeStartRef = useRef<{ x: number; y: number; w: number; h: number }>({
    x: 0,
    y: 0,
    w: win.width,
    h: win.height,
  });

  // Handle Dragging
  const handleMouseDownHeader = (e: React.MouseEvent) => {
    if (isMax) return;
    focusWindow(win.id);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      winX: win.x,
      winY: win.y,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const dx = e.clientX - dragStartRef.current.x;
        const dy = e.clientY - dragStartRef.current.y;
        const newX = Math.max(0, Math.min(window.innerWidth - 100, dragStartRef.current.winX + dx));
        const newY = Math.max(0, Math.min(window.innerHeight - 80, dragStartRef.current.winY + dy));
        updateWindowPosition(win.id, newX, newY);
      } else if (isResizing) {
        const dx = e.clientX - resizeStartRef.current.x;
        const dy = e.clientY - resizeStartRef.current.y;
        const newW = Math.max(win.minWidth, resizeStartRef.current.w + dx);
        const newH = Math.max(win.minHeight, resizeStartRef.current.h + dy);
        updateWindowSize(win.id, newW, newH);
      }
    };

    const handleMouseUp = () => {
      if (isDragging) setIsDragging(false);
      if (isResizing) setIsResizing(false);
    };

    if (isDragging || isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, isResizing, win.id, win.minWidth, win.minHeight]);

  const handleMouseDownResize = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isMax) return;
    focusWindow(win.id);
    setIsResizing(true);
    resizeStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      w: win.width,
      h: win.height,
    };
  };

  if (win.isMinimized) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.15 }}
      onClick={() => focusWindow(win.id)}
      style={{
        zIndex: win.zIndex,
        position: "absolute",
        left: isMax ? 0 : win.x,
        top: isMax ? 0 : win.y,
        width: isMax ? "100%" : win.width,
        height: isMax ? "calc(100% - 48px)" : win.height, // leave taskbar space
      }}
      className={`flex flex-col bg-slate-900/85 backdrop-blur-2xl border ${
        isFocused
          ? "border-violet-500/50 shadow-2xl shadow-violet-950/40"
          : "border-slate-800 shadow-lg"
      } ${
        isMax ? "rounded-none border-none" : "rounded-2xl"
      } overflow-hidden select-none transition-shadow duration-200`}
    >
      {/* Top Accent Active Line */}
      {isFocused && (
        <div className="h-0.5 bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-400 w-full" />
      )}

      {/* Window Title Bar */}
      <div
        onMouseDown={handleMouseDownHeader}
        onDoubleClick={() => maximizeWindow(win.id)}
        className={`h-10 px-4 flex items-center justify-between cursor-move ${
          isFocused ? "bg-slate-950/60" : "bg-slate-950/40"
        } border-b border-slate-800/80`}
      >
        {/* App Title & Icon */}
        <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-200 truncate">
          <Icon name={win.iconName} className="w-4 h-4 text-violet-400" />
          <span className="truncate">{win.title}</span>
        </div>

        {/* Window Controls */}
        <div className="flex items-center gap-1.5" onMouseDown={(e) => e.stopPropagation()}>
          <button
            onClick={() => minimizeWindow(win.id)}
            className="w-6 h-6 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
            title="Minimize"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => maximizeWindow(win.id)}
            className="w-6 h-6 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
            title={isMax ? "Restore" : "Maximize"}
          >
            {isMax ? <Copy className="w-3 h-3" /> : <Square className="w-3 h-3" />}
          </button>
          <button
            onClick={() => closeWindow(win.id)}
            className="w-6 h-6 rounded-md hover:bg-rose-600/80 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
            title="Close"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Window Inner Content */}
      <div className="flex-1 overflow-auto bg-slate-950/40 relative font-sans text-slate-200">
        {children}
      </div>

      {/* Resize Handle (Bottom Right) */}
      {!isMax && (
        <div
          onMouseDown={handleMouseDownResize}
          className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize z-50 group flex items-center justify-center"
        >
          <div className="w-1.5 h-1.5 border-r-2 border-b-2 border-slate-600 group-hover:border-violet-400 transition-colors" />
        </div>
      )}
    </motion.div>
  );
};
