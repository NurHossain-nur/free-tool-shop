"use client";

import React, { useState, useEffect } from "react";
import { 
  PlaySquare, 
  ListOrdered, 
  Trash2, 
  ArrowUp, 
  ArrowDown, 
  Plus, 
  Copy, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Settings2,
  RotateCcw,
  Wand2,
  FastForward,
  Timer
} from "lucide-react";

// --- Time Utility Functions ---
const formatTimeInput = (rawStr) => {
  let clean = rawStr.replace(/[^\d:]/g, "");
  if (clean.includes(":")) {
    let parts = clean.split(":");
    return parts.map(p => p.padStart(2, "0")).join(":");
  }
  if (!clean) return "";
  let val = parseInt(clean, 10);
  if (isNaN(val)) return "";
  
  let s = (val % 100).toString().padStart(2, "0");
  let m = Math.floor((val / 100) % 100).toString().padStart(2, "0");
  let h = Math.floor(val / 10000);
  
  if (h > 0) return `${h.toString().padStart(2, "0")}:${m}:${s}`;
  return `${m}:${s}`;
};

const timeToSeconds = (timeStr) => {
  if (!timeStr) return 999999;
  const parts = timeStr.split(':').reverse();
  let secs = 0;
  if (parts[0]) secs += parseInt(parts[0], 10) || 0;
  if (parts[1]) secs += (parseInt(parts[1], 10) || 0) * 60;
  if (parts[2]) secs += (parseInt(parts[2], 10) || 0) * 3600;
  return secs;
};

