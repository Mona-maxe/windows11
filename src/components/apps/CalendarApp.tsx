import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Plus, Trash2, Calendar as CalendarIcon } from "lucide-react";
import { CalendarEvent } from "../../types";

const CALENDAR_STORAGE_KEY = "al_os_calendar_events_v1";

export const CalendarApp: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDateStr, setSelectedDateStr] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    try {
      const saved = localStorage.getItem(CALENDAR_STORAGE_KEY);
      return saved
        ? JSON.parse(saved)
        : [
            { id: "e1", date: new Date().toISOString().split("T")[0], title: "AL-OS Launch Event", category: "work" },
            { id: "e2", date: new Date().toISOString().split("T")[0], title: "System Maintenance Check", category: "reminder" },
          ];
    } catch {
      return [];
    }
  });

  const [newEventTitle, setNewEventTitle] = useState("");
  const [newEventCat, setNewEventCat] = useState<"work" | "personal" | "reminder">("work");

  useEffect(() => {
    localStorage.setItem(CALENDAR_STORAGE_KEY, JSON.stringify(events));
  }, [events]);

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();
  const firstDayIndex = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle.trim()) return;

    const newEv: CalendarEvent = {
      id: `event_${Date.now()}`,
      date: selectedDateStr,
      title: newEventTitle.trim(),
      category: newEventCat,
    };

    setEvents((prev) => [...prev, newEv]);
    setNewEventTitle("");
  };

  const handleDeleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  const selectedDateEvents = events.filter((e) => e.date === selectedDateStr);

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  return (
    <div className="flex flex-col md:flex-row h-full bg-slate-950 text-slate-100 font-sans select-none overflow-hidden">
      {/* Left: Monthly Grid */}
      <div className="flex-1 p-5 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-violet-400" />
            <h2 className="text-base font-extrabold text-slate-100">
              {currentDate.toLocaleDateString([], { month: "long", year: "numeric" })}
            </h2>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={prevMonth}
              className="p-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextMonth}
              className="p-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 text-center text-xs font-bold text-slate-500 uppercase mb-2">
          <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
        </div>

        <div className="grid grid-cols-7 gap-1.5 flex-1">
          {Array.from({ length: firstDayIndex }).map((_, idx) => (
            <div key={`empty_${idx}`} />
          ))}

          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const dayNum = idx + 1;
            const dateObj = new Date(currentDate.getFullYear(), currentDate.getMonth(), dayNum);
            const dateStr = dateObj.toISOString().split("T")[0];
            const isSelected = dateStr === selectedDateStr;
            const hasEvents = events.some((e) => e.date === dateStr);

            return (
              <button
                key={`day_${dayNum}`}
                onClick={() => setSelectedDateStr(dateStr)}
                className={`p-2 rounded-2xl flex flex-col items-center justify-between h-12 transition-all relative border ${
                  isSelected
                    ? "bg-violet-600 text-white border-violet-400 shadow-lg shadow-violet-600/30 font-bold"
                    : "bg-slate-900/50 hover:bg-slate-800 border-slate-800/80 text-slate-200"
                }`}
              >
                <span className="text-xs">{dayNum}</span>
                {hasEvents && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isSelected ? "bg-white" : "bg-violet-400"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Selected Day Events & Add Form */}
      <div className="w-full md:w-72 bg-slate-900/50 p-5 flex flex-col justify-between">
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
            Events for {selectedDateStr}
          </h3>

          <div className="space-y-2 mt-3 max-h-60 overflow-y-auto pr-1">
            {selectedDateEvents.length === 0 ? (
              <div className="text-xs text-slate-500 py-6 text-center">No events scheduled</div>
            ) : (
              selectedDateEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-200">{ev.title}</div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-950 text-violet-400 border border-violet-800/50 uppercase mt-1 inline-block">
                      {ev.category}
                    </span>
                  </div>
                  <button
                    onClick={() => handleDeleteEvent(ev.id)}
                    className="text-slate-500 hover:text-rose-400 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <form onSubmit={handleAddEvent} className="mt-4 space-y-2 pt-3 border-t border-slate-800">
          <input
            type="text"
            placeholder="New event title..."
            value={newEventTitle}
            onChange={(e) => setNewEventTitle(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-violet-500"
          />
          <div className="flex gap-2">
            <select
              value={newEventCat}
              onChange={(e) => setNewEventCat(e.target.value as any)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-2 py-1.5 text-xs text-slate-300 focus:outline-none"
            >
              <option value="work">Work</option>
              <option value="personal">Personal</option>
              <option value="reminder">Reminder</option>
            </select>
            <button
              type="submit"
              className="flex-1 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs py-1.5 rounded-xl shadow-md flex items-center justify-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
