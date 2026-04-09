"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  ClipboardPaste, 
  UploadCloud, 
  Trash2, 
  AlignLeft, 
  Minimize2, 
  Copy, 
  Download, 
  CheckCircle2, 
  AlertCircle,
  FileJson,
  Wand2,
  Activity,
  Code2,
  ArrowDownAZ
} from "lucide-react";

// --- Custom Syntax Highlighter (Fast Regex) ---
const highlightJSON = (jsonString) => {
  if (!jsonString) return "";
  let html = jsonString.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  html = html.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, (match) => {
    let cls = "text-[#F59E0B]"; // Numbers (Amber)
    if (/^"/.test(match)) {
      if (/:$/.test(match)) {
        cls = "text-[#38BDF8] font-medium"; // Keys (Sky Blue)
      } else {
        cls = "text-[#A3E635]"; // Strings (Lime)
      }
    } else if (/true|false/.test(match)) {
      cls = "text-[#F43F5E] font-medium"; // Booleans (Rose)
    } else if (/null/.test(match)) {
      cls = "text-[#94A3B8] italic"; // Null (Slate)
    }
    return `<span class="${cls}">${match}</span>`;
  });
  return html;
};

// --- Recursive Key Sorter ---
const sortObjectKeys = (obj) => {
  if (typeof obj !== 'object' || obj === null) return obj;
  if (Array.isArray(obj)) return obj.map(sortObjectKeys);
  return Object.keys(obj).sort().reduce((acc, key) => {
    acc[key] = sortObjectKeys(obj[key]);
    return acc;
  }, {});
};

