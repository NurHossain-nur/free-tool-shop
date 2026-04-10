"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  FileJson, 
  FileText, 
  UploadCloud, 
  Download, 
  Copy, 
  CheckCircle2, 
  Trash2, 
  Wand2, 
  Settings2,
  AlertCircle,
  TableProperties,
  Code2,
  Activity,
  Columns,
  ListOrdered
} from "lucide-react";
import Papa from "papaparse";

// --- Custom Syntax Highlighter ---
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

export default function JsonToCsvClient() {
  // --- State ---
  const [inputJson, setInputJson] = useState("");
  const [highlightedJson, setHighlightedJson] = useState("");
  const [outputCsv, setOutputCsv] = useState("");
  const [parsedTableData, setParsedTableData] = useState([]); // For table preview
  
  const [error, setError] = useState(null);
  const [fileName, setFileName] = useState("converted-data");
  const [stats, setStats] = useState({ rows: 0, cols: 0, kb: "0.00" });

  // UI States
  const [isDragging, setIsDragging] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [outputView, setOutputView] = useState("raw"); // 'raw' or 'table'
  
  const fileInputRef = useRef(null);
  const inputRef = useRef(null);
  const inputGutterRef = useRef(null);
  const outputRef = useRef(null);
  const outputGutterRef = useRef(null);

  // Advanced Settings
  const [settings, setSettings] = useState({
    delimiter: ",",
    flatten: true,
    header: true,
  });

  // --- Scroll Synchronization ---
  const handleInputScroll = (e) => {
    if (inputGutterRef.current) inputGutterRef.current.scrollTop = e.target.scrollTop;
  };
  const handleOutputScroll = (e) => {
    if (outputGutterRef.current) outputGutterRef.current.scrollTop = e.target.scrollTop;
  };

  // --- Logic: Recursive Flattening ---
  const flattenObject = (ob, prefix = '', result = {}) => {
    for (const i in ob) {
      if (Object.prototype.hasOwnProperty.call(ob, i)) {
        if (typeof ob[i] === 'object' && ob[i] !== null && !Array.isArray(ob[i])) {
          flattenObject(ob[i], prefix + i + '.', result);
        } else if (Array.isArray(ob[i])) {
          result[prefix + i] = typeof ob[i][0] === 'object' ? JSON.stringify(ob[i]) : ob[i].join(', ');
        } else {
          result[prefix + i] = ob[i];
        }
      }
    }
    return result;
  };

  // --- Logic: Auto-Convert ---
  useEffect(() => {
    if (!inputJson.trim()) {
      setOutputCsv("");
      setHighlightedJson("");
      setParsedTableData([]);
      setStats({ rows: 0, cols: 0, kb: "0.00" });
      setError(null);
      return;
    }

    try {
      // Syntax Highlighting (disable for massive files to prevent lag)
      if (inputJson.length < 50000) {
        setHighlightedJson(highlightJSON(inputJson));
      } else {
        setHighlightedJson("");
      }

      const parsed = JSON.parse(inputJson);
      setError(null);

      // 1. Smart Array Detection
      let targetData = parsed;
      if (!Array.isArray(parsed)) {
        if (typeof parsed === 'object' && parsed !== null) {
          const possibleArrayKey = Object.keys(parsed).find(key => Array.isArray(parsed[key]));
          if (possibleArrayKey) {
            targetData = parsed[possibleArrayKey];
          } else {
            targetData = [parsed];
          }
        } else {
          targetData = [parsed]; 
        }
      }

      if (targetData.length === 0) {
        setOutputCsv("");
        setParsedTableData([]);
        return;
      }

      // 2. Flattening & Formatting
      let processedData = targetData;
      if (settings.flatten) {
        processedData = targetData.map(item => flattenObject(item));
      } else {
        processedData = targetData.map(item => {
          const newItem = {};
          for (let key in item) {
            if (typeof item[key] === 'object' && item[key] !== null) {
              newItem[key] = JSON.stringify(item[key]);
            } else {
              newItem[key] = item[key];
            }
          }
          return newItem;
        });
      }

      // 3. Generate CSV String
      const csv = Papa.unparse(processedData, {
        delimiter: settings.delimiter === "\\t" ? "\t" : settings.delimiter,
        header: settings.header,
      });

      setOutputCsv(csv);

      // 4. Generate Table Preview Data (Limit to 50 rows for performance)
      const previewData = processedData.slice(0, 50);
      const headers = Object.keys(Object.assign({}, ...previewData));
      setParsedTableData({ headers, rows: previewData });

      // 5. Update Analytics
      const bytes = new Blob([csv]).size;
      setStats({
        rows: processedData.length,
        cols: headers.length,
        kb: (bytes / 1024).toFixed(2)
      });

    } catch (err) {
      setError("JSON Syntax Error: " + err.message);
      setOutputCsv("");
      setParsedTableData([]);
      // If JSON is invalid, fallback to raw text to allow editing
      setHighlightedJson(""); 
    }
  }, [inputJson, settings]);

  // --- Handlers ---
  const handleLoadSample = () => {
    const sampleData = {
      status: 200,
      metadata: { total: 2, generated: "2026-04-09" },
      data: [
        {
          id: "USR-001",
          user: {
            firstName: "Alex",
            lastName: "Chen",
            location: { city: "San Francisco", code: "CA" }
          },
          role: "Admin",
          active: true,
          metrics: [100, 200, 300]
        },
        {
          id: "USR-002",
          user: {
            firstName: "Sarah",
            lastName: "Miller",
            location: { city: "New York", code: "NY" }
          },
          role: "Editor",
          active: false,
          metrics: [450, 500]
        }
      ]
    };
    setInputJson(JSON.stringify(sampleData, null, 2));
    setFileName("sample-users");
  };

  const handleClear = () => {
    setInputJson(""); setOutputCsv(""); setError(null); setFileName("converted-data");
  };

  const handleCopy = async () => {
    if (!outputCsv) return;
    try {
      await navigator.clipboard.writeText(outputCsv);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      alert("Failed to copy.");
    }
  };

  const handleDownload = () => {
    if (!outputCsv) return;
    const blob = new Blob([outputCsv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileName}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const processFile = (file) => {
    if (!file) return;
    if (!file.name.endsWith(".json") && file.type !== "application/json") {
      alert("Please upload a valid .json file."); return;
    }
    setFileName(file.name.replace(/\.[^/.]+$/, ""));
    const reader = new FileReader();
    reader.onload = (e) => setInputJson(e.target.result);
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDrop = (e) => { e.preventDefault(); setIsDragging(false); processFile(e.dataTransfer.files?.[0]); };

  const inputLinesCount = inputJson ? inputJson.split('\n').length : 1;
  const outputLinesCount = outputCsv ? outputCsv.split('\n').length : 1;

  return (
    <div className="glow-border bg-base-100 p-4 sm:p-6 lg:p-8 rounded-[2rem] shadow-2xl border border-base-200/60">
      
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 text-primary rounded-xl">
            <FileJson size={24} />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-foreground leading-tight tracking-tight">JSON to CSV Engine</h2>
            <p className="text-sm text-foreground/60 font-medium">Smart array detection & flattening</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <button onClick={handleLoadSample} className="btn btn-sm btn-ghost hover:bg-base-200 text-foreground">
            <Wand2 size={16} className="mr-1" /> Sample API
          </button>
          <div className="w-px h-5 bg-base-300 mx-1 hidden sm:block"></div>
          <button onClick={handleClear} className="btn btn-sm btn-outline text-error border-error/30 hover:bg-error hover:border-error hover:text-white">
            <Trash2 size={16} className="mr-1" /> Clear All
          </button>
        </div>
      </div>

      {/* Advanced Settings Dashboard */}
      <div className="bg-base-200/50 p-4 sm:p-5 rounded-2xl border border-base-300/50 mb-6 shadow-inner">
        <div className="flex items-center gap-2 mb-4 text-foreground font-bold text-sm">
          <Settings2 size={16} className="text-primary" /> Conversion Rules
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-foreground/60 uppercase tracking-wider">Delimiter</label>
            <select 
              value={settings.delimiter} 
              onChange={(e) => setSettings({ ...settings, delimiter: e.target.value })}
              className="select select-sm border-base-300 bg-white text-foreground font-bold focus:border-primary focus:ring-0 rounded-lg shadow-sm"
            >
              <option value=",">Comma (,)</option>
              <option value="\t">Tab (\t)</option>
              <option value=";">Semicolon (;)</option>
              <option value="|">Pipe (|)</option>
            </select>
          </div>

          <div className="flex flex-col justify-center">
            <label className="flex items-center gap-2 cursor-pointer group mt-4">
              <input 
                type="checkbox" checked={settings.flatten} onChange={(e) => setSettings({ ...settings, flatten: e.target.checked })}
                className="toggle toggle-primary toggle-sm" 
              />
              <span className="text-xs font-bold text-foreground/70 uppercase tracking-wider group-hover:text-primary transition-colors">Flatten Objects</span>
            </label>
          </div>

          <div className="flex flex-col justify-center">
            <label className="flex items-center gap-2 cursor-pointer group mt-4">
              <input 
                type="checkbox" checked={settings.header} onChange={(e) => setSettings({ ...settings, header: e.target.checked })}
                className="toggle toggle-primary toggle-sm" 
              />
              <span className="text-xs font-bold text-foreground/70 uppercase tracking-wider group-hover:text-primary transition-colors">Include Headers</span>
            </label>
          </div>

        </div>
      </div>

      {/* Dual Pane Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[600px]">
        
        {/* LEFT PANE: JSON Input */}
        <div 
          className={`flex flex-col h-full bg-[#0F172A] rounded-2xl shadow-inner border overflow-hidden relative group transition-all duration-200 ${isDragging ? "border-primary bg-[#1e293b]" : "border-gray-800"}`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
          onDrop={handleDrop}
        >
          {isDragging && (
            <div className="absolute inset-0 z-50 bg-primary/20 backdrop-blur-sm flex flex-col items-center justify-center border-2 border-primary border-dashed rounded-2xl">
              <UploadCloud size={48} className="text-primary mb-2 animate-bounce" />
              <p className="text-white font-bold text-lg">Drop JSON File Here</p>
            </div>
          )}

          <div className="bg-[#1E293B] border-b border-gray-700 p-2 px-4 flex justify-between items-center z-10 shrink-0">
            <div className="flex items-center gap-2 text-gray-300">
              <Code2 size={16} />
              <h3 className="font-bold text-sm tracking-wide">Input.json</h3>
            </div>
            <button 
              onClick={() => fileInputRef.current?.click()} 
              className="btn btn-xs rounded bg-gray-700 text-gray-200 border-none hover:bg-gray-600"
            >
              <UploadCloud size={12} className="mr-1" /> Browse
            </button>
            <input type="file" ref={fileInputRef} onChange={(e) => processFile(e.target.files?.[0])} accept=".json,application/json" className="hidden" />
          </div>
          
          <div className="flex-1 flex overflow-hidden">
            {/* Gutter */}
            <div ref={inputGutterRef} className="w-10 sm:w-12 bg-[#1E293B] border-r border-gray-700 text-gray-500 font-mono text-[11px] text-right pr-2 py-4 overflow-hidden select-none shrink-0">
              {Array.from({ length: inputLinesCount }).map((_, i) => <div key={i} className="leading-6">{i + 1}</div>)}
            </div>
            
            {/* Editor */}
            {highlightedJson && !error ? (
              <pre
                ref={inputRef}
                onScroll={handleInputScroll}
                className="flex-1 w-full p-4 m-0 font-mono text-[11px] leading-6 outline-none bg-transparent overflow-auto whitespace-pre text-gray-300"
                dangerouslySetInnerHTML={{ __html: highlightedJson }}
              />
            ) : (
              <textarea
                ref={inputRef}
                value={inputJson}
                onChange={(e) => setInputJson(e.target.value)}
                onScroll={handleInputScroll}
                wrap="off"
                placeholder="Paste your JSON array or object here...&#10;Or drag and drop a .json file."
                className="flex-1 w-full p-4 font-mono text-[11px] leading-6 resize-none outline-none text-gray-300 bg-transparent overflow-auto whitespace-pre focus:ring-inset focus:ring-1 focus:ring-primary/30"
                spellCheck="false"
              />
            )}
          </div>
        </div>

        {/* RIGHT PANE: CSV Output */}
        <div className="flex flex-col h-full bg-[#0F172A] rounded-2xl shadow-inner border border-gray-800 overflow-hidden relative">
          
          <div className="bg-[#1E293B] border-b border-gray-700 p-2 px-3 sm:px-4 flex justify-between items-center z-10 shrink-0">
            {/* Output Tabs */}
            <div className="flex bg-gray-900 rounded-lg p-1 border border-gray-800">
              <button 
                onClick={() => setOutputView("raw")}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-md transition-all ${outputView === "raw" ? "bg-gray-700 text-white shadow-sm" : "text-gray-400 hover:text-gray-200"}`}
              >
                <FileText size={12} /> Raw CSV
              </button>
              <button 
                onClick={() => setOutputView("table")}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-md transition-all ${outputView === "table" ? "bg-gray-700 text-white shadow-sm" : "text-gray-400 hover:text-gray-200"}`}
              >
                <TableProperties size={12} /> Table View
              </button>
            </div>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={handleCopy} disabled={!outputCsv || error}
                className={`btn btn-xs rounded border-none ${isCopied ? "bg-emerald-500 text-white hover:bg-emerald-600" : "bg-gray-700 text-gray-200 hover:bg-gray-600 disabled:opacity-30"}`}
              >
                {isCopied ? <CheckCircle2 size={12} className="mr-1" /> : <Copy size={12} className="mr-1" />} 
                {isCopied ? "Copied!" : "Copy"}
              </button>
              <button 
                onClick={handleDownload} disabled={!outputCsv || error}
                className="btn btn-xs rounded border-none bg-accent text-white hover:bg-accent/80 disabled:opacity-30"
              >
                <Download size={12} className="mr-1" /> DL
              </button>
            </div>
          </div>

          {error && inputJson.trim() && (
            <div className="absolute top-12 left-0 right-0 bg-rose-500/10 border-b border-rose-500/20 p-3 flex items-start gap-3 backdrop-blur-md z-20 shadow-xl">
              <AlertCircle size={16} className="shrink-0 mt-0.5 text-rose-500" />
              <div>
                <strong className="font-bold text-rose-400 block text-xs mb-0.5 uppercase tracking-wider">Syntax Error</strong>
                <p className="font-mono text-[11px] text-rose-300/80 break-all">{error}</p>
              </div>
            </div>
          )}

          {/* Content Area */}
          <div className="flex-1 flex overflow-hidden bg-[#0F172A]">
            {outputView === "raw" ? (
              <>
                <div ref={outputGutterRef} className="w-10 sm:w-12 bg-[#1E293B] border-r border-gray-700 text-gray-500 font-mono text-[11px] text-right pr-2 py-4 overflow-hidden select-none shrink-0">
                  {Array.from({ length: outputLinesCount }).map((_, i) => <div key={i} className="leading-6">{i + 1}</div>)}
                </div>
                <textarea
                  ref={outputRef}
                  value={outputCsv}
                  onScroll={handleOutputScroll}
                  readOnly
                  placeholder="Your converted CSV data will appear here..."
                  className={`flex-1 w-full p-4 font-mono text-[11px] leading-6 resize-none outline-none bg-transparent whitespace-pre overflow-auto ${error ? 'text-emerald-400/30' : 'text-emerald-400'}`}
                  spellCheck="false"
                />
              </>
            ) : (
              <div className="flex-1 overflow-auto p-4 bg-white">
                {parsedTableData?.rows?.length > 0 ? (
                  <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          {parsedTableData.headers.map((header, idx) => (
                            <th key={idx} className="p-2 font-bold text-gray-700 border-r border-gray-200 last:border-r-0 whitespace-nowrap">{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="font-mono text-gray-600">
                        {parsedTableData.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors">
                            {parsedTableData.headers.map((header, cIdx) => (
                              <td key={cIdx} className="p-2 border-r border-gray-100 last:border-r-0 whitespace-nowrap max-w-[200px] truncate" title={String(row[header])}>
                                {String(row[header] ?? '')}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {stats.rows > 50 && (
                      <div className="bg-gray-50 p-2 text-center text-[10px] text-gray-500 font-bold uppercase tracking-wider border-t border-gray-200">
                        Showing first 50 rows of {stats.rows}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-gray-400">
                    <TableProperties size={32} className="mb-2 opacity-50" />
                    <p className="text-sm font-medium">No valid data to display</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Analytics Footer */}
          <div className="bg-[#1E293B] border-t border-gray-700 p-2 px-4 flex justify-between items-center text-[11px] font-mono text-gray-400 z-10 shrink-0 uppercase font-bold tracking-wider">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5" title="Rows"><ListOrdered size={12} className="text-primary"/> {stats.rows} Rows</span>
              <span className="flex items-center gap-1.5" title="Columns"><Columns size={12} className="text-secondary"/> {stats.cols} Cols</span>
            </div>
            <span className="flex items-center gap-1.5" title="File Size"><Activity size={12} className="text-emerald-500"/> {stats.kb} KB</span>
          </div>

        </div>

      </div>
    </div>
  );
}