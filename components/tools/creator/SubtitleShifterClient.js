"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  FileText, 
  UploadCloud, 
  Clock, 
  FastForward, 
  Rewind, 
  Copy, 
  CheckCircle2, 
  Download, 
  Trash2,
  ShieldCheck,
  Link2,
  Wand2
} from "lucide-react";

// --- Time Parsing & Formatting Utility ---
const timeToMs = (timeStr) => {
  const sep = timeStr.includes(",") ? "," : ".";
  const [hours, minutes, secondsAndMs] = timeStr.split(":");
  const [seconds, ms] = secondsAndMs.split(sep);
  return (
    parseInt(hours, 10) * 3600000 +
    parseInt(minutes, 10) * 60000 +
    parseInt(seconds, 10) * 1000 +
    parseInt(ms, 10)
  );
};

const msToTime = (totalMs, separator) => {
  const safeMs = Math.max(0, totalMs); // Floor to 00:00:00,000 to prevent crash
  const h = Math.floor(safeMs / 3600000).toString().padStart(2, "0");
  const m = Math.floor((safeMs % 3600000) / 60000).toString().padStart(2, "0");
  const s = Math.floor((safeMs % 60000) / 1000).toString().padStart(2, "0");
  const ms = (safeMs % 1000).toString().padStart(3, "0");
  return `${h}:${m}:${s}${separator}${ms}`;
};

