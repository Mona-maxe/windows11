import React from "react";
import { OSProvider, useOS } from "./context/OSContext";
import { BootScreen } from "./components/system/BootScreen";
import { LockScreen } from "./components/system/LockScreen";
import { DesktopCanvas } from "./components/system/DesktopCanvas";
import { Taskbar } from "./components/system/Taskbar";
import { StartMenu } from "./components/system/StartMenu";
import { NotificationCenter } from "./components/system/NotificationCenter";
import { SystemTrayPopups } from "./components/system/SystemTrayPopups";
import { WindowFrame } from "./components/system/WindowFrame";

// Apps
import { FileManagerApp } from "./components/apps/FileManagerApp";
import { TextEditorApp } from "./components/apps/TextEditorApp";
import { TerminalApp } from "./components/apps/TerminalApp";
import { AIAssistantApp } from "./components/apps/AIAssistantApp";
import { CalculatorApp } from "./components/apps/CalculatorApp";
import { CalendarApp } from "./components/apps/CalendarApp";
import { NotesApp } from "./components/apps/NotesApp";
import { SettingsApp } from "./components/apps/SettingsApp";
import { ImageViewerApp } from "./components/apps/ImageViewerApp";
import { MediaPlayerApp } from "./components/apps/MediaPlayerApp";
import { AboutOSApp } from "./components/apps/AboutOSApp";
import { Power, RotateCcw } from "lucide-react";

const OSViewport: React.FC = () => {
  const { osState, setOSState, windows } = useOS();

  if (osState === "booting") {
    return <BootScreen />;
  }

  if (osState === "login") {
    return <LockScreen />;
  }

  if (osState === "shutdown") {
    return (
      <div className="fixed inset-0 bg-black text-slate-400 flex flex-col items-center justify-center p-8 select-none z-50 font-sans">
        <Power className="w-16 h-16 text-slate-700 mb-4 animate-pulse" />
        <h2 className="text-xl font-bold text-slate-300 mb-2">AL-OS Has Been Shut Down</h2>
        <p className="text-xs text-slate-600 mb-6 font-mono">System session closed safely.</p>
        <button
          onClick={() => setOSState("booting")}
          className="px-5 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-bold transition-all"
        >
          Power On AL-OS
        </button>
      </div>
    );
  }

  if (osState === "reboot") {
    setTimeout(() => {
      setOSState("booting");
    }, 1200);

    return (
      <div className="fixed inset-0 bg-slate-950 text-slate-300 flex flex-col items-center justify-center p-8 select-none z-50 font-sans">
        <RotateCcw className="w-12 h-12 text-violet-500 animate-spin mb-4" />
        <h2 className="text-lg font-bold">Rebooting AL-OS Kernel...</h2>
      </div>
    );
  }

  const renderAppContent = (appId: string, data?: any) => {
    switch (appId) {
      case "file-manager":
        return <FileManagerApp initialFolderId={data?.folderId} />;
      case "text-editor":
        return <TextEditorApp initialFileId={data?.fileId} />;
      case "terminal":
        return <TerminalApp />;
      case "ai-assistant":
        return <AIAssistantApp />;
      case "calculator":
        return <CalculatorApp />;
      case "calendar":
        return <CalendarApp />;
      case "notes":
        return <NotesApp />;
      case "settings":
        return <SettingsApp />;
      case "image-viewer":
        return <ImageViewerApp initialFileId={data?.fileId} />;
      case "media-player":
        return <MediaPlayerApp />;
      case "about-os":
        return <AboutOSApp />;
      default:
        return (
          <div className="p-8 text-center text-slate-400 text-xs">
            App [{appId}] initialized.
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 overflow-hidden select-none bg-slate-950">
      {/* Desktop Canvas Background & Icons */}
      <DesktopCanvas />

      {/* Render Open Windows */}
      {windows.map((win) => (
        <WindowFrame key={win.id} window={win}>
          {renderAppContent(win.appId, win.data)}
        </WindowFrame>
      ))}

      {/* Menus and Popups */}
      <StartMenu />
      <NotificationCenter />
      <SystemTrayPopups />

      {/* Taskbar at bottom */}
      <Taskbar />
    </div>
  );
};

export default function App() {
  return (
    <OSProvider>
      <OSViewport />
    </OSProvider>
  );
}
