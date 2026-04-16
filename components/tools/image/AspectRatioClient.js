"use client";

import React, { useState, useEffect } from "react";
import { 
  Lock, Unlock, Copy, CheckCircle2, Monitor, Smartphone, 
  Square, MonitorPlay, Maximize, Settings2, Code2, 
  Calculator, Scaling, Grid3X3, Crosshair, EyeOff
} from "lucide-react";

// --- Configuration Constants ---
const RATIO_PRESETS = [
  { label: "16:9", rw: 16, rh: 9, icon: <Monitor size={14} />, desc: "Widescreen / Video" },
  { label: "9:16", rw: 9, rh: 16, icon: <Smartphone size={14} />, desc: "Stories / Reels" },
  { label: "1:1", rw: 1, rh: 1, icon: <Square size={14} />, desc: "Instagram Post" },
  { label: "4:3", rw: 4, rh: 3, icon: <MonitorPlay size={14} />, desc: "Classic TV / iPad" },
  { label: "21:9", rw: 21, rh: 9, icon: <Maximize size={14} />, desc: "Ultrawide Monitor" },
];

const RESOLUTIONS = [
  { label: "4K UHD (2160p)", w: 3840, h: 2160, rw: 16, rh: 9 },
  { label: "QHD (1440p)", w: 2560, h: 1440, rw: 16, rh: 9 },
  { label: "Full HD (1080p)", w: 1920, h: 1080, rw: 16, rh: 9 },
  { label: "HD (720p)", w: 1280, h: 720, rw: 16, rh: 9 },
  { label: "1080x1350 (IG Portrait)", w: 1080, h: 1350, rw: 4, rh: 5 },
  { label: "1080x1920 (Story/Reel)", w: 1080, h: 1920, rw: 9, rh: 16 },
];

// --- Math Engine Helpers ---
const getGCD = (a, b) => {
  return b === 0 ? a : getGCD(b, a % b);
};

