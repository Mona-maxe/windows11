import React, { useState, useRef, useEffect } from "react";
import { vfs, DESKTOP_ID, ROOT_ID } from "../../services/vfs";
import { useOS } from "../../context/OSContext";
import { Terminal as TerminalIcon } from "lucide-react";

interface TerminalLine {
  id: string;
  type: "input" | "output" | "error" | "ascii";
  text: string;
}

export const TerminalApp: React.FC = () => {
  const { setOSState, settings } = useOS();
  const [currentFolderId, setCurrentFolderId] = useState<string>(DESKTOP_ID);
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      id: "welcome",
      type: "output",
      text: "AL-OS Terminal Environment [Version 2.6.0]\nType 'help' to view available system commands.",
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const getCurrentFolderName = () => {
    const node = vfs.getNode(currentFolderId);
    return node ? node.name : "root";
  };

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    // Add input line
    const prompt = `admin@al-os:~/${getCurrentFolderName()}$ ${trimmed}`;
    const newLines: TerminalLine[] = [
      ...history,
      { id: `input_${Date.now()}`, type: "input", text: prompt },
    ];

    const parts = trimmed.split(" ");
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    switch (command) {
      case "help":
        newLines.push({
          id: `out_${Date.now()}`,
          type: "output",
          text: `AVAILABLE COMMANDS:
  help       - Display command list
  clear      - Clear terminal screen
  ls         - List files and folders
  cd <dir>   - Change directory
  mkdir <dir>- Create a new folder
  touch <file> - Create a new empty text file
  cat <file> - View file contents
  echo <text>- Print text output
  rm <item>  - Delete file or folder
  date       - Show current system date and time
  whoami     - Show logged in user
  neofetch   - Display AL-OS system overview & specs
  about      - Display AL-OS system credits
  shutdown   - Shut down AL-OS
  reboot     - Reboot AL-OS`,
        });
        break;

      case "clear":
        setHistory([]);
        setInputVal("");
        return;

      case "ls": {
        const items = vfs.getChildren(currentFolderId);
        if (items.length === 0) {
          newLines.push({ id: `out_${Date.now()}`, type: "output", text: "(Directory is empty)" });
        } else {
          const listText = items
            ? items
                .map(
                  (i) =>
                    `${i.type === "folder" ? "[DIR]" : "[FILE]"} ${i.name} ${
                      i.size ? `(${i.size}B)` : ""
                    }`
                )
                .join("\n")
            : "";
          newLines.push({ id: `out_${Date.now()}`, type: "output", text: listText });
        }
        break;
      }

      case "cd": {
        if (!args[0] || args[0] === "~" || args[0] === "/") {
          setCurrentFolderId(ROOT_ID);
        } else if (args[0] === "..") {
          const node = vfs.getNode(currentFolderId);
          if (node && node.parentId) {
            setCurrentFolderId(node.parentId);
          }
        } else {
          const children = vfs.getChildren(currentFolderId);
          const target = children.find(
            (c) => c.type === "folder" && c.name.toLowerCase() === args[0].toLowerCase()
          );
          if (target) {
            setCurrentFolderId(target.id);
          } else {
            newLines.push({
              id: `err_${Date.now()}`,
              type: "error",
              text: `cd: no such folder: ${args[0]}`,
            });
          }
        }
        break;
      }

      case "mkdir": {
        if (!args[0]) {
          newLines.push({ id: `err_${Date.now()}`, type: "error", text: "mkdir: missing directory name" });
        } else {
          vfs.createFolder(currentFolderId, args[0]);
          newLines.push({ id: `out_${Date.now()}`, type: "output", text: `Folder '${args[0]}' created.` });
        }
        break;
      }

      case "touch": {
        if (!args[0]) {
          newLines.push({ id: `err_${Date.now()}`, type: "error", text: "touch: missing file name" });
        } else {
          vfs.createFile(currentFolderId, args[0], "", "txt");
          newLines.push({ id: `out_${Date.now()}`, type: "output", text: `File '${args[0]}' created.` });
        }
        break;
      }

      case "cat": {
        if (!args[0]) {
          newLines.push({ id: `err_${Date.now()}`, type: "error", text: "cat: missing file name" });
        } else {
          const children = vfs.getChildren(currentFolderId);
          const target = children.find(
            (c) => c.type === "file" && c.name.toLowerCase() === args[0].toLowerCase()
          );
          if (target) {
            newLines.push({
              id: `out_${Date.now()}`,
              type: "output",
              text: target.content || "(File is empty)",
            });
          } else {
            newLines.push({
              id: `err_${Date.now()}`,
              type: "error",
              text: `cat: ${args[0]}: No such file`,
            });
          }
        }
        break;
      }

      case "echo": {
        newLines.push({ id: `out_${Date.now()}`, type: "output", text: args.join(" ") });
        break;
      }

      case "rm": {
        if (!args[0]) {
          newLines.push({ id: `err_${Date.now()}`, type: "error", text: "rm: missing item name" });
        } else {
          const children = vfs.getChildren(currentFolderId);
          const target = children.find((c) => c.name.toLowerCase() === args[0].toLowerCase());
          if (target) {
            vfs.deleteNode(target.id);
            newLines.push({ id: `out_${Date.now()}`, type: "output", text: `Removed '${args[0]}'.` });
          } else {
            newLines.push({ id: `err_${Date.now()}`, type: "error", text: `rm: cannot remove '${args[0]}': No such file or directory` });
          }
        }
        break;
      }

      case "date": {
        newLines.push({ id: `out_${Date.now()}`, type: "output", text: new Date().toString() });
        break;
      }

      case "whoami": {
        newLines.push({ id: `out_${Date.now()}`, type: "output", text: settings.userName });
        break;
      }

      case "neofetch": {
        newLines.push({
          id: `ascii_${Date.now()}`,
          type: "ascii",
          text: `
    ___    __       ____  _____
   /   |  / /      / __ \\/ ___/
  / /| | / /      / / / /\\__ \\ 
 / ___ |/ /___   / /_/ /___/ / 
/_/  |_/_____/   \\____//____/  
-------------------------------
OS: AL-OS v2.6.0 64-bit Web Operating System
Kernel: AL-Kernel 2.6.0-generic
Host: Cloud Run Virtual Container
Uptime: 24 mins, 12 secs
Shell: AL-OS Bash 1.0
Resolution: ${window.innerWidth}x${window.innerHeight}
Theme: Electric Violet / Dark Glass
Memory: 482MB / 8192MB Used
`,
        });
        break;
      }

      case "about": {
        newLines.push({
          id: `out_${Date.now()}`,
          type: "output",
          text: "AL-OS Virtual System v2.6.0\nDesigned & Engineered as a complete luxury web-based operating system.",
        });
        break;
      }

      case "shutdown": {
        newLines.push({ id: `out_${Date.now()}`, type: "output", text: "Initiating OS shutdown sequence..." });
        setTimeout(() => setOSState("shutdown"), 1000);
        break;
      }

      case "reboot": {
        newLines.push({ id: `out_${Date.now()}`, type: "output", text: "Rebooting AL-OS Kernel..." });
        setTimeout(() => setOSState("reboot"), 1000);
        break;
      }

      default: {
        newLines.push({
          id: `err_${Date.now()}`,
          type: "error",
          text: `Command not found: ${command}. Type 'help' for available commands.`,
        });
        break;
      }
    }

    setHistory(newLines);
    setInputVal("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(inputVal);
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="h-full bg-slate-950/95 text-emerald-400 font-mono text-xs sm:text-sm p-4 overflow-y-auto select-text font-medium"
    >
      <div className="space-y-2">
        {history.map((line) => (
          <div
            key={line.id}
            className={`whitespace-pre-wrap leading-relaxed ${
              line.type === "error"
                ? "text-rose-400"
                : line.type === "input"
                ? "text-slate-100 font-bold"
                : line.type === "ascii"
                ? "text-violet-400 font-bold"
                : "text-emerald-400"
            }`}
          >
            {line.text}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 mt-2">
        <span className="text-violet-400 font-bold">
          admin@al-os:~/{getCurrentFolderName()}$
        </span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          className="flex-1 bg-transparent border-none text-slate-100 focus:outline-none font-mono text-xs sm:text-sm"
        />
      </div>

      <div ref={bottomRef} />
    </div>
  );
};
