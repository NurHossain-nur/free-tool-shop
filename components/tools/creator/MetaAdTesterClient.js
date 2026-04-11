"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { createWorker } from "tesseract.js";
import { 
  UploadCloud, Trash2, ScanText, AlertCircle, CheckCircle2, 
  AlertTriangle, RefreshCw, Layout, Smartphone, Monitor, 
  EyeOff, Layers, MousePointer2, Info, Download, Copy, Type
} from "lucide-react";

// --- Helper: Aspect Ratio Detector ---
const checkAspectRatio = (width, height) => {
  if (width === 0 || height === 0) return null;
  const ratio = width / height;
  // 1:1 Square (Tolerance for rounding)
  if (ratio >= 0.95 && ratio <= 1.05) return { label: "1:1 Square", valid: true, desc: "Perfect for Facebook/Instagram Feeds." };
  // 4:5 Vertical
  if (ratio >= 0.75 && ratio <= 0.85) return { label: "4:5 Vertical", valid: true, desc: "Optimal for Facebook/Instagram Feeds." };
  // 9:16 Story/Reels
  if (ratio >= 0.50 && ratio <= 0.60) return { label: "9:16 Full Portrait", valid: true, desc: "Perfect for Stories & Reels." };
  // 1.91:1 Landscape
  if (ratio >= 1.85 && ratio <= 1.95) return { label: "1.91:1 Landscape", valid: true, desc: "Good for Right Column & Articles." };
  
  return { label: "Non-Standard Size", valid: false, desc: "Warning: Meta may aggressively crop this image." };
};