export default function AspectRatioClient() {
  // --- Core State ---
  const [width, setWidth] = useState("1920");
  const [height, setHeight] = useState("1080");
  const [ratioW, setRatioW] = useState("16");
  const [ratioH, setRatioH] = useState("9");
  const [isLocked, setIsLocked] = useState(true);
  
  // UI State
  const [copied, setCopied] = useState(false);
  const [visualizerMode, setVisualizerMode] = useState("thirds"); // 'none', 'thirds', 'crosshair'

  // --- Bi-Directional Math Logic ---
  const handleWidthChange = (e) => {
    const val = e.target.value;
    setWidth(val);
    
    if (isLocked && val !== "" && !isNaN(val)) {
      const w = parseFloat(val);
      const rw = parseFloat(ratioW);
      const rh = parseFloat(ratioH);
      if (rw > 0 && rh > 0) {
        setHeight(Math.round((w / rw) * rh).toString());
      }
    }
  };

  const handleHeightChange = (e) => {
    const val = e.target.value;
    setHeight(val);
    
    if (isLocked && val !== "" && !isNaN(val)) {
      const h = parseFloat(val);
      const rw = parseFloat(ratioW);
      const rh = parseFloat(ratioH);
      if (rw > 0 && rh > 0) {
        setWidth(Math.round((h / rh) * rw).toString());
      }
    }
  };

  const handleRatioWChange = (e) => {
    const val = e.target.value;
    setRatioW(val);
    
    if (val !== "" && !isNaN(val) && width !== "") {
      const rw = parseFloat(val);
      const rh = parseFloat(ratioH);
      const w = parseFloat(width);
      if (rw > 0 && rh > 0) {
        setHeight(Math.round((w / rw) * rh).toString());
      }
    }
  };

  const handleRatioHChange = (e) => {
    const val = e.target.value;
    setRatioH(val);
    
    if (val !== "" && !isNaN(val) && width !== "") {
      const rh = parseFloat(val);
      const rw = parseFloat(ratioW);
      const w = parseFloat(width);
      if (rw > 0 && rh > 0) {
        setHeight(Math.round((w / rw) * rh).toString());
      }
    }
  };

  const applyPreset = (rw, rh) => {
    setRatioW(rw.toString());
    setRatioH(rh.toString());
    if (width !== "" && !isNaN(width)) {
      setHeight(Math.round((parseFloat(width) / rw) * rh).toString());
    }
  };

  const applyResolution = (res) => {
    setWidth(res.w.toString());
    setHeight(res.h.toString());
    setRatioW(res.rw.toString());
    setRatioH(res.rh.toString());
  };

  const applyScale = (multiplier) => {
    if (width !== "" && height !== "") {
      setWidth(Math.round(parseFloat(width) * multiplier).toString());
      setHeight(Math.round(parseFloat(height) * multiplier).toString());
    }
  };

  // --- Derived Computations (The GCD Reverse Calculator) ---
  const wNum = parseFloat(width) || 0;
  const hNum = parseFloat(height) || 0;
  let computedRatioW = 0;
  let computedRatioH = 0;
  let decimalRatio = "0.00";

  if (wNum > 0 && hNum > 0) {
    const gcd = getGCD(wNum, hNum);
    computedRatioW = wNum / gcd;
    computedRatioH = hNum / gcd;
    decimalRatio = (wNum / hNum).toFixed(2);
  }

  // --- Developer Export ---
  const cssCode = `.container {
  width: 100%;
  max-width: ${width || 1920}px;
  aspect-ratio: ${ratioW || 1} / ${ratioH || 1};
}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(cssCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const safeRatioW = parseFloat(ratioW) || 1;
  const safeRatioH = parseFloat(ratioH) || 1;

  return (
    <div className="max-w-7xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* HEADER & PRESETS */}
      <div className="flex flex-col gap-6 mb-6 sm:mb-8 border-b border-base-200 pb-6 sm:pb-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="p-3 sm:p-4 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm shrink-0">
              <Maximize size={28} className="sm:w-8 sm:h-8" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight leading-tight">
                Aspect Ratio Calculator <span className="text-primary text-lg sm:text-2xl">PRO</span>
              </h2>
              <p className="text-[10px] sm:text-xs md:text-sm text-foreground/60 font-medium mt-1">
                Calculate pixel dimensions instantly for any screen, image, or video format.
              </p>
            </div>
          </div>
          
          <div className="w-full md:w-auto min-w-[200px]">
            <select 
              onChange={(e) => {
                const res = RESOLUTIONS.find(r => r.label === e.target.value);
                if (res) applyResolution(res);
              }}
              className="w-full bg-base-200/50 border border-base-300 rounded-xl py-3.5 px-4 text-xs sm:text-sm font-bold text-foreground outline-none focus:border-primary shadow-inner cursor-pointer appearance-none transition-colors hover:border-primary/50"
              defaultValue="default"
            >
              <option value="default" disabled>Common Resolutions...</option>
              {RESOLUTIONS.map(res => (
                <option key={res.label} value={res.label}>{res.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* 1-Click Preset Bar */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/50 pl-1">Standard Ratios</span>
          <div className="flex overflow-x-auto custom-scrollbar pb-2 gap-2 w-full">
            {RATIO_PRESETS.map((preset) => {
              const isActive = ratioW === preset.rw.toString() && ratioH === preset.rh.toString();
              return (
                <button 
                  key={preset.label} 
                  onClick={() => applyPreset(preset.rw, preset.rh)}
                  className={`
                    flex items-center gap-2 whitespace-nowrap px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border
                    ${isActive 
                      ? "bg-primary/10 text-primary border-primary/30 shadow-sm scale-[1.02]" 
                      : "bg-base-200/50 text-foreground/70 border-base-300 hover:bg-base-200 hover:text-foreground"
                    }
                  `}
                >
                  {preset.icon} {preset.label} <span className="opacity-50 hidden sm:inline ml-1 font-medium">({preset.desc})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* WORKSPACE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* --- LEFT PANE: CONTROL DASHBOARD --- */}
        <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8">
          
          {/* Dimensions Controls */}
          <div className="bg-base-200/30 p-5 sm:p-6 rounded-[1.5rem] border border-base-300 shadow-sm flex flex-col gap-4">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/70 flex items-center gap-1.5">
              <Monitor size={16} className="text-primary"/> Pixel Dimensions
            </h3>
            
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 w-full">
              <div className="flex flex-col gap-1.5 w-full">
                <label className="text-[10px] font-bold text-foreground/50 uppercase ml-1">Width (W)</label>
                <div className="relative">
                  <input 
                    type="number" value={width} onChange={handleWidthChange} min={1}
                    className="w-full bg-base-100 border border-base-300 rounded-xl py-3.5 px-4 text-base sm:text-lg font-mono font-bold text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-inner"
                    placeholder="1920"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-foreground/30 pointer-events-none">px</span>
                </div>
              </div>

              {/* Lock Button */}
              <div className="flex items-center justify-center sm:pt-5 py-2 sm:py-0">
                <button 
                  onClick={() => setIsLocked(!isLocked)}
                  className={`p-3 rounded-full transition-all duration-300 ${isLocked ? "bg-primary text-primary-content shadow-md shadow-primary/20 scale-105" : "bg-base-200 text-foreground/40 hover:bg-base-300 border border-base-300"}`}
                  title={isLocked ? "Unlock Ratio" : "Lock Ratio"}
                >
                  {isLocked ? <Lock size={18} /> : <Unlock size={18} />}
                </button>
              </div>

              <div className="flex flex-col gap-1.5 w-full">
                <label className="text-[10px] font-bold text-foreground/50 uppercase ml-1">Height (H)</label>
                <div className="relative">
                  <input 
                    type="number" value={height} onChange={handleHeightChange} min={1}
                    className="w-full bg-base-100 border border-base-300 rounded-xl py-3.5 px-4 text-base sm:text-lg font-mono font-bold text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-inner"
                    placeholder="1080"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-foreground/30 pointer-events-none">px</span>
                </div>
              </div>
            </div>

            {/* Quick Scale Multipliers */}
            <div className="flex items-center gap-2 mt-2 pt-4 border-t border-base-300/50">
              <span className="text-[10px] font-bold uppercase tracking-wider text-foreground/50 shrink-0">Scale:</span>
              <div className="flex w-full gap-1.5">
                {[0.5, 2, 3, 4].map(mult => (
                  <button 
                    key={mult} onClick={() => applyScale(mult)}
                    className="flex-1 py-1.5 bg-base-100 border border-base-300 rounded-lg text-[10px] sm:text-xs font-bold text-foreground/70 hover:text-primary hover:border-primary/50 transition-colors shadow-sm"
                  >
                    {mult}x
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Ratio Controls & Auto-Detect Math */}
          <div className="bg-base-200/30 p-5 sm:p-6 rounded-[1.5rem] border border-base-300 shadow-sm flex flex-col gap-4">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/70 flex items-center gap-1.5">
              <Settings2 size={16} className="text-primary"/> Target Aspect Ratio
            </h3>
            
            <div className="flex items-center gap-3">
              <input 
                type="number" value={ratioW} onChange={handleRatioWChange} min={1} step="any"
                className="w-full bg-base-100 border border-base-300 rounded-xl py-3.5 px-4 text-center text-lg sm:text-xl font-mono font-bold text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-inner"
                placeholder="16"
              />
              <span className="text-2xl font-black text-foreground/30">:</span>
              <input 
                type="number" value={ratioH} onChange={handleRatioHChange} min={1} step="any"
                className="w-full bg-base-100 border border-base-300 rounded-xl py-3.5 px-4 text-center text-lg sm:text-xl font-mono font-bold text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-inner"
                placeholder="9"
              />
            </div>

            {/* Reverse Calculator Insights (GCD) */}
            <div className="mt-2 pt-4 border-t border-base-300/50 flex flex-col gap-3">
               <div className="flex items-start gap-2 text-foreground/60 text-xs leading-relaxed">
                 <Calculator size={14} className="text-primary shrink-0 mt-0.5" />
                 <p>Based on your current pixels <strong>({wNum}×{hNum})</strong>, the exact mathematical ratio is <strong>{computedRatioW}:{computedRatioH}</strong>.</p>
               </div>
               <div className="flex items-center justify-between bg-base-100 p-2 sm:p-3 rounded-xl border border-base-300 shadow-inner">
                 <div className="flex flex-col">
                   <span className="text-[10px] uppercase font-bold text-foreground/50">Decimal Ratio</span>
                   <span className="text-sm font-mono font-bold text-foreground">{decimalRatio} : 1</span>
                 </div>
                 <button 
                    onClick={() => applyPreset(computedRatioW, computedRatioH)}
                    disabled={computedRatioW === 0 || isNaN(computedRatioW)}
                    className="btn btn-sm bg-primary/10 text-primary hover:bg-primary/20 border-none text-xs font-bold disabled:opacity-50"
                 >
                   Apply Exact Ratio
                 </button>
               </div>
            </div>
          </div>

          {/* Developer Export Block */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
               <span className="text-[10px] font-bold uppercase tracking-wider text-foreground/50 flex items-center gap-1"><Code2 size={12}/> Modern CSS Output</span>
               <button 
                 onClick={copyToClipboard}
                 className="text-[10px] font-bold text-primary hover:text-primary/70 transition-colors flex items-center gap-1"
               >
                 {copied ? <CheckCircle2 size={12}/> : <Copy size={12}/>}
                 {copied ? "Copied" : "Copy CSS"}
               </button>
            </div>
            <div className="bg-[#0F172A] p-4 rounded-xl shadow-inner border border-gray-800 overflow-x-auto">
              <pre className="text-xs sm:text-sm font-mono text-emerald-400">
                <code>{cssCode}</code>
              </pre>
            </div>
          </div>

        </div>

        {/* --- RIGHT PANE: LIVE VISUALIZER --- */}
        <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6 h-full min-h-[400px]">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-2">
              <Monitor size={16} className="text-primary"/> Live Visualizer
            </h3>
            
            {/* Visualizer Grid Controls */}
            <div className="flex bg-base-100 p-1 rounded-lg border border-base-300 shadow-sm w-full sm:w-auto">
              <button onClick={() => setVisualizerMode('none')} className={`flex-1 sm:flex-none px-3 py-1.5 rounded-md text-[10px] font-bold transition-all flex items-center justify-center gap-1.5 ${visualizerMode === 'none' ? 'bg-base-200 shadow-sm text-foreground' : 'text-foreground/50 hover:text-foreground'}`}><EyeOff size={12}/> Clean</button>
              <button onClick={() => setVisualizerMode('thirds')} className={`flex-1 sm:flex-none px-3 py-1.5 rounded-md text-[10px] font-bold transition-all flex items-center justify-center gap-1.5 ${visualizerMode === 'thirds' ? 'bg-primary/10 text-primary shadow-sm' : 'text-foreground/50 hover:text-foreground'}`}><Grid3X3 size={12}/> Thirds</button>
              <button onClick={() => setVisualizerMode('crosshair')} className={`flex-1 sm:flex-none px-3 py-1.5 rounded-md text-[10px] font-bold transition-all flex items-center justify-center gap-1.5 ${visualizerMode === 'crosshair' ? 'bg-primary/10 text-primary shadow-sm' : 'text-foreground/50 hover:text-foreground'}`}><Crosshair size={12}/> Center</button>
            </div>
          </div>

          <div className="flex-1 w-full flex items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-base-200/50 rounded-[1.5rem] border border-base-300 shadow-inner p-6 sm:p-12 relative overflow-hidden min-h-[300px]">
            
            {/* The Dynamic Morphing Box */}
            <div 
              className="bg-primary/10 border-[3px] border-primary shadow-2xl shadow-primary/20 flex flex-col items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] backdrop-blur-sm relative group overflow-hidden"
              style={{
                aspectRatio: `${safeRatioW} / ${safeRatioH}`,
                maxHeight: '100%',
                maxWidth: '100%'
              }}
            >
              {/* Overlays */}
              {visualizerMode === 'thirds' && (
                <>
                  <div className="absolute top-1/3 left-0 w-full h-[1px] bg-primary/30 pointer-events-none"></div>
                  <div className="absolute top-2/3 left-0 w-full h-[1px] bg-primary/30 pointer-events-none"></div>
                  <div className="absolute left-1/3 top-0 w-[1px] h-full bg-primary/30 pointer-events-none"></div>
                  <div className="absolute left-2/3 top-0 w-[1px] h-full bg-primary/30 pointer-events-none"></div>
                </>
              )}
              {visualizerMode === 'crosshair' && (
                <>
                  <div className="absolute top-1/2 left-0 w-full h-[1px] bg-primary/40 pointer-events-none"></div>
                  <div className="absolute left-1/2 top-0 w-[1px] h-full bg-primary/40 pointer-events-none"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 border border-primary/50 rounded-full pointer-events-none"></div>
                </>
              )}

              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary -translate-x-[2px] -translate-y-[2px]"></div>
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary translate-x-[2px] -translate-y-[2px]"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary -translate-x-[2px] translate-y-[2px]"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary translate-x-[2px] translate-y-[2px]"></div>

              {/* Data Overlay */}
              <span className="font-mono font-black text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl drop-shadow-sm tracking-tighter z-10 px-4 text-center break-all">
                {width || 0} <span className="opacity-50 font-normal mx-0.5 sm:mx-1">×</span> {height || 0}
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-primary/80 uppercase tracking-widest mt-1 sm:mt-2 z-10 bg-base-100/50 px-2 py-0.5 rounded backdrop-blur">
                {ratioW || 0}:{ratioH || 0} Ratio
              </span>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}