const secondsToTime = (secs) => {
  if (secs < 0) secs = 0;
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  if (h > 0) return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

const generateId = () => Math.random().toString(36).substring(2, 9);

export default function TimestampGeneratorClient() {
  // --- State ---
  const [chapters, setChapters] = useState([]);
  const [separator, setSeparator] = useState(" - ");
  const [isMounted, setIsMounted] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  
  // Pro Feature States
  const [viewMode, setViewMode] = useState("builder"); // 'builder' or 'import'
  const [importText, setImportText] = useState("");
  const [shiftAmount, setShiftAmount] = useState(10); // seconds to shift
  const [shiftDirection, setShiftDirection] = useState("add"); // 'add' or 'subtract'

  // --- Hydration & Local Storage ---
  useEffect(() => {
    setIsMounted(true);
    const savedChapters = localStorage.getItem("yt_chapters");
    const savedSeparator = localStorage.getItem("yt_separator");

    if (savedChapters) {
      setChapters(JSON.parse(savedChapters));
    } else {
      setChapters([{ id: generateId(), time: "00:00", title: "Intro" }]);
    }
    if (savedSeparator) setSeparator(savedSeparator);
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("yt_chapters", JSON.stringify(chapters));
      localStorage.setItem("yt_separator", separator);
    }
  }, [chapters, separator, isMounted]);

  // --- Core Actions ---
  const addChapter = () => {
    setChapters([...chapters, { id: generateId(), time: "", title: "" }]);
  };

  const updateChapter = (id, field, value) => {
    setChapters(chapters.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const handleTimeBlur = (id, currentTime) => {
    updateChapter(id, "time", formatTimeInput(currentTime));
  };

  const removeChapter = (id) => setChapters(chapters.filter(c => c.id !== id));

  const moveChapter = (index, direction) => {
    if (index === 0 && direction === -1) return;
    if (index === chapters.length - 1 && direction === 1) return;
    const newChapters = [...chapters];
    const temp = newChapters[index];
    newChapters[index] = newChapters[index + direction];
    newChapters[index + direction] = temp;
    setChapters(newChapters);
  };

  const sortChronologically = () => {
    const sorted = [...chapters].sort((a, b) => timeToSeconds(a.time) - timeToSeconds(b.time));
    setChapters(sorted);
  };

  const clearAll = () => {
    if (confirm("Clear all chapters?")) {
      setChapters([{ id: generateId(), time: "00:00", title: "Intro" }]);
    }
  };

  // --- Pro Features: Magic Import & Time Shifting ---
  const handleMagicImport = () => {
    if (!importText.trim()) return;
    const lines = importText.split('\n');
    const newChapters = [];
    const timeRegex = /\b(\d{1,2}:\d{2}(?::\d{2})?)\b/; // Matches 00:00 or 00:00:00
    
    lines.forEach(line => {
      const match = line.match(timeRegex);
      if (match) {
        const timeStr = match[1];
        // Strip the time and common separators from the title
        let titleStr = line.replace(timeStr, '').replace(/^[-|:.\s]+|[-|:.\s]+$/g, '').trim();
        newChapters.push({ id: generateId(), time: timeStr, title: titleStr || "Chapter" });
      }
    });

    if (newChapters.length > 0) {
      // Merge or replace
      const merged = chapters.length === 1 && !chapters[0].title.trim() ? newChapters : [...chapters, ...newChapters];
      setChapters(merged);
      setImportText("");
      setViewMode("builder");
    } else {
      alert("No timestamps found in the text. Format must be MM:SS or HH:MM:SS.");
    }
  };

  const handleTimeShift = () => {
    if (!shiftAmount || isNaN(shiftAmount)) return;
    const offset = shiftDirection === "add" ? parseInt(shiftAmount) : -parseInt(shiftAmount);
    
    const shifted = chapters.map(c => {
      if (!c.time) return c;
      let secs = timeToSeconds(c.time) + offset;
      return { ...c, time: secondsToTime(secs) };
    });
    setChapters(shifted);
  };

  // --- Validation & Export ---
  const getFormattedOutput = () => {
    return chapters
      .filter(c => c.time.trim() || c.title.trim())
      .map(c => `${c.time}${separator}${c.title}`)
      .join("\n");
  };

  const handleCopy = async () => {
    const output = getFormattedOutput();
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      alert("Failed to copy.");
    }
  };

  // Validations
  const hasValidStart = chapters.length > 0 && (chapters[0].time === "00:00" || chapters[0].time === "00:00:00" || chapters[0].time === "0:00");
  
  // Calculate chapter durations for the 10-second rule check
  const getDurations = () => {
    const sorted = [...chapters].sort((a, b) => timeToSeconds(a.time) - timeToSeconds(b.time));
    const durations = {};
    for (let i = 0; i < sorted.length; i++) {
      if (i < sorted.length - 1) {
        durations[sorted[i].id] = timeToSeconds(sorted[i+1].time) - timeToSeconds(sorted[i].time);
      } else {
        durations[sorted[i].id] = null; // Last chapter runs to the end
      }
    }
    return durations;
  };
  
  const durations = getDurations();
  const hasShortChapter = Object.values(durations).some(d => d !== null && d < 10);

  if (!isMounted) return null;

  return (
    <div className="glow-border bg-base-100 p-4 sm:p-6 lg:p-8 rounded-[2rem] shadow-2xl border border-base-200/60">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 border-b border-base-200 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-rose-500/10 text-rose-500 rounded-xl shadow-inner">
            <PlaySquare size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-foreground tracking-tight">YouTube Chapter Engine Pro</h2>
            <p className="text-sm text-foreground/60 font-medium">Smart format, shift, and auto-save</p>
          </div>
        </div>

        {/* Top Actions */}
        <div className="flex items-center gap-2 w-full sm:w-auto bg-base-200 p-1 rounded-xl border border-base-300">
          <button 
            onClick={() => setViewMode("builder")}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-all ${viewMode === "builder" ? "bg-base-100 text-primary shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
          >
            <ListOrdered size={14} /> Builder
          </button>
          <button 
            onClick={() => setViewMode("import")}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-all ${viewMode === "import" ? "bg-base-100 text-primary shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
          >
            <Wand2 size={14} /> Magic Import
          </button>
        </div>
      </div>

      {/* Dual Pane Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* LEFT PANE: Editor Area */}
        <div className="flex flex-col h-full gap-4">
          
          {viewMode === "builder" ? (
            <>
              {/* Builder Toolbar */}
              <div className="flex flex-wrap justify-between items-center gap-2 px-1">
                <div className="flex items-center gap-2 text-foreground font-bold text-sm">
                  <Clock size={16} className="text-primary"/> Timestamps
                </div>
                <div className="flex gap-2">
                  <button onClick={sortChronologically} className="btn btn-xs bg-base-200 text-foreground border-base-300 hover:border-primary hover:text-primary transition-colors">
                    <ListOrdered size={12} className="mr-1" /> Sort
                  </button>
                  <button onClick={clearAll} className="btn btn-xs bg-error/10 text-error border-error/20 hover:bg-error hover:text-white transition-colors">
                    <Trash2 size={12} className="mr-1" /> Clear
                  </button>
                </div>
              </div>

              {/* Rows Container */}
              <div className="space-y-3 bg-base-200/30 p-3 sm:p-4 rounded-2xl border border-base-300 shadow-inner flex-1 overflow-y-auto max-h-[500px] lg:max-h-[600px]">
                {chapters.map((chapter, index) => {
                  const duration = durations[chapter.id];
                  const isShort = duration !== null && duration < 10;

                  return (
                    <div key={chapter.id} className={`flex items-center gap-2 sm:gap-3 p-3 bg-base-100 border rounded-xl shadow-sm transition-all duration-300 group relative ${isShort ? 'border-warning/50 bg-warning/5' : 'border-base-200 hover:border-primary/40'}`}>
                      
                      {/* Reorder Buttons */}
                      <div className="flex flex-col gap-0.5 shrink-0">
                        <button onClick={() => moveChapter(index, -1)} disabled={index === 0} className="text-foreground/30 hover:text-primary disabled:opacity-30 transition-colors p-0.5">
                          <ArrowUp size={14} strokeWidth={3} />
                        </button>
                        <button onClick={() => moveChapter(index, 1)} disabled={index === chapters.length - 1} className="text-foreground/30 hover:text-primary disabled:opacity-30 transition-colors p-0.5">
                          <ArrowDown size={14} strokeWidth={3} />
                        </button>
                      </div>

                      {/* Inputs */}
                      <div className="flex-1 flex flex-col sm:flex-row gap-2">
                        <div className="relative shrink-0 sm:w-28">
                          <input 
                            type="text" value={chapter.time}
                            onChange={(e) => updateChapter(chapter.id, "time", e.target.value)}
                            onBlur={(e) => handleTimeBlur(chapter.id, e.target.value)}
                            placeholder="00:00"
                            className="input input-sm w-full font-mono font-bold bg-base-200 border-base-300 focus:border-primary focus:ring-0 text-foreground rounded-lg h-10"
                          />
                        </div>
                        <div className="relative flex-1">
                          <input 
                            type="text" value={chapter.title}
                            onChange={(e) => updateChapter(chapter.id, "title", e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Enter') addChapter(); }}
                            placeholder="Chapter Title"
                            className="input input-sm w-full bg-base-200 border-base-300 focus:border-primary focus:ring-0 text-foreground font-medium rounded-lg h-10"
                          />
                        </div>
                      </div>

                      {/* Duration Indicator */}
                      <div className="hidden sm:flex flex-col items-center justify-center w-12 shrink-0 border-l border-base-200 pl-2 text-[10px] font-bold">
                        <span className="text-foreground/40 uppercase">Length</span>
                        <span className={isShort ? "text-warning" : "text-primary"}>
                          {duration !== null ? `${duration}s` : 'End'}
                        </span>
                      </div>

                      {/* Delete Button */}
                      <button onClick={() => removeChapter(chapter.id)} className="p-2 text-foreground/30 hover:text-error hover:bg-error/10 rounded-lg transition-colors shrink-0">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  );
                })}

                <button 
                  onClick={addChapter}
                  className="w-full py-4 mt-2 rounded-xl border-2 border-dashed border-base-300 text-foreground/50 font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary/5 hover:border-primary/50 hover:text-primary transition-all duration-300"
                >
                  <Plus size={18} /> Add Chapter
                </button>
              </div>

              {/* Pro Feature: Bulk Time Shifting */}
              <div className="bg-base-200/50 p-4 rounded-2xl border border-base-300 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 mt-2">
                <div className="flex items-center gap-2 text-sm font-bold text-foreground/80">
                  <FastForward size={16} className="text-secondary" /> Bulk Time Shift
                </div>
                <div className="flex items-center gap-2 flex-1 sm:flex-none">
                  <select 
                    value={shiftDirection} onChange={(e) => setShiftDirection(e.target.value)}
                    className="select select-sm border-base-300 bg-base-100 text-foreground font-bold focus:border-primary focus:ring-0 rounded-lg h-9 w-24"
                  >
                    <option value="add">Add (+)</option>
                    <option value="subtract">Sub (-)</option>
                  </select>
                  <input 
                    type="number" min="1" value={shiftAmount} onChange={(e) => setShiftAmount(e.target.value)}
                    className="input input-sm w-16 text-center font-mono font-bold bg-base-100 border-base-300 focus:border-primary focus:ring-0 text-foreground rounded-lg h-9"
                  />
                  <span className="text-xs font-bold text-foreground/50 mr-1">secs</span>
                  <button onClick={handleTimeShift} className="btn btn-sm btn-secondary text-secondary-content">Apply</button>
                </div>
              </div>
            </>
          ) : (
            /* Magic Import Pane */
            <div className="flex flex-col h-full bg-base-200/30 rounded-2xl border border-base-300 shadow-inner p-4 animate-in fade-in zoom-in-95 duration-300">
              <h3 className="text-lg font-bold text-foreground flex items-center gap-2 mb-2">
                <Wand2 size={20} className="text-primary"/> Magic Text Import
              </h3>
              <p className="text-sm text-foreground/70 mb-4">
                Paste your messy notes, script, or description below. Our engine will automatically extract the timestamps and titles to build your list.
              </p>
              <textarea
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                placeholder="00:00 Intro sequence&#10;02:15 Unboxing the product&#10;14:30 Final review..."
                className="flex-1 w-full p-4 font-mono text-sm leading-relaxed resize-none outline-none text-foreground bg-base-100 border border-base-300 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary/30 mb-4"
              />
              <div className="flex gap-3">
                <button onClick={() => setViewMode("builder")} className="btn btn-outline border-base-300 hover:bg-base-300 flex-1">Cancel</button>
                <button onClick={handleMagicImport} className="btn btn-primary shadow-md flex-1">
                  <Wand2 size={18} className="mr-1"/> Extract Chapters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT PANE: Output & Validation */}
        <div className="flex flex-col h-full gap-4">
          
          <div className="flex justify-between items-center px-1">
            <div className="flex items-center gap-2 text-foreground font-bold text-sm">
              <Settings2 size={16} className="text-secondary"/> Output Settings
            </div>
            
            {/* Separator Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-foreground/50 uppercase tracking-wider hidden sm:inline-block">Format</span>
              <select 
                value={separator} onChange={(e) => setSeparator(e.target.value)}
                className="select select-sm border-base-300 bg-base-200 text-foreground font-bold focus:border-primary focus:ring-0 rounded-lg h-8 min-h-0"
              >
                <option value=" ">Space (00:00 Intro)</option>
                <option value=" - ">Dash (00:00 - Intro)</option>
                <option value=" | ">Pipe (00:00 | Intro)</option>
              </select>
            </div>
          </div>

          {/* Validation Banners */}
          <div className="space-y-3">
            {!hasValidStart && (
              <div className="bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl flex items-start gap-3 animate-in fade-in">
                <AlertTriangle size={18} className="text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-xs font-bold text-rose-500 uppercase tracking-wider block mb-0.5">YouTube Rule Violation</strong>
                  <p className="text-sm text-rose-600 dark:text-rose-400 leading-snug">
                    Chapters will not work unless the first timestamp starts exactly at <strong>00:00</strong>.
                  </p>
                </div>
              </div>
            )}
            
            {hasShortChapter && (
              <div className="bg-warning/10 border border-warning/30 p-3 rounded-xl flex items-start gap-3 animate-in fade-in">
                <Timer size={18} className="text-warning shrink-0 mt-0.5" />
                <div>
                  <strong className="text-xs font-bold text-warning uppercase tracking-wider block mb-0.5">10-Second Rule Violation</strong>
                  <p className="text-sm text-warning-content dark:text-yellow-200 leading-snug">
                    YouTube requires every chapter to be at least 10 seconds long. Please adjust the times highlighted in yellow.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Preview Textarea */}
          <div className="relative flex-1 flex flex-col bg-[#0F172A] rounded-2xl border border-gray-800 shadow-inner overflow-hidden min-h-[300px]">
            <textarea
              readOnly
              value={getFormattedOutput()}
              placeholder="Your formatted chapters will appear here..."
              className={`flex-1 w-full p-5 font-mono text-sm leading-loose resize-none outline-none bg-transparent whitespace-pre overflow-auto transition-colors ${hasValidStart && !hasShortChapter ? 'text-emerald-400' : 'text-rose-400/80'}`}
              spellCheck="false"
            />
            
            {/* Copy Button Footer */}
            <div className="bg-[#1E293B] border-t border-gray-800 p-3 shrink-0">
              <button 
                onClick={handleCopy}
                disabled={chapters.length === 0}
                className={`btn w-full h-14 text-base rounded-xl border-none shadow-lg transition-all duration-300 disabled:opacity-50 ${isCopied ? "bg-emerald-500 text-white hover:bg-emerald-600" : "bg-primary text-primary-content hover:bg-primary/90"}`}
              >
                {isCopied ? <CheckCircle2 size={20} className="mr-1 animate-in zoom-in" /> : <Copy size={20} className="mr-1" />} 
                {isCopied ? "Copied to Clipboard!" : "Copy to Clipboard"}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}