export default function MetaAdTesterClient() {
  const [imageSrc, setImageSrc] = useState(null);
  const [imageDims, setImageDimensions] = useState({ width: 0, height: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [activeSquares, setActiveSquares] = useState(new Set());
  
  // OCR State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [extractedText, setExtractedText] = useState("");
  
  // Customization State
  const [safeZone, setSafeZone] = useState("none"); 
  const [imageOpacity, setImageOpacity] = useState(100);
  const [copiedId, setCopiedId] = useState(null);

  // Swipe-to-Paint State
  const [isPainting, setIsPainting] = useState(false);
  const [paintMode, setPaintMode] = useState("add"); 

  const fileInputRef = useRef(null);

  // --- Global Mouse Up for Painting ---
  useEffect(() => {
    const handleGlobalMouseUp = () => setIsPainting(false);
    window.addEventListener("mouseup", handleGlobalMouseUp);
    window.addEventListener("touchend", handleGlobalMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleGlobalMouseUp);
      window.removeEventListener("touchend", handleGlobalMouseUp);
    };
  }, []);

  // --- Handlers ---
  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
  const handleDrop = async (e) => {
    e.preventDefault(); setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) await loadFile(e.dataTransfer.files[0]);
  };

  const handleFileChange = async (e) => {
    if (e.target.files && e.target.files.length > 0) await loadFile(e.target.files[0]);
  };

  const loadFile = async (file) => {
    if (!file.type.startsWith("image/")) { alert("Please upload a valid image file."); return; }
    const url = URL.createObjectURL(file);
    setImageSrc(url);
    setActiveSquares(new Set());
    setOcrProgress(0);
    setExtractedText("");
    
    const img = new Image();
    img.onload = () => setImageDimensions({ width: img.width, height: img.height });
    img.src = url;
  };

  // --- Swipe-to-Paint Logic ---
  const handleSquarePointerDown = (index) => {
    setIsPainting(true);
    const isAdding = !activeSquares.has(index);
    setPaintMode(isAdding ? "add" : "remove");
    updateSquare(index, isAdding);
  };

  const handleSquarePointerEnter = (index) => {
    if (isPainting) updateSquare(index, paintMode === "add");
  };

  const updateSquare = (index, add) => {
    setActiveSquares(prev => {
      const newSet = new Set(prev);
      add ? newSet.add(index) : newSet.delete(index);
      return newSet;
    });
  };

  const clearGrid = () => setActiveSquares(new Set());

  const handleReset = () => {
    setImageSrc(null); setActiveSquares(new Set()); setSafeZone("none");
    setOcrProgress(0); setImageOpacity(100); setExtractedText("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const copyToClipboard = async (text, id) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {}
  };

  // --- Advanced Auto-Detect Text Engine (Tesseract V5) ---
  const autoDetectText = async () => {
    if (!imageSrc || imageDims.width === 0) return;
    
    setIsAnalyzing(true);
    setOcrProgress(0);
    try {
      const worker = await createWorker('eng', 1, {
        logger: m => {
          if (m.status === 'recognizing text') setOcrProgress(Math.round(m.progress * 100));
        }
      });
      
      const ret = await worker.recognize(imageSrc);
      
      // Save extracted text for the marketer to use
      setExtractedText(ret.data.text.trim());

      const words = ret.data.words.filter(w => w.confidence > 40 && w.text.trim().length > 0);
      const newActive = new Set(activeSquares);
      const colW = imageDims.width / 5;
      const rowH = imageDims.height / 5;

      words.forEach(word => {
        const { x0, y0, x1, y1 } = word.bbox;
        const startCol = Math.floor(x0 / colW);
        const endCol = Math.floor(x1 / colW);
        const startRow = Math.floor(y0 / rowH);
        const endRow = Math.floor(y1 / rowH);

        for (let r = startRow; r <= endRow; r++) {
          for (let c = startCol; c <= endCol; c++) {
            if (r >= 0 && r < 5 && c >= 0 && c < 5) newActive.add(r * 5 + c);
          }
        }
      });

      setActiveSquares(newActive);
      await worker.terminate();
    } catch (error) {
      console.error("OCR Analysis failed:", error);
      alert("Failed to analyze image text. Please select squares manually.");
    }
    setIsAnalyzing(false);
  };

  // --- Agency Report Exporter (Canvas) ---
  const exportAgencyReport = async () => {
    if (!imageSrc || imageDims.width === 0) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    
    // Add 100px padding at bottom for the report footer
    canvas.width = imageDims.width;
    canvas.height = imageDims.height + (imageDims.width * 0.15); // Dynamic footer size

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;

    img.onload = () => {
      // Draw Base Image
      ctx.drawImage(img, 0, 0, imageDims.width, imageDims.height);

      // Draw Grid & Active Squares
      const colW = imageDims.width / 5;
      const rowH = imageDims.height / 5;

      for (let i = 0; i < 25; i++) {
        const c = i % 5;
        const r = Math.floor(i / 5);
        const x = c * colW;
        const y = r * rowH;

        if (activeSquares.has(i)) {
          ctx.fillStyle = "rgba(239, 68, 68, 0.4)"; // Red fill
          ctx.fillRect(x, y, colW, rowH);
        }

        ctx.strokeStyle = "rgba(255, 255, 255, 0.6)"; // White grid lines
        ctx.lineWidth = Math.max(1, imageDims.width * 0.002);
        ctx.strokeRect(x, y, colW, rowH);
      }

      // Draw Footer Report
      ctx.fillStyle = "#0F172A"; // Dark Slate
      ctx.fillRect(0, imageDims.height, canvas.width, canvas.height - imageDims.height);
      
      const textDensity = activeSquares.size * 4;
      const passed = activeSquares.size <= 5;
      
      ctx.fillStyle = passed ? "#22C55E" : (activeSquares.size <= 7 ? "#EAB308" : "#EF4444");
      ctx.font = `bold ${imageDims.width * 0.05}px Arial`;
      ctx.fillText(`Text Density: ${textDensity}%`, imageDims.width * 0.05, imageDims.height + (imageDims.width * 0.08));

      ctx.fillStyle = "#FFFFFF";
      ctx.font = `normal ${imageDims.width * 0.03}px Arial`;
      ctx.fillText(passed ? "Status: Optimal (No Penalty Expected)" : "Status: Warning (Reach Penalty Likely)", imageDims.width * 0.05, imageDims.height + (imageDims.width * 0.12));

      // Download
      const link = document.createElement("a");
      link.download = `meta-ad-report-${Date.now()}.jpg`;
      link.href = canvas.toDataURL("image/jpeg", 0.9);
      link.click();
    };
  };

  // --- Logic Engine Derived State ---
  const squareCount = activeSquares.size;
  const textPercentage = squareCount * 4;
  const aspectRatioInfo = checkAspectRatio(imageDims.width, imageDims.height);

  let statusColor, statusBadge, statusTitle, statusDesc;

  if (squareCount <= 5) {
    statusColor = "text-success"; statusBadge = "bg-success/10 border-success/30";
    statusTitle = "Optimal (< 20%)"; statusDesc = "Your image is highly optimized. It will run normally with no reach penalty.";
  } else if (squareCount <= 7) {
    statusColor = "text-warning"; statusBadge = "bg-warning/10 border-warning/30";
    statusTitle = "Medium (20% - 30%)"; statusDesc = "Your ad's reach may be slightly restricted in the auction. Consider reducing text.";
  } else {
    statusColor = "text-error"; statusBadge = "bg-error/10 border-error/30";
    statusTitle = "High (> 30%)"; statusDesc = "Your ad's reach will likely be severely restricted. Meta heavily penalizes images with this much text.";
  }

  return (
    <div className="max-w-7xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 mb-8 border-b border-base-200 pb-6 sm:pb-8">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-3 sm:p-4 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm shrink-0">
            <Layout size={28} className="sm:w-8 sm:h-8" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight leading-tight">
              Meta Ad Text Checker <span className="text-primary text-lg sm:text-2xl">PRO</span>
            </h2>
            <p className="text-[10px] sm:text-xs md:text-sm text-foreground/60 font-medium mt-1">
              Test ad creatives for the 20% text rule and export client-ready proofs.
            </p>
          </div>
        </div>
      </div>

      {/* WORKSPACE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* --- LEFT PANE: CANVAS DASHBOARD --- */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {!imageSrc ? (
            <div 
              className={`flex flex-col items-center justify-center w-full aspect-square max-h-[500px] rounded-[2rem] border-2 border-dashed transition-all duration-300 ease-out bg-base-200/30 ${isDragging ? "border-primary bg-primary/5 scale-[1.02]" : "border-base-300 hover:border-primary/50 hover:bg-base-200/60"}`}
              onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-base-100 rounded-full flex items-center justify-center mb-4 sm:mb-6 shadow-sm border border-base-200">
                <UploadCloud size={32} className={isDragging ? "text-primary animate-bounce" : "text-foreground/40"} />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-foreground mb-2 text-center px-4">Upload Ad Creative</h3>
              <p className="text-xs text-foreground/50 font-medium mb-6 sm:mb-8 text-center px-4 max-w-sm">Drag and drop your image here. Processing happens securely in your browser&apos;s local memory.</p>
              <label className="cursor-pointer">
                <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" ref={fileInputRef} />
                <span className="btn btn-primary border-none rounded-xl px-8 py-3 text-sm font-bold shadow-md shadow-primary/20 transition-transform active:scale-95">Browse Files</span>
              </label>
            </div>
          ) : (
            <div className="flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-300">
              
              {/* Aspect Ratio Guardrail */}
              {aspectRatioInfo && (
                <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border shadow-sm ${aspectRatioInfo.valid ? 'bg-success/10 border-success/30 text-success' : 'bg-warning/10 border-warning/30 text-warning'}`}>
                  {aspectRatioInfo.valid ? <CheckCircle2 size={16} className="shrink-0"/> : <AlertTriangle size={16} className="shrink-0"/>}
                  <div className="flex flex-col">
                    <span className="text-xs font-bold">{aspectRatioInfo.label} Detected</span>
                    <span className="text-[10px] opacity-80">{aspectRatioInfo.desc}</span>
                  </div>
                </div>
              )}

              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-base-200/50 p-2 sm:p-3 rounded-2xl border border-base-300 shadow-sm">
                <div className="flex flex-col w-full sm:w-auto flex-1">
                  <button 
                    onClick={autoDetectText}
                    disabled={isAnalyzing}
                    className="w-full btn bg-primary hover:bg-primary/90 text-primary-content border-none rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-primary/20 disabled:opacity-90 disabled:cursor-not-allowed relative overflow-hidden"
                  >
                    {isAnalyzing && (
                      <div className="absolute left-0 top-0 h-full bg-black/20 transition-all duration-200" style={{ width: `${ocrProgress}%` }}></div>
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      {isAnalyzing ? <><RefreshCw size={16} className="animate-spin" /> Scanning ({ocrProgress}%)...</> : <><ScanText size={16} /> AI Auto-Detect</>}
                    </span>
                  </button>
                </div>
                
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <button onClick={clearGrid} className="btn bg-base-100 border-base-300 text-foreground/70 hover:text-error hover:border-error/50 rounded-xl px-4 font-bold text-xs" title="Clear Grid">
                    <Trash2 size={14} className="mr-1"/> Clear
                  </button>
                  <button onClick={handleReset} className="btn bg-base-100 border-base-300 text-foreground/70 hover:text-foreground rounded-xl px-4 font-bold text-xs" title="Upload New Image">
                    <UploadCloud size={14} className="mr-1"/> New
                  </button>
                </div>
              </div>

              {/* Advanced Controls */}
              <div className="bg-base-200/30 p-4 rounded-2xl border border-base-300 shadow-sm flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <Layers size={14} className="text-primary"/>
                  <span className="text-[10px] font-bold text-foreground/70 uppercase tracking-wider">UI Safe Zones</span>
                </div>
                <div className="flex bg-base-100 p-1 rounded-xl border border-base-300 shadow-inner">
                  <button onClick={() => setSafeZone('none')} className={`flex-1 py-2 rounded-lg text-[10px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${safeZone === 'none' ? 'bg-base-200 shadow-sm text-foreground' : 'text-foreground/50 hover:text-foreground'}`}><EyeOff size={14}/> Grid Only</button>
                  <button onClick={() => setSafeZone('fb_feed')} className={`flex-1 py-2 rounded-lg text-[10px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${safeZone === 'fb_feed' ? 'bg-[#1877F2]/10 text-[#1877F2] shadow-sm' : 'text-foreground/50 hover:text-foreground'}`}><Monitor size={14}/> FB Feed</button>
                  <button onClick={() => setSafeZone('ig_story')} className={`flex-1 py-2 rounded-lg text-[10px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${safeZone === 'ig_story' ? 'bg-[#E1306C]/10 text-[#E1306C] shadow-sm' : 'text-foreground/50 hover:text-foreground'}`}><Smartphone size={14}/> IG Story</button>
                </div>

                <div className="flex items-center gap-4 mt-2">
                  <span className="text-[10px] font-bold text-foreground/70 uppercase tracking-wider whitespace-nowrap">Image Opacity</span>
                  <input type="range" value={imageOpacity} min={10} max={100} step={1} onChange={(e) => setImageOpacity(Number(e.target.value))} className="w-full h-2 bg-base-300 rounded-lg appearance-none cursor-pointer accent-primary" />
                </div>
              </div>

              {/* The Image Canvas */}
              <div 
                className="relative w-full rounded-[1.5rem] overflow-hidden bg-base-300 shadow-inner border border-base-300 mx-auto touch-none" 
                style={{ maxWidth: imageDims.width > 0 ? '100%' : '500px' }}
              >
                <img src={imageSrc} alt="Ad Creative" className="w-full h-auto block transition-opacity duration-200" style={{ opacity: imageOpacity / 100 }} draggable="false" />

                {/* Safe Zone Overlays (Hyper-Realistic) */}
                {safeZone === 'ig_story' && (
                  <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between">
                    <div className="h-[15%] w-full bg-gradient-to-b from-black/70 to-transparent flex items-start p-4 pt-6">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-white/30 backdrop-blur-sm border border-white/20"></div>
                        <div className="flex flex-col gap-1">
                          <div className="w-20 h-2.5 bg-white/80 rounded-sm"></div>
                          <div className="w-12 h-2 bg-white/50 rounded-sm"></div>
                        </div>
                      </div>
                    </div>
                    <div className="h-[30%] w-full bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-4 pb-6">
                      <div className="w-4/5 h-3 bg-white/80 rounded-sm mb-1.5"></div>
                      <div className="w-2/3 h-3 bg-white/80 rounded-sm mb-4"></div>
                      <div className="w-full py-3.5 bg-white/20 backdrop-blur-md rounded-full border border-white/30 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">Swipe up</span>
                      </div>
                    </div>
                  </div>
                )}
                {safeZone === 'fb_feed' && (
                  <div className="absolute bottom-0 w-full bg-white/95 backdrop-blur-md pointer-events-none z-10 flex flex-col border-t border-black/10">
                    <div className="p-3 flex items-center justify-between border-b border-gray-200">
                      <div className="w-32 h-3 bg-gray-300 rounded-sm"></div>
                      <div className="w-16 h-8 bg-blue-500 rounded-md"></div>
                    </div>
                    <div className="flex items-center justify-around py-2">
                      <div className="flex items-center gap-1.5"><div className="w-4 h-4 rounded-full bg-gray-400"></div><div className="w-10 h-2 bg-gray-300 rounded"></div></div>
                      <div className="flex items-center gap-1.5"><div className="w-4 h-4 rounded-full bg-gray-400"></div><div className="w-10 h-2 bg-gray-300 rounded"></div></div>
                      <div className="flex items-center gap-1.5"><div className="w-4 h-4 rounded-full bg-gray-400"></div><div className="w-10 h-2 bg-gray-300 rounded"></div></div>
                    </div>
                  </div>
                )}

                {/* 5x5 CSS Grid Overlay (Swipe-to-Paint) */}
                <div className="absolute inset-0 z-20 grid grid-cols-5 grid-rows-5">
                  {Array.from({ length: 25 }).map((_, index) => (
                    <div 
                      key={index} 
                      onPointerDown={(e) => { e.preventDefault(); handleSquarePointerDown(index); }}
                      onPointerEnter={(e) => { e.preventDefault(); handleSquarePointerEnter(index); }}
                      className={`
                        border border-white/40 transition-colors duration-150 touch-none
                        ${activeSquares.has(index) ? "bg-red-500/50 border-red-500/80 shadow-[inset_0_0_15px_rgba(239,68,68,0.5)]" : "hover:bg-white/20"}
                      `}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] text-foreground/50 font-medium mt-1">
                <MousePointer2 size={12} /> Click and drag to quickly highlight grid squares.
              </div>
            </div>
          )}
        </div>

        {/* --- RIGHT PANE: LIVE ANALYSIS --- */}
        <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6 lg:sticky lg:top-8 h-fit">
          
          <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-2">
            <ScanText size={16} className="text-primary"/> Analysis Results
          </h3>

          <div className="p-6 sm:p-8 rounded-[1.5rem] bg-base-200/50 border border-base-300 shadow-sm relative overflow-hidden flex flex-col gap-6">
            
            {/* The Score */}
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-bold text-foreground/60 uppercase tracking-widest">Text Density</span>
              <span className="text-4xl sm:text-5xl font-black font-mono tracking-tighter text-foreground">
                {textPercentage}%
              </span>
            </div>

            {/* Grid Stats Progress Bar */}
            <div className="flex flex-col gap-2 mt-2">
              <div className="flex gap-1.5 w-full">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div key={i} className={`h-2.5 flex-1 rounded-sm transition-colors duration-300 ${i < squareCount ? (squareCount <= 5 ? 'bg-success' : squareCount <= 7 ? 'bg-warning' : 'bg-error') : 'bg-base-300'}`} />
                ))}
              </div>
              <div className="flex justify-between text-[10px] font-bold text-foreground/40 uppercase">
                <span>0 Squares</span>
                <span className="text-foreground/70">{squareCount} / 25 Detected</span>
              </div>
            </div>

            {/* The Verdict Badge */}
            <div className={`p-5 rounded-2xl border ${statusBadge} flex flex-col gap-2 transition-all duration-300 mt-2 shadow-sm`}>
              <div className={`flex items-center gap-2 text-base sm:text-lg font-black ${statusColor}`}>
                {squareCount <= 5 ? <CheckCircle2 size={20} /> : squareCount <= 7 ? <AlertTriangle size={20} /> : <AlertCircle size={20} />}
                {statusTitle}
              </div>
              <p className="text-xs sm:text-sm text-foreground/80 font-medium leading-relaxed">
                {statusDesc}
              </p>
            </div>

            {/* Agency Report Exporter */}
            {imageSrc && (
              <button 
                onClick={exportAgencyReport}
                className="w-full btn btn-primary border-none h-auto py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-transform active:scale-95"
              >
                <Download size={18} /> Download Agency Proof
              </button>
            )}

            {/* OCR Extracted Text Box */}
            {extractedText && (
              <div className="bg-base-100 p-4 rounded-xl border border-base-300 shadow-inner mt-2 flex flex-col gap-3 animate-in slide-in-from-top-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-foreground/60 flex items-center gap-1.5"><Type size={14} className="text-primary"/> Extracted Ad Copy</h4>
                  <button 
                    onClick={() => copyToClipboard(extractedText, "copy")}
                    className="text-[10px] font-bold text-primary hover:text-primary/70 transition-colors flex items-center gap-1"
                  >
                    {copiedId === "copy" ? <CheckCircle2 size={12}/> : <Copy size={12}/>}
                    {copiedId === "copy" ? "Copied" : "Copy Text"}
                  </button>
                </div>
                <div className="p-3 bg-base-200/50 rounded-lg border border-base-200 max-h-32 overflow-y-auto custom-scrollbar">
                  <p className="text-xs font-mono text-foreground/80 whitespace-pre-wrap">{extractedText}</p>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

    </div>
  );
}