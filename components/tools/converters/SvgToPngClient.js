"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  UploadCloud, 
  Trash2, 
  Download, 
  Image as ImageIcon, 
  FileCode2, 
  Lock, 
  Unlock,
  Settings2,
  Maximize,
  Wand2,
  AlertCircle,
  FileImage,
  Palette
} from "lucide-react";

// --- Custom Syntax Highlighter for SVG/XML ---
const highlightSVG = (code) => {
  if (!code) return "";
  let html = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  
  // Highlight Tags
  html = html.replace(/(&lt;\/?)([a-zA-Z0-9:-]+)/g, '$1<span class="text-[#F43F5E] font-semibold">$2</span>');
  // Highlight Attributes
  html = html.replace(/([a-zA-Z0-9:-]+)=/g, '<span class="text-[#38BDF8]">$1</span>=');
  // Highlight Strings (Quotes)
  html = html.replace(/("[^"]*")/g, '<span class="text-[#A3E635]">$1</span>');
  
  return html;
};

export default function SvgToPngClient() {
  const [svgContent, setSvgContent] = useState("");
  const [highlightedCode, setHighlightedCode] = useState("");
  const [fileName, setFileName] = useState("converted-image");
  const [error, setError] = useState(null);
  
  // Dimensions & Scaling
  const [originalWidth, setOriginalWidth] = useState(512);
  const [originalHeight, setOriginalHeight] = useState(512);
  const [width, setWidth] = useState(512);
  const [height, setHeight] = useState(512);
  const [aspectRatio, setAspectRatio] = useState(1);
  const [isLocked, setIsLocked] = useState(true);
  
  // Styling & Export Settings
  const [bgColor, setBgColor] = useState("transparent");
  const [exportFormat, setExportFormat] = useState("image/png"); // png, jpeg, webp
  const [activeTab, setActiveTab] = useState("upload"); 
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const fileInputRef = useRef(null);
  const codeEditorRef = useRef(null);
  const codeGutterRef = useRef(null);

  // --- SVG Parsing & Initialization ---
  useEffect(() => {
    if (!svgContent.trim()) {
      resetDimensions();
      setError(null);
      setHighlightedCode("");
      return;
    }

    try {
      // Syntax Highlighting (disable on massive SVGs to prevent lag)
      if (svgContent.length < 50000) {
        setHighlightedCode(highlightSVG(svgContent));
      } else {
        setHighlightedCode("");
      }

      const parser = new DOMParser();
      const doc = parser.parseFromString(svgContent, "image/svg+xml");
      const svgEl = doc.querySelector("svg");
      
      if (!svgEl) throw new Error("No valid <svg> tag found.");
      if (doc.querySelector("parsererror")) throw new Error("Invalid SVG syntax.");

      // Extract dimensions
      let w = parseFloat(svgEl.getAttribute("width"));
      let h = parseFloat(svgEl.getAttribute("height"));
      
      if (!w || !h || isNaN(w) || isNaN(h)) {
        const viewBox = svgEl.getAttribute("viewBox");
        if (viewBox) {
          const parts = viewBox.split(/\s+|,/);
          if (parts.length >= 4) {
            w = parseFloat(parts[2]);
            h = parseFloat(parts[3]);
          }
        }
      }

      if (!w || isNaN(w)) w = 512;
      if (!h || isNaN(h)) h = 512;

      setOriginalWidth(Math.round(w));
      setOriginalHeight(Math.round(h));
      setWidth(Math.round(w));
      setHeight(Math.round(h));
      setAspectRatio(w / h);
      setError(null);

    } catch (err) {
      setError(err.message);
    }
  }, [svgContent]);

  // --- Dimension Handlers ---
  const handleWidthChange = (val) => {
    const newWidth = parseInt(val, 10) || 0;
    setWidth(newWidth);
    if (isLocked && aspectRatio > 0) setHeight(Math.round(newWidth / aspectRatio));
  };

  const handleHeightChange = (val) => {
    const newHeight = parseInt(val, 10) || 0;
    setHeight(newHeight);
    if (isLocked && aspectRatio > 0) setWidth(Math.round(newHeight * aspectRatio));
  };

  const applyMultiplier = (multiplier) => {
    if (!originalWidth || !originalHeight) return;
    setWidth(Math.round(originalWidth * multiplier));
    setHeight(Math.round(originalHeight * multiplier));
  };

  const resetDimensions = () => {
    setOriginalWidth(512); setOriginalHeight(512); setWidth(512); setHeight(512); setAspectRatio(1);
  };

  const handleCodeScroll = (e) => {
    if (codeGutterRef.current) codeGutterRef.current.scrollTop = e.target.scrollTop;
  };

  // --- Input Handlers ---
  const processFile = (file) => {
    if (!file) return;
    if (file.type !== "image/svg+xml" && !file.name.endsWith(".svg")) {
      setError("Please upload a valid .svg file.");
      return;
    }
    const nameWithoutExt = file.name.replace(/\.[^/.]+$/, "");
    setFileName(nameWithoutExt);

    const reader = new FileReader();
    reader.onload = (e) => {
      setSvgContent(e.target.result);
      setActiveTab("preview");
    };
    reader.onerror = () => setError("Failed to read file.");
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
  const handleDrop = (e) => { e.preventDefault(); setIsDragging(false); processFile(e.dataTransfer.files?.[0]); };

  const handleClear = () => {
    setSvgContent(""); setFileName("converted-image"); setError(null); setBgColor("transparent"); setActiveTab("upload");
  };

  const handleLoadSample = () => {
    const sample = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#8B5CF6"/>
    </linearGradient>
    <linearGradient id="grad2" x1="100%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F43F5E"/>
      <stop offset="100%" stop-color="#F97316"/>
    </linearGradient>
  </defs>
  <rect width="400" height="400" rx="80" fill="url(#grad1)"/>
  <circle cx="200" cy="200" r="110" fill="url(#grad2)" opacity="0.9"/>
  <path d="M165 145 L265 200 L165 255 Z" fill="#FFFFFF"/>
</svg>`;
    setSvgContent(sample);
    setFileName("sample-vector");
    setActiveTab("preview");
  };

  // --- Core Export Logic ---
  const handleDownload = () => {
    if (!svgContent || error || width <= 0 || height <= 0) return;
    setIsProcessing(true);

    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(svgContent, "image/svg+xml");
      const svgEl = doc.querySelector("svg");
      
      if (!svgEl.hasAttribute("xmlns")) svgEl.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      
      svgEl.setAttribute("width", "100%");
      svgEl.setAttribute("height", "100%");
      // Force preserve aspect ratio if user unlocked and stretched it
      if (!isLocked) svgEl.setAttribute("preserveAspectRatio", "none");

      const serializer = new XMLSerializer();
      const preparedSvgStr = serializer.serializeToString(doc);
      const encodedData = encodeURIComponent(preparedSvgStr);
      const svgDataUri = `data:image/svg+xml;charset=utf-8,${encodedData}`;

      const img = new Image();
      img.crossOrigin = "anonymous";
      
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");

        // Background Logic: JPEG requires a solid background
        let finalBg = bgColor;
        if (exportFormat === "image/jpeg" && bgColor === "transparent") {
          finalBg = "#FFFFFF"; // Fallback to white for JPEG
        }

        if (finalBg !== "transparent") {
          ctx.fillStyle = finalBg;
          ctx.fillRect(0, 0, width, height);
        }

        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL(exportFormat, 1.0); // 1.0 quality
        const ext = exportFormat.split("/")[1]; // png, jpeg, webp
        
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = `${fileName}.${ext}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setIsProcessing(false);
      };

      img.onerror = () => {
        setError("Failed to render SVG. It may contain external images lacking CORS.");
        setIsProcessing(false);
      };

      img.src = svgDataUri;

    } catch (err) {
      setError("An unexpected error occurred during conversion.");
      setIsProcessing(false);
    }
  };

  const codeLinesCount = svgContent ? svgContent.split('\n').length : 1;

  return (
    <div className="glow-border bg-base-100 p-4 sm:p-6 lg:p-8 rounded-[2rem] shadow-2xl border border-base-200/60">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Inputs & Settings */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Header & Tabs */}
          <div className="flex flex-col gap-4 border-b border-base-200 pb-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-extrabold text-foreground flex items-center gap-2 tracking-tight">
                <div className="p-2 bg-primary/10 text-primary rounded-xl"><ImageIcon size={20} /></div>
                SVG Converter
              </h2>
              <button onClick={handleLoadSample} className="btn btn-sm btn-ghost hover:bg-base-200 text-foreground hidden sm:flex">
                <Wand2 size={14} /> Sample
              </button>
            </div>
            
            <div className="flex bg-base-200 rounded-xl p-1.5 shadow-inner">
              <button 
                onClick={() => setActiveTab("upload")}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold rounded-lg transition-all duration-300 ${activeTab === "upload" || activeTab === "preview" ? "bg-white text-primary shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
              >
                <UploadCloud size={16} /> File
              </button>
              <button 
                onClick={() => setActiveTab("paste")}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold rounded-lg transition-all duration-300 ${activeTab === "paste" ? "bg-white text-primary shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
              >
                <FileCode2 size={16} /> Code
              </button>
            </div>
          </div>

          {/* Input Areas */}
          <div className="h-[220px] flex flex-col relative shrink-0">
            {activeTab === "upload" || activeTab === "preview" ? (
              <div 
                className={`flex-1 flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-2xl transition-all duration-200 text-center cursor-pointer ${isDragging ? "border-primary bg-primary/5 scale-[1.02]" : "border-base-300 hover:border-primary hover:bg-base-200/50"}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <UploadCloud size={40} className={`mb-3 transition-colors ${isDragging ? "text-primary animate-bounce" : "text-gray-400"}`} />
                <p className="font-bold text-foreground mb-1">Upload SVG File</p>
                <p className="text-xs text-foreground/60 max-w-[200px]">Drag & drop or click to browse your local files</p>
                <input type="file" ref={fileInputRef} onChange={(e) => processFile(e.target.files?.[0])} accept=".svg,image/svg+xml" className="hidden" />
              </div>
            ) : (
              <div className="flex-1 flex overflow-hidden bg-[#0F172A] rounded-2xl shadow-inner border border-gray-800 relative group">
                {/* Code Gutter */}
                <div 
                  ref={codeGutterRef} 
                  className="w-10 bg-[#1E293B] border-r border-gray-700 text-gray-500 font-mono text-[11px] text-right pr-2 py-4 overflow-hidden select-none shrink-0"
                >
                  {Array.from({ length: codeLinesCount }).map((_, i) => (
                    <div key={i} className="leading-6">{i + 1}</div>
                  ))}
                </div>
                {/* Editor */}
                {highlightedCode ? (
                  <pre
                    ref={codeEditorRef}
                    onScroll={handleCodeScroll}
                    className="flex-1 w-full p-4 m-0 font-mono text-[11px] leading-6 outline-none bg-transparent overflow-auto whitespace-pre text-gray-300"
                    dangerouslySetInnerHTML={{ __html: highlightedCode }}
                  />
                ) : (
                  <textarea
                    ref={codeEditorRef}
                    value={svgContent}
                    onChange={(e) => setSvgContent(e.target.value)}
                    onScroll={handleCodeScroll}
                    wrap="off"
                    placeholder="Paste your <svg>...</svg> code here"
                    className="flex-1 w-full h-full p-4 font-mono text-[11px] leading-6 resize-none outline-none text-emerald-400/90 bg-transparent overflow-auto whitespace-pre"
                    spellCheck="false"
                  />
                )}
              </div>
            )}
          </div>

          {/* Pro Settings Panel */}
          <div className="bg-base-200/50 rounded-2xl border border-base-300 p-5 space-y-5">
            <div className="flex items-center justify-between text-foreground font-bold">
              <div className="flex items-center gap-2">
                <Settings2 size={16} className="text-primary" /> Export Settings
              </div>
              
              {/* Export Format Selector */}
              <select 
                value={exportFormat}
                onChange={(e) => setExportFormat(e.target.value)}
                className="select select-sm border-base-300 bg-white text-xs font-bold focus:ring-0 focus:border-primary rounded-lg"
              >
                <option value="image/png">.PNG (Transparent)</option>
                <option value="image/jpeg">.JPG (Solid)</option>
                <option value="image/webp">.WEBP (Modern)</option>
              </select>
            </div>

            {/* Dimensions */}
            <div className="bg-white p-3 rounded-xl border border-base-200 shadow-sm">
              <div className="flex justify-between items-end mb-3">
                <label className="text-[11px] font-bold text-foreground/70 uppercase tracking-wider flex items-center gap-1">
                  Dimensions (px)
                </label>
                <button 
                  onClick={() => setIsLocked(!isLocked)} 
                  className={`text-xs flex items-center gap-1 font-bold ${isLocked ? "text-primary bg-primary/10 px-2 py-1 rounded-md" : "text-foreground/50 hover:bg-base-200 px-2 py-1 rounded-md transition-colors"}`}
                  title="Lock Aspect Ratio"
                >
                  {isLocked ? <Lock size={12} /> : <Unlock size={12} />} {isLocked ? "Locked" : "Unlocked"}
                </button>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">W</span>
                  <input 
                    type="number" value={width} onChange={(e) => handleWidthChange(e.target.value)}
                    className="input input-sm w-full pl-8 bg-base-100 border-base-300 focus:border-primary focus:ring-0 text-foreground font-mono font-bold rounded-lg"
                  />
                </div>
                <span className="text-gray-300 font-bold">×</span>
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">H</span>
                  <input 
                    type="number" value={height} onChange={(e) => handleHeightChange(e.target.value)}
                    className="input input-sm w-full pl-8 bg-base-100 border-base-300 focus:border-primary focus:ring-0 text-foreground font-mono font-bold rounded-lg"
                  />
                </div>
              </div>
              
              {/* Quick Scale */}
              <div className="mt-3 pt-3 border-t border-base-200 flex items-center justify-between">
                <span className="text-[11px] font-bold text-foreground/50 uppercase">Scale</span>
                <div className="join">
                  {[1, 2, 4, 8].map(mult => (
                    <button 
                      key={mult} onClick={() => applyMultiplier(mult)}
                      className="join-item btn btn-xs bg-base-100 border-base-300 text-foreground hover:bg-base-200 hover:border-primary"
                    >
                      {mult}x
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Background Color */}
            <div>
              <label className="text-[11px] font-bold text-foreground/70 uppercase tracking-wider mb-2 flex items-center gap-1">
                <Palette size={12}/> Background Canvas
              </label>
              <div className="flex gap-2 items-center">
                <button 
                  onClick={() => setBgColor("transparent")}
                  className={`flex-1 py-2 px-2 rounded-xl text-xs font-bold border transition-colors ${bgColor === "transparent" ? "bg-primary/5 border-primary text-primary" : "bg-white border-base-300 text-foreground/70 hover:bg-base-100"}`}
                >
                  <div className="w-full h-3 bg-[url('https://upload.wikimedia.org/wikipedia/commons/5/5c/Image_checkerboard.png')] bg-repeat rounded-sm mb-1 opacity-50"></div>
                  Clear
                </button>
                <button 
                  onClick={() => setBgColor("#FFFFFF")}
                  className={`flex-1 py-2 px-2 rounded-xl text-xs font-bold border transition-colors ${bgColor === "#FFFFFF" ? "bg-primary/5 border-primary text-primary" : "bg-white border-base-300 text-foreground/70 hover:bg-base-100"}`}
                >
                  <div className="w-full h-3 bg-white border border-gray-200 rounded-sm mb-1"></div>
                  White
                </button>
                <div className="relative flex-1">
                  <input 
                    type="color" 
                    value={bgColor === "transparent" ? "#000000" : bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="absolute opacity-0 w-full h-full cursor-pointer inset-0 z-10"
                  />
                  <div className={`py-2 px-2 rounded-xl text-xs font-bold border transition-colors text-center ${bgColor !== "transparent" && bgColor !== "#FFFFFF" ? "bg-primary/5 border-primary text-primary" : "bg-white border-base-300 text-foreground/70"}`}>
                    <div className="w-full h-3 rounded-sm mb-1 border border-gray-200" style={{ backgroundColor: bgColor === "transparent" ? "#000000" : bgColor }}></div>
                    Custom
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button 
              onClick={handleClear} 
              className="btn btn-outline text-error border-error/30 hover:bg-error hover:border-error hover:text-white flex-1 rounded-xl"
            >
              <Trash2 size={18} /> Clear
            </button>
            <button 
              onClick={handleDownload} 
              disabled={!svgContent || !!error || isProcessing}
              className="btn btn-primary text-white flex-[2] rounded-xl shadow-xl shadow-primary/30 disabled:opacity-50 disabled:shadow-none transition-all hover:-translate-y-0.5"
            >
              {isProcessing ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                <><Download size={18} /> Export {exportFormat.split('/')[1].toUpperCase()}</>
              )}
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Preview */}
        <div className="lg:col-span-7 flex flex-col h-[500px] lg:h-auto min-h-[500px] bg-[#F8FAFC] rounded-[2rem] border border-base-200 shadow-inner overflow-hidden relative">
          
          {/* Header */}
          <div className="bg-white border-b border-base-200 p-4 flex justify-between items-center z-10 shrink-0">
            <div className="flex items-center gap-2">
              <FileImage className="text-gray-400 w-5 h-5" />
              <h3 className="font-bold text-foreground text-sm tracking-wide">Live Preview</h3>
            </div>
            {width > 0 && height > 0 && (
              <div className="flex items-center gap-3">
                {exportFormat === 'image/jpeg' && bgColor === 'transparent' && (
                  <span className="text-[10px] text-amber-500 font-bold bg-amber-50 px-2 py-1 rounded hidden sm:block">
                    JPEG converts transparent to white
                  </span>
                )}
                <div className="bg-base-100 text-xs font-mono font-bold px-3 py-1 rounded-md text-foreground/70 border border-base-200 shadow-sm">
                  {width} × {height}
                </div>
              </div>
            )}
          </div>

          {/* Error Banner */}
          {error && svgContent.trim() && (
            <div className="bg-rose-50 border-b border-rose-200 p-3 flex items-start gap-3 z-10">
              <AlertCircle size={18} className="text-rose-500 shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-rose-700 leading-tight">{error}</p>
            </div>
          )}

          {/* Canvas Area (Checkerboard) */}
          <div 
            className="flex-1 flex items-center justify-center p-6 overflow-hidden relative"
            style={{ 
              backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/5/5c/Image_checkerboard.png')",
              backgroundRepeat: "repeat"
            }}
          >
            {!svgContent ? (
              <div className="text-center bg-white/90 backdrop-blur-sm p-8 rounded-3xl border border-gray-200 shadow-xl max-w-xs">
                <ImageIcon size={40} className="mx-auto text-primary mb-3 opacity-80" />
                <p className="text-foreground font-bold text-lg mb-1">Preview Render</p>
                <p className="text-gray-500 font-medium text-sm">Upload an SVG or click &quot;Sample&quot; to see it live.</p>
              </div>
            ) : !error ? (
              <div 
                className="shadow-2xl transition-all duration-300 rounded-sm"
                style={{ 
                  backgroundColor: bgColor === "transparent" ? "transparent" : bgColor,
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden"
                }}
              >
                {/* Wrapper div to simulate aspect ratio stretching in the preview if the user unlocks and stretches the image.
                  It forces the inner SVG to stretch to the wrapper bounds without editing the raw SVG string.
                */}
                <div 
                  style={{ width: "100%", height: "100%" }}
                  dangerouslySetInnerHTML={{ 
                    __html: svgContent.replace(/<svg/i, `<svg preserveAspectRatio="${isLocked ? 'xMidYMid meet' : 'none'}" style="width:100%;height:100%;"`) 
                  }}
                />
              </div>
            ) : null}
          </div>
          
        </div>

      </div>
    </div>
  );
}