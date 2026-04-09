"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  ClipboardPaste, 
  UploadCloud, 
  Trash2, 
  Copy, 
  Download, 
  CheckCircle2, 
  AlertCircle,
  FileText,
  Wand2,
  Code2,
  Settings2,
  FileJson,
  Activity,
  ListOrdered
} from "lucide-react";
import Papa from "papaparse";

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

export default function CsvToJsonClient() {
  const [inputCsv, setInputCsv] = useState("");
  const [outputJson, setOutputJson] = useState("");
  const [highlightedOutput, setHighlightedOutput] = useState("");
  const [errors, setErrors] = useState([]);
  
  // UI & Stats States
  const [isCopied, setIsCopied] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [stats, setStats] = useState({ rows: 0, lines: 0, kb: "0.00" });
  
  const fileInputRef = useRef(null);
  
  // Refs for Synced Scrolling
  const inputRef = useRef(null);
  const inputGutterRef = useRef(null);
  const outputRef = useRef(null);
  const outputGutterRef = useRef(null);

  // Advanced Settings
  const [hasHeader, setHasHeader] = useState(true);
  const [delimiter, setDelimiter] = useState(""); // "" means auto-detect
  const [parseDynamic, setParseDynamic] = useState(true);
  const [skipEmpty, setSkipEmpty] = useState(true);
  const [minify, setMinify] = useState(false);

  // Calculate Lines for Input Gutter
  const inputLinesCount = inputCsv ? inputCsv.split('\n').length : 1;
  const outputLinesCount = outputJson ? outputJson.split('\n').length : 1;

  // --- Core Parsing Logic ---
  useEffect(() => {
    if (!inputCsv.trim()) {
      setOutputJson("");
      setHighlightedOutput("");
      setErrors([]);
      setStats({ rows: 0, lines: 0, kb: "0.00" });
      return;
    }

    try {
      Papa.parse(inputCsv, {
        header: hasHeader,
        delimiter: delimiter,
        dynamicTyping: parseDynamic,
        skipEmptyLines: skipEmpty,
        complete: (results) => {
          const formatted = JSON.stringify(results.data, null, minify ? 0 : 2);
          setOutputJson(formatted);
          
          // Smart Highlighting: Prevent browser freeze on massive files (>3000 rows)
          if (results.data.length < 3000 && !minify) {
            setHighlightedOutput(highlightJSON(formatted));
          } else {
            setHighlightedOutput(""); // Fallback to raw text for performance
          }

          // Real-time Analytics
          const bytes = new Blob([formatted]).size;
          setStats({
            rows: results.data.length,
            lines: formatted.split('\n').length,
            kb: (bytes / 1024).toFixed(2)
          });
          
          if (results.errors && results.errors.length > 0) {
            setErrors(results.errors.slice(0, 3)); 
          } else {
            setErrors([]);
          }
        },
        error: (err) => {
          setErrors([{ message: err.message }]);
        }
      });
    } catch (err) {
      setErrors([{ message: "Critical parsing error occurred." }]);
    }
  }, [inputCsv, hasHeader, delimiter, parseDynamic, skipEmpty, minify]);

  // --- Scroll Synchronization ---
  const handleInputScroll = (e) => {
    if (inputGutterRef.current) inputGutterRef.current.scrollTop = e.target.scrollTop;
  };
  const handleOutputScroll = (e) => {
    if (outputGutterRef.current) outputGutterRef.current.scrollTop = e.target.scrollTop;
  };

  // --- Event Handlers ---
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInputCsv(text);
    } catch (err) {
      alert("Failed to read from clipboard.");
    }
  };

  const handleClear = () => {
    setInputCsv("");
    setOutputJson("");
    setHighlightedOutput("");
    setErrors([]);
  };

  const handleLoadSample = () => {
    const sampleCsv = `id,first_name,last_name,email,is_active,score\n1,John,Doe,john@example.com,true,95.5\n2,Jane,Smith,jane@example.com,false,88.0\n3,Bob,Johnson,bob@example.com,true,72.1`;
    setInputCsv(sampleCsv);
  };

  const handleCopy = async () => {
    if (!outputJson) return;
    try {
      await navigator.clipboard.writeText(outputJson);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      alert("Failed to copy.");
    }
  };

  const handleDownload = () => {
    if (!outputJson) return;
    const blob = new Blob([outputJson], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "converted-data.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // --- File Upload & Drag/Drop Logic ---
  const processFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => setInputCsv(event.target.result);
    reader.onerror = () => alert("Error reading file");
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleFileUpload = (e) => processFile(e.target.files?.[0]);
  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
  const handleDrop = (e) => { e.preventDefault(); setIsDragging(false); processFile(e.dataTransfer.files?.[0]); };

  return (
    <div className="glow-border bg-base-100 p-4 sm:p-6 lg:p-8 rounded-[2rem] shadow-2xl border border-base-200/60">
      
      {/* Top Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 text-primary rounded-xl">
            <FileText size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground leading-tight">CSV to JSON Pro</h2>
            <p className="text-sm text-foreground/60 font-medium">100% Private Client-Side Processing</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <button onClick={handleLoadSample} className="btn btn-sm btn-ghost hover:bg-base-200 text-foreground">
            <Wand2 size={16} className="mr-1" /> Sample Data
          </button>
          <div className="w-px h-5 bg-base-300 mx-1 hidden sm:block"></div>
          <button onClick={handleClear} className="btn btn-sm btn-outline text-error border-error/30 hover:bg-error hover:border-error hover:text-white">
            <Trash2 size={16} className="mr-1" /> Clear All
          </button>
        </div>
      </div>

      {/* Advanced Settings Dashboard */}
      <div className="bg-base-200/50 p-4 rounded-2xl border border-base-300/50 backdrop-blur-sm mb-6">
        <div className="flex items-center gap-2 mb-3 text-foreground font-semibold text-sm">
          <Settings2 size={16} className="text-primary" /> Advanced Settings
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-bold text-foreground/60 uppercase tracking-wider">Delimiter</label>
            <select 
              value={delimiter} 
              onChange={(e) => setDelimiter(e.target.value)}
              className="select select-sm border-base-300 bg-base-100 text-foreground text-xs focus:border-primary focus:ring-0 rounded-lg"
            >
              <option value="">Auto-Detect</option>
              <option value=",">Comma (,)</option>
              <option value="&#9;">Tab (\t)</option>
              <option value=";">Semicolon (;)</option>
              <option value="|">Pipe (|)</option>
            </select>
          </div>
          <div className="flex flex-col gap-2 justify-center">
            <label className="text-[11px] font-bold text-foreground/60 uppercase tracking-wider cursor-pointer flex items-center gap-2">
              <input type="checkbox" className="toggle toggle-primary toggle-sm" checked={hasHeader} onChange={(e) => setHasHeader(e.target.checked)} />
              Has Header Row
            </label>
          </div>
          <div className="flex flex-col gap-2 justify-center">
            <label className="text-[11px] font-bold text-foreground/60 uppercase tracking-wider cursor-pointer flex items-center gap-2" title='Convert "123" to 123 and "true" to true'>
              <input type="checkbox" className="toggle toggle-primary toggle-sm" checked={parseDynamic} onChange={(e) => setParseDynamic(e.target.checked)} />
              Parse Numbers
            </label>
          </div>
          <div className="flex flex-col gap-2 justify-center">
            <label className="text-[11px] font-bold text-foreground/60 uppercase tracking-wider cursor-pointer flex items-center gap-2">
              <input type="checkbox" className="toggle toggle-primary toggle-sm" checked={skipEmpty} onChange={(e) => setSkipEmpty(e.target.checked)} />
              Skip Empty Lines
            </label>
          </div>
          <div className="flex flex-col gap-2 justify-center">
            <label className="text-[11px] font-bold text-foreground/60 uppercase tracking-wider cursor-pointer flex items-center gap-2">
              <input type="checkbox" className="toggle toggle-primary toggle-sm" checked={minify} onChange={(e) => setMinify(e.target.checked)} />
              Minify JSON
            </label>
          </div>
        </div>
      </div>

      {/* Dual Pane Layout - FIXED HEIGHT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[500px]">
        
        {/* LEFT PANE: CSV Input */}
        <div 
          className={`flex flex-col h-full bg-[#0F172A] rounded-2xl shadow-inner border overflow-hidden relative group transition-all duration-200 ${isDragging ? "border-primary bg-[#1e293b]" : "border-gray-800"}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {isDragging && (
            <div className="absolute inset-0 z-50 bg-primary/20 backdrop-blur-sm flex flex-col items-center justify-center rounded-2xl border-2 border-primary border-dashed">
              <UploadCloud size={48} className="text-primary mb-2 animate-bounce" />
              <p className="text-white font-bold text-lg">Drop CSV File Here</p>
            </div>
          )}

          <div className="bg-[#1E293B] border-b border-gray-700 p-2 px-4 flex justify-between items-center z-10 shrink-0">
            <div className="flex items-center gap-2">
              <Code2 className="text-gray-400 w-4 h-4" />
              <h3 className="font-semibold text-gray-200 text-sm tracking-wide">input.csv</h3>
            </div>
            <div className="flex gap-2">
              <button onClick={handlePaste} className="btn btn-xs rounded bg-gray-700 text-gray-200 border-none hover:bg-gray-600">
                <ClipboardPaste size={12} className="mr-1" /> Paste
              </button>
              <button onClick={() => fileInputRef.current?.click()} className="btn btn-xs rounded bg-gray-700 text-gray-200 border-none hover:bg-gray-600">
                <UploadCloud size={12} className="mr-1" /> Browse
              </button>
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept=".csv,text/csv" className="hidden" />
            </div>
          </div>
          
          <div className="flex-1 flex overflow-hidden">
            {/* Gutter */}
            <div 
              ref={inputGutterRef} 
              className="w-10 sm:w-12 bg-[#1E293B] border-r border-gray-700 text-gray-500 font-mono text-[11px] sm:text-xs md:text-sm text-right pr-2 py-4 overflow-hidden select-none shrink-0"
            >
              {Array.from({ length: inputLinesCount }).map((_, i) => (
                <div key={i} className="leading-6">{i + 1}</div>
              ))}
            </div>
            
            <textarea
              ref={inputRef}
              value={inputCsv}
              onChange={(e) => setInputCsv(e.target.value)}
              onScroll={handleInputScroll}
              wrap="off"
              placeholder="Paste your raw CSV data here, or drag & drop a file..."
              className="flex-1 w-full p-4 font-mono text-[11px] sm:text-xs md:text-sm leading-6 resize-none outline-none text-gray-300 bg-transparent overflow-auto focus:ring-inset focus:ring-1 focus:ring-primary/20 whitespace-pre"
              spellCheck="false"
            />
          </div>
        </div>

        {/* RIGHT PANE: JSON Output */}
        <div className="flex flex-col h-full bg-[#0F172A] rounded-2xl shadow-inner border border-gray-800 overflow-hidden relative">
          
          <div className="bg-[#1E293B] border-b border-gray-700 p-2 sm:px-4 flex justify-between items-center z-10 shrink-0">
            <div className="flex items-center gap-2">
              <FileJson className="text-emerald-400 w-4 h-4" />
              <h3 className="font-semibold text-emerald-400 text-sm tracking-wide">output.json</h3>
            </div>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={handleCopy}
                disabled={!outputJson}
                className={`btn btn-xs rounded border-none ${isCopied ? "bg-emerald-500 text-white" : "bg-gray-700 text-gray-200 hover:bg-gray-600 disabled:opacity-30 disabled:bg-transparent"}`}
              >
                {isCopied ? <CheckCircle2 size={12} className="mr-1" /> : <Copy size={12} className="mr-1" />} 
                {isCopied ? "Copied!" : "Copy"}
              </button>
              <button 
                onClick={handleDownload}
                disabled={!outputJson}
                className="btn btn-xs rounded border-none bg-accent text-white hover:bg-accent/80 disabled:opacity-30 disabled:bg-transparent"
              >
                <Download size={12} className="mr-1" /> DL
              </button>
            </div>
          </div>

          {errors.length > 0 && inputCsv.trim() && (
            <div className="bg-amber-500/10 border-b border-amber-500/30 text-amber-400 p-3 flex items-start gap-3 backdrop-blur-md z-20 shadow-sm absolute top-10 left-0 right-0">
              <AlertCircle size={16} className="shrink-0 mt-0.5 text-amber-500" />
              <div className="font-mono text-[11px] break-all">
                <strong className="font-bold text-amber-300 font-sans block mb-0.5">Parsing Warnings:</strong>
                {errors.map((err, i) => (
                  <div key={i}>• {err.message} {err.row ? `(Row ${err.row})` : ""}</div>
                ))}
              </div>
            </div>
          )}

          {/* Editor Area with Gutter & Syntax Highlighting */}
          <div className="flex-1 flex overflow-hidden">
             <div 
              ref={outputGutterRef} 
              className="w-10 sm:w-12 bg-[#1E293B] border-r border-gray-700 text-gray-500 font-mono text-[11px] sm:text-xs md:text-sm text-right pr-2 py-4 overflow-hidden select-none shrink-0"
            >
              {Array.from({ length: outputLinesCount }).map((_, i) => (
                <div key={i} className="leading-6">{i + 1}</div>
              ))}
            </div>

            {/* Render Syntax Highlighting OR raw textarea depending on state */}
            {highlightedOutput ? (
              <pre
                ref={outputRef}
                onScroll={handleOutputScroll}
                className="flex-1 w-full p-4 m-0 font-mono text-[11px] sm:text-xs md:text-sm leading-6 outline-none bg-transparent overflow-auto whitespace-pre text-gray-300"
                dangerouslySetInnerHTML={{ __html: highlightedOutput }}
              />
            ) : (
              <textarea
                ref={outputRef}
                value={outputJson}
                onScroll={handleOutputScroll}
                readOnly
                wrap="off"
                placeholder="Your converted JSON will appear here..."
                className="flex-1 w-full h-full p-4 font-mono text-[11px] sm:text-xs md:text-sm leading-6 resize-none outline-none text-emerald-400/90 bg-transparent overflow-auto whitespace-pre"
                spellCheck="false"
              />
            )}
          </div>

          {/* Developer Stats Footer */}
          <div className="bg-[#1E293B] border-t border-gray-700 p-2 px-4 flex justify-between items-center text-xs font-mono text-gray-400 z-10 shrink-0">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1" title="Rows Processed"><ListOrdered size={12} /> {stats.rows} Rows</span>
              <span className="flex items-center gap-1" title="File Size"><Activity size={12} /> {stats.kb} KB</span>
            </div>
            <span title="Total JSON Lines">Ln: {stats.lines}</span>
          </div>

        </div>
      </div>
    </div>
  );
}