export default function JsonFormatterClient() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [highlightedOutput, setHighlightedOutput] = useState("");
  const [error, setError] = useState(null);
  const [isValid, setIsValid] = useState(false);
  
  // Settings & Insights
  const [indent, setIndent] = useState(2); // 2, 4, or 'tab'
  const [isMinified, setIsMinified] = useState(false);
  const [sortKeys, setSortKeys] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [stats, setStats] = useState({ kb: "0.00", lines: 0 });

  // Refs for Synced Scrolling
  const fileInputRef = useRef(null);
  const inputRef = useRef(null);
  const inputGutterRef = useRef(null);
  const outputRef = useRef(null);
  const outputGutterRef = useRef(null);

  // Calculate Lines for Gutters
  const inputLinesCount = input ? input.split('\n').length : 1;
  const outputLinesCount = output ? output.split('\n').length : 1;

  // --- Processing Logic ---
  useEffect(() => {
    processJson(input, indent, isMinified, sortKeys);
  }, [input, indent, isMinified, sortKeys]);

  const processJson = (rawInput, spaceSize, minified, doSort) => {
    if (!rawInput.trim()) {
      setOutput("");
      setHighlightedOutput("");
      setError(null);
      setIsValid(false);
      setStats({ kb: "0.00", lines: 0 });
      return;
    }

    try {
      let parsed = JSON.parse(rawInput);
      
      if (doSort) {
        parsed = sortObjectKeys(parsed);
      }

      let formatted = "";
      if (minified) {
        formatted = JSON.stringify(parsed);
      } else {
        const space = spaceSize === "tab" ? "\t" : Number(spaceSize);
        formatted = JSON.stringify(parsed, null, space);
      }
      
      setOutput(formatted);
      setHighlightedOutput(highlightJSON(formatted));
      setError(null);
      setIsValid(true);
      
      const bytes = new Blob([formatted]).size;
      setStats({
        kb: (bytes / 1024).toFixed(2),
        lines: formatted.split('\n').length
      });

    } catch (err) {
      setError(err.message);
      setIsValid(false);
    }
  };

  // --- Scroll Synchronization ---
  const handleInputScroll = (e) => {
    if (inputGutterRef.current) inputGutterRef.current.scrollTop = e.target.scrollTop;
  };
  
  const handleOutputScroll = (e) => {
    if (outputGutterRef.current) outputGutterRef.current.scrollTop = e.target.scrollTop;
  };

  // --- Actions ---
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInput(text);
    } catch (err) {
      alert("Failed to read from clipboard. Please allow clipboard permissions.");
    }
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setHighlightedOutput("");
    setError(null);
    setIsValid(false);
    setIsMinified(false);
    setSortKeys(false);
  };

  const handleLoadSample = () => {
    const sampleData = {
      project: "Pro JSON Editor",
      version: "3.1.4",
      features: ["Syntax Highlighting", "Minify", "Validate", "Sort Keys"],
      isPremium: true,
      downloads: null,
      metadata: {
        latency: "0ms",
        rating: 5.0
      }
    };
    setInput(JSON.stringify(sampleData, null, 2));
    setIsMinified(false);
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      alert("Failed to copy to clipboard.");
    }
  };

  const handleDownload = () => {
    if (!output) return;
    const blob = new Blob([output], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "formatted.json";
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
    reader.onerror = () => alert("Error reading file");
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="glow-border bg-base-100 p-4 sm:p-6 lg:p-8 rounded-[2rem] shadow-2xl border border-base-200/60">
      
      {/* Global Toolbar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6 bg-base-200/50 p-4 rounded-2xl border border-base-300/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 text-primary rounded-xl">
            <FileJson size={24} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground leading-tight">JSON Editor IDE</h2>
            <p className="text-xs text-foreground/60 font-medium">100% Secure Client-Side Validation</p>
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
          <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept=".json,application/json" className="hidden" />
          <button onClick={handleClear} className="btn btn-sm btn-outline text-error border-error/30 hover:bg-error hover:border-error hover:text-white">
            <Trash2 size={14} /> Clear
          </button>
        </div>
      </div>

      {/* Dual Pane Layout - FIXED HEIGHT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[700px]">
        
        {/* LEFT PANE: Raw Input */}
        <div className="flex flex-col h-full bg-[#0F172A] rounded-2xl shadow-inner border border-gray-800 overflow-hidden relative group">
          
          {/* Internal Header */}
          <div className="bg-[#1E293B] border-b border-gray-700 p-3 px-5 flex justify-between items-center z-10 shrink-0">
            <div className="flex items-center gap-2">
              <Code2 className="text-gray-400 w-4 h-4" />
              <h3 className="font-semibold text-gray-200 text-sm tracking-wide">input.json</h3>
            </div>
            {isValid ? (
              <span className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full font-bold border border-emerald-500/20">
                <CheckCircle2 size={12} /> Valid
              </span>
            ) : input.trim() ? (
              <span className="flex items-center gap-1.5 bg-rose-500/10 text-rose-400 text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full font-bold border border-rose-500/20 animate-pulse">
                <AlertCircle size={12} /> Error
              </span>
            ) : null}
          </div>
          
          {/* Editor Area with Gutter */}
          <div className="flex-1 flex overflow-hidden min-h-0">
            {/* Gutter */}
            <div 
              ref={inputGutterRef} 
              className="w-10 sm:w-12 bg-[#1E293B] border-r border-gray-700 text-gray-500 font-mono text-[11px] sm:text-xs md:text-sm text-right pr-2 py-4 overflow-hidden select-none shrink-0"
            >
              {Array.from({ length: inputLinesCount }).map((_, i) => (
                <div key={i} className="leading-6">{i + 1}</div>
              ))}
            </div>
            
            {/* Textarea */}
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onScroll={handleInputScroll}
              wrap="off"
              placeholder='Paste your raw JSON here...&#10;{&#10;  "key": "value"&#10;}'
              className="flex-1 w-full p-4 font-mono text-[11px] sm:text-xs md:text-sm leading-6 resize-none outline-none text-gray-300 bg-transparent overflow-auto focus:ring-inset focus:ring-1 focus:ring-primary/20 whitespace-pre"
              spellCheck="false"
            />
          </div>
        </div>

        {/* RIGHT PANE: Output & Validation */}
        <div className="flex flex-col h-full bg-[#0F172A] rounded-2xl shadow-inner border border-gray-800 overflow-hidden relative">
          
          {/* Internal Header & Controls */}
          <div className="bg-[#1E293B] border-b border-gray-700 p-2 sm:px-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 z-10 shrink-0">
            <h3 className="font-semibold text-gray-200 text-sm tracking-wide ml-2">output.json</h3>
            
            <div className="flex flex-wrap items-center gap-2">
              <select 
                value={indent} 
                onChange={(e) => {
                  setIndent(e.target.value === "tab" ? "tab" : Number(e.target.value));
                  setIsMinified(false);
                }}
                className="select select-sm border-gray-600 bg-gray-800 text-gray-300 text-xs font-medium focus:border-primary focus:ring-0 rounded-lg h-8 min-h-0"
                disabled={isMinified}
              >
                <option value={2}>2 Spaces</option>
                <option value={4}>4 Spaces</option>
                <option value="tab">1 Tab</option>
              </select>

              <button 
                onClick={() => setSortKeys(!sortKeys)}
                className={`btn btn-sm border-none h-8 min-h-0 rounded-lg ${sortKeys ? "bg-secondary text-white" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}
                title="Sort Keys Alphabetically"
              >
                <ArrowDownAZ size={14} /> Sort
              </button>

              <div className="w-px h-5 bg-gray-600 mx-1 hidden sm:block"></div>

              <button 
                onClick={() => setIsMinified(false)}
                className={`btn btn-sm border-none h-8 min-h-0 rounded-lg ${!isMinified && isValid ? "bg-primary text-white hover:bg-primary-focus" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}
                title="Format & Beautify"
              >
                <AlignLeft size={14} /> Format
              </button>
              
              <button 
                onClick={() => setIsMinified(true)}
                className={`btn btn-sm border-none h-8 min-h-0 rounded-lg ${isMinified && isValid ? "bg-primary text-white hover:bg-primary-focus" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}
                title="Minify & Compress"
              >
                <Minimize2 size={14} /> Minify
              </button>
            </div>
          </div>

          {/* Validation Error Banner */}
          {error && input.trim() && (
            <div className="bg-rose-500/10 border-y border-rose-500/30 text-rose-400 p-4 flex items-start gap-3 backdrop-blur-md z-20 absolute top-14 left-0 right-0 shadow-lg">
              <AlertCircle size={20} className="shrink-0 mt-0.5 text-rose-500" />
              <div className="font-mono text-sm break-all leading-relaxed">
                <strong className="font-bold text-rose-300 font-sans block mb-1">Syntax Error Detected</strong>
                {error}
              </div>
            </div>
          )}

          {/* Editor Area with Gutter & Syntax Highlighting */}
          <div className={`flex-1 flex overflow-hidden min-h-0 transition-opacity ${error ? 'opacity-40' : 'opacity-100'}`}>
             {/* Gutter */}
             <div 
              ref={outputGutterRef} 
              className="w-10 sm:w-12 bg-[#1E293B] border-r border-gray-700 text-gray-500 font-mono text-[11px] sm:text-xs md:text-sm text-right pr-2 py-4 overflow-hidden select-none shrink-0"
            >
              {Array.from({ length: outputLinesCount }).map((_, i) => (
                <div key={i} className="leading-6">{i + 1}</div>
              ))}
            </div>

            {/* Formatted Code Block */}
            <pre
              ref={outputRef}
              onScroll={handleOutputScroll}
              className="flex-1 w-full p-4 m-0 font-mono text-[11px] sm:text-xs md:text-sm leading-6 outline-none bg-transparent overflow-auto whitespace-pre text-gray-300"
              dangerouslySetInnerHTML={{ __html: highlightedOutput || output }}
            />
          </div>

          {/* Developer Stats Footer */}
          <div className="bg-[#1E293B] border-t border-gray-700 p-2 px-4 flex justify-between items-center text-xs font-mono text-gray-400 z-10 shrink-0">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1" title="File Size"><Activity size={12} /> {stats.kb} KB</span>
              <span title="Total Lines">Ln: {stats.lines}</span>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={handleCopy}
                disabled={!isValid || !output}
                className={`btn btn-xs rounded border-none ${isCopied ? "bg-emerald-500 text-white" : "bg-gray-700 text-gray-300 hover:bg-gray-600 disabled:opacity-30 disabled:bg-transparent"}`}
              >
                {isCopied ? <CheckCircle2 size={12} /> : <Copy size={12} />} 
                {isCopied ? "Copied" : "Copy"}
              </button>
              <button 
                onClick={handleDownload}
                disabled={!isValid || !output}
                className="btn btn-xs rounded border-none bg-accent text-white hover:bg-accent/80 disabled:opacity-30 disabled:bg-transparent"
              >
                <Download size={12} /> DL
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}