"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  Type, 
  FileDigit, 
  ArrowRightLeft, 
  Copy, 
  CheckCircle2, 
  Trash2, 
  ClipboardPaste,
  UploadCloud,
  Download,
  FileBox,
  AlertCircle,
  Link,
  Code,
  Paintbrush,
  HardDrive,
  Image as ImageIcon
} from "lucide-react";

// --- UTF-8 & URL-Safe Base64 Conversion ---
const safeEncodeBase64 = (str, urlSafe = false) => {
  try {
    const bytes = new TextEncoder().encode(str);
    let binString = "";
    for (let i = 0; i < bytes.byteLength; i++) {
      binString += String.fromCharCode(bytes[i]);
    }
    let b64 = btoa(binString);
    if (urlSafe) {
      return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }
    return b64;
  } catch (e) {
    return "Error encoding text.";
  }
};

const safeDecodeBase64 = (b64) => {
  try {
    let cleanB64 = b64.replace(/\s+/g, "");
    if (!cleanB64) return "";
    // Revert URL-safe characters back to standard Base64 before decoding
    cleanB64 = cleanB64.replace(/-/g, '+').replace(/_/g, '/');
    // Re-pad if necessary
    while (cleanB64.length % 4) cleanB64 += '=';
    
    const binString = atob(cleanB64);
    const bytes = new Uint8Array(binString.length);
    for (let i = 0; i < binString.length; i++) {
      bytes[i] = binString.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  } catch (e) {
    return "Invalid Base64 string.";
  }
};

const formatBytes = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export default function Base64Client() {
  // --- Global State ---
  const [activeTab, setActiveTab] = useState("text"); // 'text' | 'file'
  const [isCopied, setIsCopied] = useState(false);

  // --- Text Mode State ---
  const [textMode, setTextMode] = useState("encode"); // 'encode' | 'decode'
  const [textInput, setTextInput] = useState("");
  const [textOutput, setTextOutput] = useState("");
  const [isUrlSafe, setIsUrlSafe] = useState(false);

  // --- File Mode State ---
  const [fileMode, setFileMode] = useState("encode"); // 'encode' | 'decode'
  const [isDragging, setIsDragging] = useState(false);
  const [fileMeta, setFileMeta] = useState(null);
  const [fileInputDataUri, setFileInputDataUri] = useState("");
  
  // Snippet Mode: 'raw' | 'html' | 'css'
  const [snippetMode, setSnippetMode] = useState("raw");
  const [includeScheme, setIncludeScheme] = useState(true);
  
  const [fileDecodeInput, setFileDecodeInput] = useState("");

  const fileInputRef = useRef(null);

  // --- Text Mode Logic ---
  useEffect(() => {
    if (!textInput) {
      setTextOutput("");
      return;
    }
    if (textMode === "encode") {
      setTextOutput(safeEncodeBase64(textInput, isUrlSafe));
    } else {
      setTextOutput(safeDecodeBase64(textInput));
    }
  }, [textInput, textMode, isUrlSafe]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setTextInput(text);
    } catch (err) {
      alert("Clipboard access denied. Please paste manually.");
    }
  };

  // --- File Mode Logic (Encode) ---
  const handleFileUpload = (file) => {
    if (!file) return;
    setFileMeta({ name: file.name, size: file.size, type: file.type });
    const reader = new FileReader();
    reader.onload = (e) => {
      setFileInputDataUri(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const onDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const onDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
  const onDrop = (e) => {
    e.preventDefault(); setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) handleFileUpload(e.dataTransfer.files[0]);
  };

  const getFileEncodeOutput = () => {
    if (!fileInputDataUri) return "";
    let baseString = includeScheme ? fileInputDataUri : (fileInputDataUri.split(",")[1] || fileInputDataUri);
    
    if (snippetMode === "html") {
      return `<img src="${fileInputDataUri}" alt="${fileMeta?.name || 'Base64 Image'}" />`;
    }
    if (snippetMode === "css") {
      return `background-image: url("${fileInputDataUri}");`;
    }
    return baseString;
  };

  // --- File Mode Logic (Decode Derived State - FIX FOR INFINITE LOOP) ---
  let fileDecodeData = null;
  let isFileDecodeError = false;

  if (fileDecodeInput.trim()) {
    const cleanInput = fileDecodeInput.replace(/\s+/g, "");
    if (cleanInput.startsWith("data:")) {
      fileDecodeData = cleanInput;
    } else {
      try {
        // Quick test to ensure valid base64 formatting before prepending scheme
        atob(cleanInput.substring(0, 64)); 
        fileDecodeData = `data:application/octet-stream;base64,${cleanInput}`;
      } catch {
        isFileDecodeError = true;
      }
    }
  }

  const handleFileDownload = () => {
    if (!fileDecodeData) return;
    const link = document.createElement("a");
    link.href = fileDecodeData;
    let extension = "bin";
    const mimeMatch = fileDecodeData.match(/data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+).*,.*/);
    if (mimeMatch && mimeMatch.length > 1) {
      const mime = mimeMatch[1];
      if (mime.includes("png")) extension = "png";
      else if (mime.includes("jpeg") || mime.includes("jpg")) extension = "jpg";
      else if (mime.includes("gif")) extension = "gif";
      else if (mime.includes("webp")) extension = "webp";
      else if (mime.includes("pdf")) extension = "pdf";
      else if (mime.includes("json")) extension = "json";
    }
    link.download = `decoded-file.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- Shared Utilities ---
  const handleCopy = async (text) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy");
    }
  };

  const clearAll = () => {
    setTextInput("");
    setTextOutput("");
    setFileInputDataUri("");
    setFileMeta(null);
    setFileDecodeInput("");
  };

  return (
    <div className="max-w-7xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-10 rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* Checkered pattern for transparent image previews */}
      <style dangerouslySetInnerHTML={{__html: `
        .checkered-bg {
          background-image: 
            linear-gradient(45deg, rgba(128,128,128,0.1) 25%, transparent 25%), 
            linear-gradient(-45deg, rgba(128,128,128,0.1) 25%, transparent 25%), 
            linear-gradient(45deg, transparent 75%, rgba(128,128,128,0.1) 75%), 
            linear-gradient(-45deg, transparent 75%, rgba(128,128,128,0.1) 75%);
          background-size: 20px 20px;
          background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
        }
      `}} />

      {/* Header & Tabs */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-10 border-b border-base-200 pb-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-2xl shadow-sm shrink-0">
            <ArrowRightLeft size={32} />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight leading-tight">Base64 Converter Pro</h2>
            <p className="text-sm text-foreground/60 font-medium mt-1">UTF-8 safe engine with Data URI support</p>
          </div>
        </div>

        {/* Tab Segmented Control */}
        <div className="flex items-center bg-base-300/50 p-1.5 rounded-[1rem] w-full lg:w-auto shadow-inner border border-base-300">
          <button 
            onClick={() => { setActiveTab("text"); clearAll(); }}
            className={`flex-1 lg:flex-none flex items-center justify-center gap-2 px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${activeTab === "text" ? "bg-base-100 text-primary shadow-sm border border-base-200" : "text-foreground/60 hover:text-foreground"}`}
          >
            <Type size={18} /> Text Mode
          </button>
          <button 
            onClick={() => { setActiveTab("file"); clearAll(); }}
            className={`flex-1 lg:flex-none flex items-center justify-center gap-2 px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${activeTab === "file" ? "bg-base-100 text-secondary shadow-sm border border-base-200" : "text-foreground/60 hover:text-foreground"}`}
          >
            <FileDigit size={18} /> File Mode
          </button>
        </div>
      </div>

      {/* =========================================================================
          TAB 1: TEXT MODE 
          ========================================================================= */}
      {activeTab === "text" && (
        <div className="animate-in fade-in duration-500">
          
          {/* Sub-Header Controls */}
          <div className="bg-base-200/50 p-4 rounded-3xl border border-base-300 shadow-sm mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center bg-base-100 rounded-xl p-1 shadow-inner border border-base-200 w-full md:w-auto">
              <button 
                onClick={() => setTextMode("encode")}
                className={`flex-1 md:flex-none px-8 py-2.5 rounded-lg text-sm font-bold transition-all ${textMode === "encode" ? "bg-primary text-white shadow-md" : "text-foreground/60 hover:text-foreground"}`}
              >
                Encode
              </button>
              <button 
                onClick={() => setTextMode("decode")}
                className={`flex-1 md:flex-none px-8 py-2.5 rounded-lg text-sm font-bold transition-all ${textMode === "decode" ? "bg-primary text-white shadow-md" : "text-foreground/60 hover:text-foreground"}`}
              >
                Decode
              </button>
            </div>
            
            <div className="flex items-center gap-4 w-full md:w-auto">
              {/* URL Safe Toggle (Pro Feature) */}
              {textMode === "encode" && (
                <label className="flex items-center gap-2 cursor-pointer bg-base-100 px-4 py-2.5 rounded-xl border border-base-200 hover:border-primary/50 transition-colors">
                  <input 
                    type="checkbox" checked={isUrlSafe} onChange={(e) => setIsUrlSafe(e.target.checked)}
                    className="checkbox checkbox-sm checkbox-primary rounded"
                  />
                  <span className="text-xs font-bold text-foreground/70 uppercase tracking-wider flex items-center gap-1"><Link size={14}/> URL Safe</span>
                </label>
              )}

              <div className="flex items-center gap-2 w-full md:w-auto">
                <button onClick={handlePaste} className="btn btn-sm h-10 bg-base-100 text-foreground hover:border-primary hover:text-primary border-base-200 transition-colors flex-1 md:flex-none rounded-xl">
                  <ClipboardPaste size={16} className="mr-1"/> Paste
                </button>
                <button onClick={clearAll} className="btn btn-sm h-10 bg-error/10 text-error hover:bg-error hover:text-white border-error/20 transition-colors flex-1 md:flex-none rounded-xl">
                  <Trash2 size={16} className="mr-1"/> Clear
                </button>
              </div>
            </div>
          </div>

          {/* Dual Pane Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            
            {/* Left: Input Pane */}
            <div className="flex flex-col bg-base-200/30 rounded-[2rem] border border-base-300 overflow-hidden shadow-sm group">
              <div className="flex items-center justify-between p-5 border-b border-base-300 bg-base-100/50">
                <div className="flex items-center gap-2 text-foreground font-bold text-sm">
                  {textMode === "encode" ? <Type size={18} className="text-primary"/> : <FileDigit size={18} className="text-primary"/>}
                  {textMode === "encode" ? "Plain Text Input" : "Base64 Input"}
                </div>
              </div>
              <textarea
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                spellCheck="false"
                placeholder={textMode === "encode" ? "Type or paste your text here (Supports emojis & UTF-8)..." : "Paste your Base64 string here to decode..."}
                className="flex-1 w-full p-6 min-h-[400px] font-mono text-sm leading-loose resize-y outline-none bg-transparent text-foreground focus:bg-base-100 focus:ring-inset focus:ring-2 focus:ring-primary/20 transition-all duration-300"
              />
            </div>

            {/* Right: Output Pane */}
            <div className="flex flex-col h-full bg-[#0F172A] rounded-[2rem] border border-gray-800 overflow-hidden shadow-inner relative">
              <div className="flex items-center justify-between p-4 border-b border-gray-800 bg-[#1E293B]">
                <div className="flex items-center gap-2 text-white font-bold text-sm pl-2">
                  <ArrowRightLeft size={18} className="text-emerald-400" />
                  {textMode === "encode" ? "Base64 Output" : "Plain Text Output"}
                </div>
                <button 
                  onClick={() => handleCopy(textOutput)} disabled={!textOutput || textOutput.startsWith("Invalid") || textOutput.startsWith("Error")}
                  className={`btn btn-sm h-10 px-6 rounded-xl border-none font-bold ${isCopied ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" : "bg-gray-700 text-white hover:bg-gray-600 disabled:opacity-50"}`}
                >
                  {isCopied ? <CheckCircle2 size={16} className="mr-1" /> : <Copy size={16} className="mr-1" />}
                  {isCopied ? "Copied!" : "Copy Result"}
                </button>
              </div>
              <textarea
                readOnly
                value={textOutput}
                spellCheck="false"
                placeholder={textMode === "encode" ? "Encoded Base64 will appear here..." : "Decoded text will appear here..."}
                className={`flex-1 w-full p-6 min-h-[400px] font-mono text-sm leading-loose resize-y outline-none bg-transparent ${textOutput.startsWith("Invalid") || textOutput.startsWith("Error") ? "text-error" : "text-emerald-400"} placeholder:text-gray-600`}
              />
            </div>

          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: FILE MODE 
          ========================================================================= */}
      {activeTab === "file" && (
        <div className="animate-in fade-in duration-500">
          
          {/* Sub-Header Controls */}
          <div className="bg-base-200/50 p-4 rounded-3xl border border-base-300 shadow-sm mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center bg-base-100 rounded-xl p-1 shadow-inner border border-base-200 w-full md:w-auto">
              <button 
                onClick={() => { setFileMode("encode"); clearAll(); }}
                className={`flex-1 md:flex-none px-8 py-2.5 rounded-lg text-sm font-bold transition-all ${fileMode === "encode" ? "bg-secondary text-white shadow-md" : "text-foreground/60 hover:text-foreground"}`}
              >
                File to Base64
              </button>
              <button 
                onClick={() => { setFileMode("decode"); clearAll(); }}
                className={`flex-1 md:flex-none px-8 py-2.5 rounded-lg text-sm font-bold transition-all ${fileMode === "decode" ? "bg-secondary text-white shadow-md" : "text-foreground/60 hover:text-foreground"}`}
              >
                Base64 to File
              </button>
            </div>
          </div>

          {/* Sub-View: Encode File to Base64 */}
          {fileMode === "encode" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 animate-in slide-in-from-left-4 duration-300">
              
              {/* Left: Drag & Drop Zone */}
              <div className="flex flex-col h-full min-h-[400px]">
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="text-sm font-bold text-foreground flex items-center gap-2">
                    <HardDrive size={18} className="text-secondary"/> Source File
                  </span>
                  {fileInputDataUri && (
                    <button onClick={clearAll} className="text-xs font-bold text-error/80 hover:text-error transition-colors flex items-center gap-1">
                      <Trash2 size={14}/> Clear File
                    </button>
                  )}
                </div>
                <div 
                  onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop} onClick={() => fileInputRef.current?.click()}
                  className={`flex-1 flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-[2rem] transition-all duration-300 text-center cursor-pointer bg-base-200/30 ${isDragging ? "border-secondary bg-secondary/5 scale-[1.02]" : "border-base-300 hover:border-secondary/50 hover:bg-base-200"}`}
                >
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-colors shadow-sm ${fileInputDataUri ? "bg-success/20 text-success" : "bg-base-100 text-secondary"}`}>
                    {fileInputDataUri ? <CheckCircle2 size={40} /> : <UploadCloud size={40} />}
                  </div>
                  <h3 className="text-xl font-extrabold text-foreground mb-2">{fileInputDataUri ? "File Encoded Successfully" : "Drag & Drop File Here"}</h3>
                  <p className="text-sm text-foreground/60 max-w-sm mx-auto mb-8 leading-relaxed">
                    {fileInputDataUri ? "Ready to copy as a Data URI or code snippet." : "Supports images, PDFs, and documents. Automatically generates Data URI schemes."}
                  </p>
                  <button className={`btn ${fileInputDataUri ? "btn-outline border-base-300" : "bg-secondary text-white hover:bg-secondary/90 border-none shadow-xl shadow-secondary/20"} px-8 rounded-xl font-bold`}>
                    {fileInputDataUri ? "Replace File" : "Browse Files"}
                  </button>
                  <input type="file" ref={fileInputRef} onChange={(e) => { if (e.target.files?.length) handleFileUpload(e.target.files[0]); }} className="hidden" />
                </div>

                {/* Live Size Analytics (Pro Feature) */}
                {fileMeta && fileInputDataUri && (
                  <div className="mt-4 bg-secondary/10 border border-secondary/20 p-4 rounded-2xl flex items-center justify-between animate-in fade-in slide-in-from-top-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-secondary/70 block mb-0.5">Original File Size</span>
                      <span className="text-sm font-black text-secondary">{formatBytes(fileMeta.size)}</span>
                    </div>
                    <div className="text-secondary/30"><ArrowRightLeft size={20}/></div>
                    <div className="text-right">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-error/70 block mb-0.5">Base64 Bloat (+33%)</span>
                      <span className="text-sm font-black text-error">{formatBytes(fileInputDataUri.length)}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Right: Data URI Output */}
              <div className="flex flex-col h-full bg-[#0F172A] rounded-[2rem] border border-gray-800 overflow-hidden shadow-inner">
                <div className="flex flex-col border-b border-gray-800 bg-[#1E293B]">
                  
                  {/* Top Bar: Settings */}
                  <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <FileDigit size={16} className="text-emerald-400" /> Base64 Output
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer group bg-gray-800/50 px-3 py-1.5 rounded-lg border border-gray-700 hover:border-emerald-500/50 transition-colors">
                      <input 
                        type="checkbox" checked={includeScheme} onChange={(e) => setIncludeScheme(e.target.checked)}
                        className="checkbox checkbox-xs checkbox-accent rounded border-gray-500"
                        disabled={snippetMode !== "raw"} // Only relevant for Raw mode
                      />
                      <span className="text-xs font-bold text-gray-300 group-hover:text-white transition-colors">Include Data URI</span>
                    </label>
                  </div>

                  {/* Bottom Bar: Snippet Modes */}
                  <div className="flex flex-col sm:flex-row items-center justify-between p-3 gap-4">
                    <div className="flex items-center gap-1 bg-gray-900 p-1 rounded-xl shadow-inner border border-gray-800 w-full sm:w-auto">
                      <button onClick={() => setSnippetMode("raw")} className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all ${snippetMode === "raw" ? "bg-gray-700 text-white shadow" : "text-gray-400 hover:text-gray-200"}`}>
                        Raw String
                      </button>
                      <button onClick={() => setSnippetMode("html")} className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all ${snippetMode === "html" ? "bg-[#E34F26]/20 text-[#E34F26] border border-[#E34F26]/30 shadow" : "text-gray-400 hover:text-gray-200"}`}>
                        <Code size={14}/> HTML `&lt;img&gt;`
                      </button>
                      <button onClick={() => setSnippetMode("css")} className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all ${snippetMode === "css" ? "bg-[#38BDF8]/20 text-[#38BDF8] border border-[#38BDF8]/30 shadow" : "text-gray-400 hover:text-gray-200"}`}>
                        <Paintbrush size={14}/> CSS Background
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => handleCopy(getFileEncodeOutput())} disabled={!fileInputDataUri}
                      className={`btn btn-sm h-10 px-6 w-full sm:w-auto rounded-xl border-none font-bold ${isCopied ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" : "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white disabled:opacity-50"}`}
                    >
                      {isCopied ? <CheckCircle2 size={16} className="mr-1" /> : <Copy size={16} className="mr-1" />}
                      {isCopied ? "Copied!" : "Copy Code"}
                    </button>
                  </div>
                </div>

                <textarea
                  readOnly
                  value={getFileEncodeOutput()}
                  spellCheck="false"
                  placeholder="The Base64 string or code snippet will appear here..."
                  className={`flex-1 w-full p-6 min-h-[300px] font-mono text-sm leading-loose resize-y outline-none bg-transparent placeholder:text-gray-600 ${snippetMode === 'html' ? 'text-[#E34F26]' : snippetMode === 'css' ? 'text-[#38BDF8]' : 'text-emerald-400'}`}
                />
              </div>

            </div>
          )}

          {/* Sub-View: Decode Base64 to File */}
          {fileMode === "decode" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 animate-in slide-in-from-right-4 duration-300">
              
              {/* Left: Input Textarea */}
              <div className="flex flex-col h-full bg-base-200/30 rounded-[2rem] border border-base-300 overflow-hidden shadow-sm group min-h-[400px]">
                <div className="flex items-center justify-between p-5 border-b border-base-300 bg-base-100/50">
                  <div className="flex items-center gap-2 text-foreground font-bold text-sm">
                    <FileDigit size={18} className="text-secondary"/> Paste Base64 or Data URI
                  </div>
                  <button onClick={clearAll} className="text-foreground/40 hover:text-error transition-colors flex items-center gap-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2">
                    <Trash2 size={14} /> Clear
                  </button>
                </div>
                <textarea
                  value={fileDecodeInput}
                  onChange={(e) => setFileDecodeInput(e.target.value)}
                  spellCheck="false"
                  placeholder="data:image/png;base64,iVBORw0KGg..."
                  className={`flex-1 w-full p-6 font-mono text-sm leading-loose resize-y outline-none bg-transparent text-foreground focus:bg-base-100 focus:ring-inset focus:ring-2 transition-all duration-300 ${isFileDecodeError ? "focus:ring-error/50" : "focus:ring-secondary/20"}`}
                />
              </div>

              {/* Right: File Preview & Download */}
              <div className="flex flex-col h-full min-h-[400px]">
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="text-sm font-bold text-foreground">File Preview & Download</span>
                </div>
                
                <div className={`flex-1 flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-[2rem] transition-all duration-300 text-center bg-base-200/30 ${isFileDecodeError ? "border-error" : "border-base-300"}`}>
                  
                  {isFileDecodeError ? (
                    <div className="text-error animate-in zoom-in-95">
                      <AlertCircle size={56} className="mx-auto mb-4 opacity-50" />
                      <h3 className="text-xl font-extrabold mb-2">Invalid Base64 Data</h3>
                      <p className="text-sm opacity-80 max-w-xs mx-auto">The string provided is not valid Base64 encoding. Please check your clipboard.</p>
                    </div>
                  ) : !fileDecodeInput.trim() ? (
                    <div className="text-foreground/40">
                      <FileBox size={56} className="mx-auto mb-4 opacity-20" />
                      <h3 className="text-lg font-bold mb-1">Awaiting Data</h3>
                      <p className="text-sm font-medium opacity-70">Paste a Base64 string to preview the file.</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center w-full animate-in zoom-in-95">
                      {/* Try to preview if image */}
                      {fileDecodeData?.startsWith("data:image/") ? (
                        <div className="w-full max-w-md h-64 rounded-2xl overflow-hidden shadow-lg mb-8 border border-base-300 bg-base-100 flex items-center justify-center checkered-bg relative group">
                          <img src={fileDecodeData} alt="Decoded preview" className="max-w-full max-h-64 object-contain drop-shadow-md z-10" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20">
                             <ImageIcon className="text-white w-12 h-12 opacity-50" />
                          </div>
                        </div>
                      ) : (
                        <div className="w-32 h-32 bg-base-100 rounded-[2rem] shadow-md border border-base-300 flex flex-col items-center justify-center mb-8 text-secondary">
                          <FileBox size={48} className="mb-2"/>
                          <span className="text-xs font-bold uppercase tracking-wider opacity-50">Binary</span>
                        </div>
                      )}
                      
                      <h3 className="text-xl font-extrabold text-foreground mb-4">File Ready to Save</h3>
                      <button 
                        onClick={handleFileDownload}
                        className="btn bg-secondary hover:bg-secondary/90 text-white rounded-xl shadow-xl shadow-secondary/20 border-none px-10 h-14 text-lg font-bold"
                      >
                        <Download size={20} className="mr-2" /> Download Decoded File
                      </button>
                    </div>
                  )}

                </div>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
}