export default function SubtitleShifterClient() {
  // --- State ---
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  
  // Shift Controls
  const [direction, setDirection] = useState("forward"); // 'forward' | 'backward'
  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [seconds, setSeconds] = useState("");
  const [milliseconds, setMilliseconds] = useState("");
  
  // UI State
  const [isDragging, setIsDragging] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isSyncingScroll, setIsSyncingScroll] = useState(false);
  
  const fileInputRef = useRef(null);
  const inputScrollRef = useRef(null);
  const outputScrollRef = useRef(null);

  // --- Core Shifting Logic (Debounced) ---
  useEffect(() => {
    const shiftSubtitles = () => {
      if (!inputText.trim()) {
        setOutputText("");
        return;
      }

      const hVal = parseFloat(hours) || 0;
      const mVal = parseFloat(minutes) || 0;
      const secVal = parseFloat(seconds) || 0;
      const msVal = parseFloat(milliseconds) || 0;
      
      const totalOffsetMs = (hVal * 3600000) + (mVal * 60000) + (secVal * 1000) + msVal;
      
      if (totalOffsetMs === 0) {
        setOutputText(inputText);
        return;
      }

      const finalOffset = direction === "forward" ? totalOffsetMs : -totalOffsetMs;

      // Strict Regex to match SRT (00:00:00,000) and VTT (00:00:00.000) formats safely
      const regex = /(\d{2}:\d{2}:\d{2}[,\.]\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2}[,\.]\d{3})/g;

      const shifted = inputText.replace(regex, (match, start, end) => {
        const sep1 = start.includes(",") ? "," : ".";
        const sep2 = end.includes(",") ? "," : ".";
        const newStart = msToTime(timeToMs(start) + finalOffset, sep1);
        const newEnd = msToTime(timeToMs(end) + finalOffset, sep2);
        return `${newStart} --> ${newEnd}`;
      });

      setOutputText(shifted);
    };

    const timeoutId = setTimeout(shiftSubtitles, 200);
    return () => clearTimeout(timeoutId);
  }, [inputText, direction, hours, minutes, seconds, milliseconds]);

  // --- Handlers ---
  const handleFileUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setInputText(e.target.result);
    };
    reader.readAsText(file);
  };

  const onDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const onDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  // Synced Scrolling Engine
  const handleScroll = (source) => {
    if (isSyncingScroll) return; // Prevent infinite loop
    setIsSyncingScroll(true);
    
    if (source === 'input' && inputScrollRef.current && outputScrollRef.current) {
      outputScrollRef.current.scrollTop = inputScrollRef.current.scrollTop;
    } else if (source === 'output' && inputScrollRef.current && outputScrollRef.current) {
      inputScrollRef.current.scrollTop = outputScrollRef.current.scrollTop;
    }
    
    // Release lock after a tiny frame delay
    setTimeout(() => setIsSyncingScroll(false), 10);
  };

  const handleCopy = async () => {
    if (!outputText) return;
    try {
      await navigator.clipboard.writeText(outputText);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const handleDownload = () => {
    if (!outputText) return;
    const blob = new Blob([outputText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    
    const isVtt = inputText.includes("WEBVTT") || inputText.match(/\d{2}:\d{2}:\d{2}\.\d{3}/);
    const extension = isVtt ? ".vtt" : ".srt";
    
    link.href = url;
    link.download = `shifted-subtitles${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleClear = () => {
    setInputText("");
    setOutputText("");
    setHours("");
    setMinutes("");
    setSeconds("");
    setMilliseconds("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // --- NEW: Load Sample Logic ---
  const handleLoadSample = () => {
    const sampleSRT = `1
00:00:01,000 --> 00:00:04,000
Welcome to the Subtitle Sync Shifter!

2
00:00:05,500 --> 00:00:08,500
You can use this tool to easily delay or hasten
your out-of-sync subtitles.

3
00:00:09,000 --> 00:00:12,000
Watch the right panel to see how these timestamps
instantly shift forward by 2.5 seconds!`;

    setInputText(sampleSRT);
    setDirection("forward");
    setHours("");
    setMinutes("");
    setSeconds("2");
    setMilliseconds("500");
  };

  return (
    <div className="max-w-7xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-10 rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-arrows::-webkit-outer-spin-button,
        .hide-arrows::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
        .hide-arrows { -moz-appearance: textfield; }
      `}} />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 border-b border-base-200 pb-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm shrink-0">
            <FileText size={28} className="sm:w-8 sm:h-8" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-foreground tracking-tight leading-tight">Subtitle Sync Shifter</h2>
            <p className="text-xs sm:text-sm text-foreground/60 font-medium mt-1">Delay & hasten SRT/VTT files perfectly</p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-success/10 border border-success/20 rounded-xl text-success shadow-sm w-full md:w-auto justify-center">
          <ShieldCheck size={18} />
          <span className="text-xs font-bold uppercase tracking-wider">100% Local Privacy</span>
        </div>
      </div>

      {/* Premium Control Dashboard */}
      <div className="bg-base-200/50 p-4 sm:p-6 rounded-[2rem] border border-base-300 shadow-sm mb-8 flex flex-col xl:flex-row gap-6 xl:gap-8 items-start xl:items-center justify-between">
        
        {/* Shift Controls Wrapper */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 w-full xl:w-auto">
          
          {/* Segmented Direction Toggle */}
          <div className="flex items-center bg-base-300/50 rounded-xl p-1 shadow-inner w-full sm:w-auto">
            <button 
              onClick={() => setDirection("forward")}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-lg text-sm font-bold transition-all duration-300 ${direction === "forward" ? "bg-primary text-white shadow-md" : "text-foreground/60 hover:text-foreground"}`}
            >
              <FastForward size={16} /> Delay (+)
            </button>
            <button 
              onClick={() => setDirection("backward")}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-lg text-sm font-bold transition-all duration-300 ${direction === "backward" ? "bg-secondary text-white shadow-md" : "text-foreground/60 hover:text-foreground"}`}
            >
              <Rewind size={16} /> Hasten (-)
            </button>
          </div>

          {/* Time Inputs Grid */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 w-full sm:w-auto">
            
            <div className="flex flex-col">
              <label className="text-[10px] font-bold uppercase tracking-wider text-foreground/50 mb-1 ml-1">Hours</label>
              <input 
                type="number" min="0" placeholder="00" value={hours} onChange={(e) => setHours(e.target.value)}
                className="w-full sm:w-20 h-12 text-center bg-base-100 border border-base-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 text-lg font-black text-foreground transition-all outline-none hide-arrows shadow-inner"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] font-bold uppercase tracking-wider text-foreground/50 mb-1 ml-1">Minutes</label>
              <input 
                type="number" min="0" max="59" placeholder="00" value={minutes} onChange={(e) => setMinutes(e.target.value)}
                className="w-full sm:w-20 h-12 text-center bg-base-100 border border-base-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 text-lg font-black text-foreground transition-all outline-none hide-arrows shadow-inner"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] font-bold uppercase tracking-wider text-foreground/50 mb-1 ml-1">Seconds</label>
              <input 
                type="number" min="0" max="59" placeholder="00" value={seconds} onChange={(e) => setSeconds(e.target.value)}
                className="w-full sm:w-20 h-12 text-center bg-base-100 border border-base-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 text-lg font-black text-foreground transition-all outline-none hide-arrows shadow-inner"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] font-bold uppercase tracking-wider text-foreground/50 mb-1 ml-1">Millisecs</label>
              <input 
                type="number" min="0" max="999" placeholder="000" value={milliseconds} onChange={(e) => setMilliseconds(e.target.value)}
                className="w-full sm:w-24 h-12 text-center bg-base-100 border border-base-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 text-lg font-black text-foreground transition-all outline-none hide-arrows shadow-inner"
              />
            </div>
          </div>
        </div>

        {/* Upload Action */}
        <div className="w-full xl:w-auto flex items-center justify-end border-t xl:border-t-0 border-base-300 pt-6 xl:pt-0">
          <input 
            type="file" accept=".srt,.vtt,.txt" className="hidden" ref={fileInputRef} 
            onChange={(e) => { if (e.target.files?.length) handleFileUpload(e.target.files[0]); }}
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-2 w-full xl:w-auto px-6 py-3.5 bg-base-100 border-2 border-dashed border-primary/50 text-primary hover:bg-primary/5 rounded-xl font-bold transition-all shadow-sm"
          >
            <UploadCloud size={20} /> Upload SRT / VTT
          </button>
        </div>
      </div>

      {/* Dual Pane Synced Editors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        
        {/* Left Pane: Original Input */}
        <div className="flex flex-col h-full bg-base-200/30 rounded-3xl border border-base-300 overflow-hidden shadow-sm relative group">
          <div className="flex items-center justify-between p-3 sm:p-4 border-b border-base-300 bg-base-100/50">
            <div className="flex items-center gap-2 text-foreground font-bold text-sm">
              <Clock size={16} className="text-primary" /> Original Text
            </div>
            
            {/* Added Sample & Clear Controls */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button 
                onClick={handleLoadSample} 
                className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-lg transition-colors text-[10px] sm:text-xs font-bold uppercase tracking-wider"
              >
                <Wand2 size={14} /> Try Sample
              </button>
              <button 
                onClick={handleClear} 
                className="text-foreground/40 hover:text-error transition-colors flex items-center gap-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2"
              >
                <Trash2 size={14} /> Clear All
              </button>
            </div>
          </div>
          
          <textarea
            ref={inputScrollRef}
            onScroll={() => handleScroll('input')}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            spellCheck="false"
            placeholder="Paste your SRT or VTT content here...&#10;Or drag and drop a subtitle file to begin."
            className={`flex-1 w-full p-4 sm:p-6 min-h-[300px] sm:min-h-[500px] font-mono text-xs sm:text-sm leading-relaxed resize-y outline-none transition-colors duration-300
              ${isDragging ? 'bg-primary/5 border-2 border-primary border-dashed' : 'bg-transparent text-foreground focus:bg-base-100 focus:ring-inset focus:ring-1 focus:ring-primary/20'}
            `}
          />
        </div>

        {/* Right Pane: Shifted Output */}
        <div className="flex flex-col h-full bg-[#0F172A] rounded-3xl border border-gray-800 overflow-hidden shadow-inner relative">
          <div className="flex items-center justify-between p-3 sm:p-4 border-b border-gray-800 bg-[#1E293B]">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <FileText size={16} className="text-emerald-400" /> Shifted Output
              {inputText && <Link2 size={14} className="text-emerald-400/50 hidden sm:block" title="Scroll Sync Active" />}
            </div>
            
            {/* Output Actions */}
            <div className="flex items-center gap-2">
              <button 
                onClick={handleCopy} disabled={!outputText}
                className={`btn btn-xs sm:btn-sm rounded-lg border-none ${isCopied ? "bg-emerald-500 text-white hover:bg-emerald-600" : "bg-gray-700 text-white hover:bg-gray-600 disabled:opacity-50"}`}
              >
                {isCopied ? <CheckCircle2 size={14} className="mr-1" /> : <Copy size={14} className="mr-1" />}
                {isCopied ? "Copied" : "Copy"}
              </button>
              <button 
                onClick={handleDownload} disabled={!outputText}
                className="btn btn-xs sm:btn-sm bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg border-none disabled:opacity-50 shadow-lg shadow-emerald-500/20"
              >
                <Download size={14} className="mr-1" /> Save File
              </button>
            </div>
          </div>
          
          <textarea
            ref={outputScrollRef}
            onScroll={() => handleScroll('output')}
            readOnly
            value={outputText}
            spellCheck="false"
            placeholder="Your time-shifted subtitles will instantly appear here in perfect sync..."
            className="flex-1 w-full p-4 sm:p-6 min-h-[300px] sm:min-h-[500px] font-mono text-xs sm:text-sm leading-relaxed resize-y outline-none bg-transparent text-emerald-400 placeholder:text-gray-600"
          />
        </div>

      </div>
    </div>
  );
}