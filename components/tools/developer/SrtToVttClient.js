"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  UploadCloud, 
  Trash2, 
  Copy, 
  Download, 
  CheckCircle2, 
  FileText,
  Subtitles,
  ClipboardPaste,
  Wand2,
  Clock,
  Eraser
} from "lucide-react";

// Helper: Convert "HH:MM:SS.mmm" to total milliseconds
const timeToMs = (timeStr) => {
  const [hours, minutes, secMs] = timeStr.split(':');
  const [seconds, milliseconds] = secMs.split('.');
  return (
    parseInt(hours) * 3600000 +
    parseInt(minutes) * 60000 +
    parseInt(seconds) * 1000 +
    parseInt(milliseconds)
  );
};

// Helper: Convert total milliseconds back to "HH:MM:SS.mmm"
const msToTime = (duration) => {
  let ms = parseInt(duration);
  if (ms < 0) ms = 0; // Prevent negative time
  
  const hours = Math.floor(ms / 3600000);
  ms = ms % 3600000;
  const minutes = Math.floor(ms / 60000);
  ms = ms % 60000;
  const seconds = Math.floor(ms / 1000);
  const milliseconds = ms % 1000;

  return (
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0") + "." +
    String(milliseconds).padStart(3, "0")
  );
};

export default function SrtToVttClient() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  
  // Pro Features State
  const [timeShiftMs, setTimeShiftMs] = useState(0);
  const [removeHtml, setRemoveHtml] = useState(false);
  
  const fileInputRef = useRef(null);

  // --- Core Conversion Logic ---
  useEffect(() => {
    if (!input.trim()) {
      setOutput("");
      return;
    }

    try {
      // 1. Standardize line endings
      let processed = input.replace(/\r\n/g, "\n");

      // 2. Convert timestamps (SRT commas to VTT periods)
      processed = processed.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, "$1.$2");

      // 3. Apply Time Shifting (if requested)
      if (timeShiftMs !== 0) {
        // Regex looks for VTT format: 00:00:01.000
        processed = processed.replace(/(\d{2}:\d{2}:\d{2}\.\d{3})/g, (match) => {
          const totalMs = timeToMs(match);
          return msToTime(totalMs + Number(timeShiftMs));
        });
      }

      // 4. Remove HTML tags (if requested)
      if (removeHtml) {
        processed = processed.replace(/<[^>]+>/g, "");
      }

      // 5. Ensure WEBVTT header
      if (!processed.trim().startsWith("WEBVTT")) {
        processed = "WEBVTT\n\n" + processed.replace(/^\s+/, "");
      }

      setOutput(processed);
    } catch (err) {
      console.error("Conversion error:", err);
      setOutput("Error during conversion. Please check your SRT format.");
    }
  }, [input, timeShiftMs, removeHtml]);

  // --- Handlers ---
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInput(text);
    } catch (err) {
      alert("Failed to read from clipboard.");
    }
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setTimeShiftMs(0);
    setRemoveHtml(false);
  };

  const handleLoadSample = () => {
    const sampleSrt = `1\n00:00:02,500 --> 00:00:05,250\n<i>Welcome to the Pro Converter!</i>\n\n2\n00:00:06,000 --> 00:00:09,800\nYou can shift the time below\nto fix audio sync issues.`;
    setInput(sampleSrt);
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      alert("Failed to copy.");
    }
  };

  const handleDownload = () => {
    if (!output) return;
    const blob = new Blob([output], { type: "text/vtt;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "converted-subtitle.vtt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => setInput(event.target.result);
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="glow-border bg-base-100 p-4 sm:p-6 lg:p-8 rounded-[2rem] shadow-2xl border border-base-200/60">
      
      {/* Global Toolbar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6 bg-base-200/50 p-4 rounded-2xl border border-base-300/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 text-primary rounded-xl">
            <Subtitles size={24} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground leading-tight">SRT to VTT Pro</h2>
            <p className="text-xs text-foreground/60 font-medium">With Time Sync Engine</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 w-full md:w-auto">
          <button onClick={handleLoadSample} className="btn btn-sm btn-ghost hover:bg-base-200 text-foreground">
            <Wand2 size={14} /> Sample
          </button>
          <div className="w-px h-5 bg-base-300 mx-1 hidden sm:block"></div>
          <button onClick={handlePaste} className="btn btn-sm btn-outline border-base-300 text-foreground hover:bg-base-200">
            <ClipboardPaste size={14} /> Paste
          </button>
          <button onClick={() => fileInputRef.current?.click()} className="btn btn-sm btn-outline border-base-300 text-foreground hover:bg-base-200">
            <UploadCloud size={14} /> Upload
          </button>
          <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept=".srt,text/plain" className="hidden" />
          <button onClick={handleClear} className="btn btn-sm btn-outline text-error border-error/30 hover:bg-error hover:border-error hover:text-white">
            <Trash2 size={14} /> Clear
          </button>
        </div>
      </div>

      {/* Dual Pane Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[550px]">
        
        {/* LEFT PANE: SRT Input */}
        <div className="flex flex-col h-full bg-[#0F172A] rounded-2xl shadow-inner border border-gray-800 overflow-hidden relative">
          <div className="bg-[#1E293B] border-b border-gray-700 p-3 px-5 flex justify-between items-center z-10 shrink-0">
            <div className="flex items-center gap-2">
              <FileText className="text-gray-400 w-4 h-4" />
              <h3 className="font-semibold text-gray-200 text-sm tracking-wide">Input (SRT)</h3>
            </div>
            {input.trim() && (
              <span className="text-[10px] text-gray-500 font-mono">
                {input.split('\n').length} lines
              </span>
            )}
          </div>
          
          <div className="flex-1 relative flex">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste your raw SRT subtitles here..."
              className="flex-1 w-full h-full p-5 font-mono text-[13px] leading-relaxed resize-none outline-none text-gray-300 bg-transparent overflow-auto focus:ring-inset focus:ring-1 focus:ring-primary/20 whitespace-pre"
              spellCheck="false"
            />
          </div>
        </div>

        {/* RIGHT PANE: VTT Output & Tools */}
        <div className="flex flex-col h-full bg-[#0F172A] rounded-2xl shadow-inner border border-gray-800 overflow-hidden relative">
          
          {/* Internal Header & Basic Controls */}
          <div className="bg-[#1E293B] border-b border-gray-700 p-2 sm:px-4 flex justify-between items-center z-10 shrink-0">
            <h3 className="font-semibold text-emerald-400 text-sm tracking-wide ml-2 hidden sm:block">Output (WEBVTT)</h3>
            
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
              <button 
                onClick={handleCopy}
                disabled={!output}
                className={`btn btn-sm rounded-lg border-none h-8 min-h-0 ${isCopied ? "bg-emerald-500 text-white" : "bg-gray-800 text-gray-300 hover:bg-gray-700 disabled:opacity-30"}`}
              >
                {isCopied ? <CheckCircle2 size={14} /> : <Copy size={14} />} 
                {isCopied ? "Copied" : "Copy"}
              </button>
              
              <button 
                onClick={handleDownload}
                disabled={!output}
                className="btn btn-sm rounded-lg border-none bg-accent text-white hover:bg-accent/80 h-8 min-h-0 disabled:opacity-30 disabled:bg-transparent"
              >
                <Download size={14} /> Download
              </button>
            </div>
          </div>

          {/* Pro Tools Sub-header */}
          <div className="bg-[#1E293B] border-b border-gray-700 p-2 px-4 flex flex-wrap items-center justify-between gap-3 z-10 shrink-0">
            {/* Time Shifter */}
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-gray-400" />
              <span className="text-xs text-gray-300 font-medium">Shift Time:</span>
              <div className="join">
                <button 
                  onClick={() => setTimeShiftMs(prev => prev - 500)}
                  className="join-item btn btn-xs bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700"
                >-500ms</button>
                <input 
                  type="number" 
                  value={timeShiftMs}
                  onChange={(e) => setTimeShiftMs(Number(e.target.value))}
                  className="join-item input input-xs w-20 text-center bg-gray-900 border-gray-600 text-gray-200"
                />
                <button 
                  onClick={() => setTimeShiftMs(prev => prev + 500)}
                  className="join-item btn btn-xs bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700"
                >+500ms</button>
              </div>
            </div>

            {/* Clean HTML Toggle */}
            <label className="flex items-center gap-2 cursor-pointer group">
              <Eraser size={14} className={removeHtml ? "text-primary" : "text-gray-400 group-hover:text-gray-300"} />
              <span className={`text-xs font-medium select-none ${removeHtml ? "text-primary" : "text-gray-400 group-hover:text-gray-300"}`}>Strip HTML</span>
              <input 
                type="checkbox" 
                className="toggle toggle-xs toggle-primary" 
                checked={removeHtml}
                onChange={(e) => setRemoveHtml(e.target.checked)}
              />
            </label>
          </div>

          {/* Output ReadOnly Area */}
          <div className="flex-1 relative flex">
            <textarea
              value={output}
              readOnly
              placeholder="Your converted WEBVTT file will appear here..."
              className="flex-1 w-full h-full p-5 font-mono text-[13px] leading-relaxed resize-none outline-none text-emerald-400/90 bg-transparent overflow-auto whitespace-pre"
              spellCheck="false"
            />
          </div>

        </div>
      </div>
    </div>
  );
}