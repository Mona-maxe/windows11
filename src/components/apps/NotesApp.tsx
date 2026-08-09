import React, { useState, useEffect } from "react";
import { Plus, Trash2, StickyNote, Search } from "lucide-react";
import { NoteItem } from "../../types";

const NOTES_STORAGE_KEY = "al_os_notes_v1";

const NOTE_COLORS = [
  { id: "violet", bg: "bg-violet-950/80 border-violet-700/60 text-violet-100" },
  { id: "cyan", bg: "bg-cyan-950/80 border-cyan-700/60 text-cyan-100" },
  { id: "emerald", bg: "bg-emerald-950/80 border-emerald-700/60 text-emerald-100" },
  { id: "amber", bg: "bg-amber-950/80 border-amber-700/60 text-amber-100" },
  { id: "rose", bg: "bg-rose-950/80 border-rose-700/60 text-rose-100" },
];

export const NotesApp: React.FC = () => {
  const [notes, setNotes] = useState<NoteItem[]>(() => {
    try {
      const saved = localStorage.getItem(NOTES_STORAGE_KEY);
      return saved
        ? JSON.parse(saved)
        : [
            {
              id: "n1",
              title: "AL-OS Ideas",
              content: "Implement customizable glassmorphism effects and custom terminal scripts.",
              color: "violet",
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
            {
              id: "n2",
              title: "Shopping List",
              content: "- Coffee Beans\n- Mechanical Keyboard\n- OLED Display",
              color: "emerald",
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          ];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const handleAddNote = () => {
    const newNote: NoteItem = {
      id: `note_${Date.now()}`,
      title: "New Note",
      content: "",
      color: NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)].id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev]);
    setActiveNoteId(newNote.id);
  };

  const handleUpdateNote = (id: string, updates: Partial<NoteItem>) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n))
    );
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (activeNoteId === id) setActiveNoteId(null);
  };

  const filteredNotes = search.trim()
    ? notes.filter(
        (n) =>
          n.title.toLowerCase().includes(search.toLowerCase()) ||
          n.content.toLowerCase().includes(search.toLowerCase())
      )
    : notes;

  return (
    <div className="flex h-full bg-slate-950 text-slate-100 font-sans select-none overflow-hidden">
      {/* Sidebar List */}
      <div className="w-64 bg-slate-900/60 border-r border-slate-800 p-3 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <StickyNote className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Sticky Notes
            </h3>
          </div>
          <button
            onClick={handleAddNote}
            className="p-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white shadow"
            title="New Note"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-1.5 px-3 pl-8 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500"
          />
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {filteredNotes.length === 0 ? (
            <div className="text-xs text-slate-500 py-10 text-center">No notes found</div>
          ) : (
            filteredNotes.map((note) => (
              <button
                key={note.id}
                onClick={() => setActiveNoteId(note.id)}
                className={`w-full text-left p-3 rounded-2xl border transition-all ${
                  activeNoteId === note.id
                    ? "bg-violet-600/20 border-violet-500 shadow-md"
                    : "bg-slate-900/50 border-slate-800/80 hover:bg-slate-800/60"
                }`}
              >
                <div className="text-xs font-bold text-slate-100 truncate">{note.title || "Untitled"}</div>
                <div className="text-[10px] text-slate-400 line-clamp-2 mt-0.5 font-sans">
                  {note.content || "Empty note..."}
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Main Note Editor Canvas */}
      <div className="flex-1 p-6 bg-slate-950 flex flex-col overflow-hidden">
        {activeNoteId ? (
          (() => {
            const note = notes.find((n) => n.id === activeNoteId);
            if (!note) return null;
            const colorObj = NOTE_COLORS.find((c) => c.id === note.color) || NOTE_COLORS[0];

            return (
              <div className={`flex-1 rounded-3xl border ${colorObj.bg} p-6 flex flex-col gap-4 shadow-2xl backdrop-blur-xl transition-all`}>
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <input
                    type="text"
                    value={note.title}
                    onChange={(e) => handleUpdateNote(note.id, { title: e.target.value })}
                    placeholder="Note Title..."
                    className="bg-transparent text-lg font-bold text-white focus:outline-none w-full"
                  />

                  <div className="flex items-center gap-2">
                    {/* Color selector */}
                    <div className="flex items-center gap-1 bg-black/20 p-1 rounded-xl">
                      {NOTE_COLORS.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => handleUpdateNote(note.id, { color: c.id })}
                          className={`w-4 h-4 rounded-full border ${
                            note.color === c.id ? "border-white scale-110" : "border-transparent opacity-60"
                          }`}
                          style={{
                            backgroundColor:
                              c.id === "violet" ? "#8b5cf6" : c.id === "cyan" ? "#06b6d4" : c.id === "emerald" ? "#10b981" : c.id === "amber" ? "#f59e0b" : "#f43f5e",
                          }}
                        />
                      ))}
                    </div>

                    <button
                      onClick={() => handleDeleteNote(note.id)}
                      className="p-1.5 rounded-xl bg-black/20 hover:bg-rose-600/60 text-white transition-colors"
                      title="Delete Note"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <textarea
                  value={note.content}
                  onChange={(e) => handleUpdateNote(note.id, { content: e.target.value })}
                  placeholder="Start typing note content..."
                  className="flex-1 bg-transparent text-white/90 text-sm leading-relaxed resize-none focus:outline-none font-sans"
                />
              </div>
            );
          })()
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 text-xs">
            <StickyNote className="w-12 h-12 text-slate-700 mb-2" />
            <span>Select a note or create a new one</span>
          </div>
        )}
      </div>
    </div>
  );
};
