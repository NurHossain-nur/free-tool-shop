"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  UploadCloud, 
  Image as ImageIcon, 
  Wand2, 
  Trash2, 
  Copy, 
  CheckCircle2, 
  Settings2, 
  Palette,
  Code,
  Pipette,
  ChevronDown,
  Maximize2,
  X
} from "lucide-react";

// --- Color Conversion Helpers ---
const rgbToHex = (r, g, b) => {
  return "#" + (1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1).toUpperCase();
};

const hexToRgb = (hex) => {
  const bigint = parseInt(hex.replace('#', ''), 16);
  return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
};

const rgbToString = (r, g, b) => {
  return `rgb(${r}, ${g}, ${b})`;
};

const rgbToHsl = (r, g, b) => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  if (max === min) {
    h = s = 0; 
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
};

// --- Luminance / Contrast Helper ---
const getLuminance = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const isDarkColor = (r, g, b) => getLuminance(r, g, b) < 128;

// --- NATIVE HTML5 COLOR EXTRACTION ENGINE ---
const extractColorsFromImage = (imgEl, colorCount) => {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  
  const MAX_SIZE = 200;
  let width = imgEl.naturalWidth || imgEl.width;
  let height = imgEl.naturalHeight || imgEl.height;

  if (width > MAX_SIZE || height > MAX_SIZE) {
    const ratio = Math.min(MAX_SIZE / width, MAX_SIZE / height);
    width = Math.floor(width * ratio);
    height = Math.floor(height * ratio);
  }

  canvas.width = width;
  canvas.height = height;
  ctx.drawImage(imgEl, 0, 0, width, height);

  let imageData;
  try {
    imageData = ctx.getImageData(0, 0, width, height).data;
  } catch (e) {
    console.error("Canvas tainted by CORS.", e);
    return [];
  }

  const colorMap = new Map();
  const step = 4 * 5; 
  for (let i = 0; i < imageData.length; i += step) {
    const r = imageData[i], g = imageData[i + 1], b = imageData[i + 2], a = imageData[i + 3];
    if (a < 128) continue; 
    const qR = Math.round(r / 16) * 16, qG = Math.round(g / 16) * 16, qB = Math.round(b / 16) * 16;
    const key = `${qR},${qG},${qB}`;
    colorMap.set(key, (colorMap.get(key) || 0) + 1);
  }

  const sortedColors = Array.from(colorMap.entries())
    .sort((a, b) => b[1] - a[1])
    .map(entry => entry[0].split(',').map(Number));

  const finalPalette = [];
  for (const color of sortedColors) {
    if (finalPalette.length >= colorCount) break;
    let isTooSimilar = false;
    for (const existing of finalPalette) {
      const dist = Math.abs(color[0]-existing[0]) + Math.abs(color[1]-existing[1]) + Math.abs(color[2]-existing[2]);
      if (dist < 50) { isTooSimilar = true; break; }
    }
    if (!isTooSimilar) finalPalette.push(color);
  }

  if (finalPalette.length < colorCount) {
    for (const color of sortedColors) {
      if (finalPalette.length >= colorCount) break;
      if (!finalPalette.some(existing => existing[0]===color[0] && existing[1]===color[1] && existing[2]===color[2])) {
        finalPalette.push(color);
      }
    }
  }

  // Sort aesthetically by luminance (Light to Dark)
  return finalPalette.sort((a, b) => getLuminance(b[0], b[1], b[2]) - getLuminance(a[0], a[1], a[2]));
};

export default function ColorPaletteClient() {
  // --- State ---
  const [imageSrc, setImageSrc] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [palette, setPalette] = useState([]);
  const [colorCount, setColorCount] = useState(6);
  const [format, setFormat] = useState("HEX"); 
  
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [exportMode, setExportMode] = useState(null); 
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  
  const [isEyedropperSupported, setIsEyedropperSupported] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const fileInputRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    setIsEyedropperSupported(window.EyeDropper !== undefined);
    return () => {
      if (imageSrc && imageSrc.startsWith("blob:")) URL.revokeObjectURL(imageSrc);
    };
  }, [imageSrc]);

  // --- Handlers ---
  const handleExtract = () => {
    if (!imgRef.current || !imageSrc) return;
    const colors = extractColorsFromImage(imgRef.current, parseInt(colorCount, 10));
    setPalette(colors);
  };

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) handleExtract();
  }, [colorCount, imageSrc]);

  const handleFileUpload = (file) => {
    if (!file) return;
    if (imageSrc && imageSrc.startsWith("blob:")) URL.revokeObjectURL(imageSrc);
    setImageSrc(URL.createObjectURL(file));
  };

  const onDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const onDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
  const onDrop = (e) => {
    e.preventDefault(); setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) handleFileUpload(e.dataTransfer.files[0]);
  };

  const loadSampleImage = () => {
    setImageSrc("https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=600&q=80&fm=jpg&crop=entropy&cs=tinysrgb");
  };

  const handleClear = () => {
    if (imageSrc && imageSrc.startsWith("blob:")) URL.revokeObjectURL(imageSrc);
    setImageSrc(null); setPalette([]); setColorCount(6); setIsLightboxOpen(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleEyeDropper = async () => {
    if (!window.EyeDropper) return;
    const eyeDropper = new window.EyeDropper();
    try {
      const result = await eyeDropper.open();
      const rgb = hexToRgb(result.sRGBHex);
      
      const newPalette = [...palette];
      if (newPalette.length >= parseInt(colorCount, 10)) newPalette.pop(); // Keep within limit
      newPalette.unshift(rgb); // Add newly picked color to the front
      
      setPalette(newPalette);
      setIsLightboxOpen(false); // Close lightbox after picking
    } catch (e) {
      console.log("EyeDropper canceled or failed.");
    }
  };

  // --- Formatting & Export ---
  const formatColor = (rgbArray) => {
    const [r, g, b] = rgbArray;
    if (format === "RGB") return rgbToString(r, g, b);
    if (format === "HSL") return rgbToHsl(r, g, b);
    return rgbToHex(r, g, b);
  };

  const handleCopyColor = async (colorCode, index) => {
    try {
      await navigator.clipboard.writeText(colorCode);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error("Failed to copy color");
    }
  };

  const handleExport = async (type) => {
    if (!palette.length) return;
    let outputString = "";

    if (type === "css") {
      outputString = ":root {\n";
      palette.forEach((color, i) => { outputString += `  --color-${i + 1}: ${formatColor(color)};\n`; });
      outputString += "}";
    } else if (type === "tailwind") {
      outputString = "theme: {\n  extend: {\n    colors: {\n";
      palette.forEach((color, i) => { outputString += `      'brand-${i + 1}': '${rgbToHex(color[0], color[1], color[2])}',\n`; });
      outputString += "    }\n  }\n}";
    }

    try {
      await navigator.clipboard.writeText(outputString);
      setExportMode(type);
      setIsExportMenuOpen(false);
      setTimeout(() => setExportMode(null), 2000);
    } catch (err) {
      console.error("Failed to copy Export");
    }
  };

  return (
    <>
      <div className="max-w-6xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-10 rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8 border-b border-base-200 pb-5 sm:pb-6">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="p-3 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm shrink-0">
              <Palette size={28} className="sm:w-8 sm:h-8" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-foreground tracking-tight leading-tight">Palette Extractor Pro</h2>
              <p className="text-xs sm:text-sm text-foreground/60 font-medium mt-1">Secure local extraction & smart sorting</p>
            </div>
          </div>
        </div>

        {/* --- State 1: Upload Zone --- */}
        {!imageSrc && (
          <div className="animate-in fade-in zoom-in-95 duration-500">
            <div 
              onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop} onClick={() => fileInputRef.current?.click()}
              className={`flex flex-col items-center justify-center p-8 sm:p-12 md:p-20 border-2 border-dashed rounded-[2rem] transition-all duration-300 text-center cursor-pointer bg-base-200/30 ${isDragging ? "border-primary bg-primary/5 scale-[1.02]" : "border-base-300 hover:border-primary/50 hover:bg-base-200"}`}
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-base-100 rounded-full flex items-center justify-center mb-4 sm:mb-6 shadow-sm text-primary">
                <UploadCloud size={32} className="sm:w-10 sm:h-10" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-foreground mb-2">Drag & Drop an Image</h3>
              <p className="text-xs sm:text-sm text-foreground/60 max-w-xs sm:max-w-sm mx-auto mb-6 sm:mb-8 leading-relaxed">
                Upload any .jpg, .png, or .webp file. Processed 100% securely in your browser.
              </p>
              <button className="btn btn-sm sm:btn-md bg-primary text-primary-content hover:bg-primary/90 border-none shadow-xl shadow-primary/20 px-8 rounded-xl font-bold mb-2">
                Browse Files
              </button>
            </div>
            
            <div className="flex items-center justify-center mt-6">
              <button 
                onClick={loadSampleImage}
                className="flex items-center gap-2 text-xs sm:text-sm font-bold text-foreground/60 hover:text-primary transition-colors py-2 px-4 rounded-lg hover:bg-primary/5"
              >
                <Wand2 size={16} /> Load Sample Image
              </button>
            </div>
          </div>
        )}

        {/* --- State 2: Extractor Dashboard --- */}
        {imageSrc && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 animate-in fade-in duration-500">
            
            {/* Left: Image Container */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-base-200/30 p-2 rounded-[2rem] border border-base-300 shadow-sm relative overflow-hidden group">
                <img 
                  ref={imgRef}
                  src={imageSrc} 
                  alt="Uploaded source" 
                  crossOrigin="anonymous" 
                  onLoad={handleExtract}
                  className="w-full h-auto max-h-[300px] sm:max-h-[400px] object-cover rounded-[1.5rem]"
                />
                
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-[1.5rem] m-2 gap-3">
                   <button onClick={() => setIsLightboxOpen(true)} className="btn btn-sm sm:btn-md bg-primary hover:bg-primary/90 text-white border-none shadow-lg rounded-xl">
                     <Maximize2 size={18} className="mr-1.5"/> Enlarge & Pick
                   </button>
                   <button onClick={() => fileInputRef.current?.click()} className="btn btn-sm sm:btn-md bg-white/20 hover:bg-white text-white hover:text-black border-none backdrop-blur-sm rounded-xl">
                     <ImageIcon size={18} className="mr-1.5"/> Replace
                   </button>
                </div>
              </div>

              {/* Gradient Visualizer Bar */}
              {palette.length > 0 && (
                <div className="w-full h-4 sm:h-6 rounded-full overflow-hidden flex shadow-inner border border-base-300 animate-in fade-in">
                  {palette.map((rgbArray, i) => (
                    <div key={i} style={{ backgroundColor: rgbToHex(rgbArray[0], rgbArray[1], rgbArray[2]), flex: 1 }} className="h-full hover:scale-y-150 transition-transform origin-bottom cursor-pointer" title={formatColor(rgbArray)}></div>
                  ))}
                </div>
              )}
              
              <button 
                onClick={handleClear} 
                className="flex items-center justify-center gap-2 w-full py-2.5 sm:py-3 bg-error/10 text-error hover:bg-error hover:text-white rounded-xl font-bold transition-colors shadow-sm text-sm sm:text-base mt-2"
              >
                <Trash2 size={16} /> Clear Workspace
              </button>
            </div>

            {/* Right: Palette Dashboard */}
            <div className="lg:col-span-7 flex flex-col h-full">
              
              {/* Control Panel */}
              <div className="bg-base-200/50 p-4 sm:p-5 rounded-[1.5rem] sm:rounded-3xl border border-base-300 shadow-sm mb-5 sm:mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-6">
                
                <div className="flex-1 w-full">
                  <div className="flex items-center justify-between mb-2 px-1">
                    <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/60 flex items-center gap-1.5">
                      <Settings2 size={14} /> Extraction Count
                    </label>
                    <span className="text-xs sm:text-sm font-black text-primary">{colorCount}</span>
                  </div>
                  <input 
                    type="range" min="3" max="12" step="1" 
                    value={colorCount} onChange={(e) => setColorCount(e.target.value)}
                    className="range range-xs sm:range-sm range-primary w-full" 
                  />
                </div>

                <div className="flex items-center bg-base-100 rounded-xl p-1 shadow-inner border border-base-200 shrink-0 w-full sm:w-auto">
                  {["HEX", "RGB", "HSL"].map((fmt) => (
                    <button 
                      key={fmt} onClick={() => setFormat(fmt)}
                      className={`flex-1 sm:flex-none px-4 py-1.5 sm:py-2 rounded-lg text-xs font-bold transition-all ${format === fmt ? "bg-secondary text-white shadow-md" : "text-foreground/60 hover:text-foreground"}`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              {/* The Swatch Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 flex-1 mb-6">
                {Array.isArray(palette) && palette.map((rgbArray, index) => {
                  const colorCode = formatColor(rgbArray);
                  const isDark = isDarkColor(rgbArray[0], rgbArray[1], rgbArray[2]);
                  const textColorClass = isDark ? "text-white" : "text-gray-900";
                  
                  return (
                    <button
                      key={index}
                      onClick={() => handleCopyColor(colorCode, index)}
                      className="relative group rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 min-h-[80px] sm:min-h-[100px] flex flex-col justify-end p-3 text-left focus:outline-none focus:ring-4 focus:ring-primary/40 border border-base-300"
                      style={{ backgroundColor: rgbToHex(rgbArray[0], rgbArray[1], rgbArray[2]) }}
                    >
                      <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      
                      <div className={`relative z-10 font-mono text-[10px] sm:text-xs md:text-sm font-bold tracking-tight ${textColorClass} flex items-center justify-between w-full`}>
                        <span className="truncate pr-1">{colorCode}</span>
                        <Copy size={14} className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      </div>

                      {copiedIndex === index && (
                        <div className="absolute inset-0 bg-success/90 backdrop-blur-sm flex items-center justify-center animate-in fade-in zoom-in-95 duration-200 z-20">
                          <span className="flex items-center gap-1.5 text-white font-bold text-xs sm:text-sm">
                            <CheckCircle2 size={16} /> Copied
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Developer Export Actions */}
              <div className="flex items-center justify-end mt-auto pt-4 border-t border-base-200 relative">
                <div className="relative w-full sm:w-auto">
                  <button 
                    onClick={() => setIsExportMenuOpen(!isExportMenuOpen)} disabled={!palette.length}
                    className={`btn btn-sm sm:btn-md w-full sm:w-auto rounded-xl border-none shadow-md transition-all font-bold disabled:opacity-50 ${exportMode ? "bg-success text-white shadow-success/20" : "bg-base-200 text-foreground hover:bg-primary hover:text-white"}`}
                  >
                    {exportMode ? <CheckCircle2 size={16} className="mr-1 sm:mr-2" /> : <Code size={16} className="mr-1 sm:mr-2" />}
                    {exportMode ? "Code Copied!" : "Export Palette"}
                    {!exportMode && <ChevronDown size={14} className="ml-1 opacity-70" />}
                  </button>

                  {/* Dropdown Menu */}
                  {isExportMenuOpen && (
                    <div className="absolute bottom-full right-0 mb-2 w-full sm:w-48 bg-base-100 rounded-xl shadow-xl border border-base-300 overflow-hidden z-50 animate-in fade-in zoom-in-95">
                      <button onClick={() => handleExport("css")} className="w-full text-left px-4 py-3 text-sm font-bold text-foreground hover:bg-base-200 transition-colors border-b border-base-200">
                        CSS Variables
                      </button>
                      <button onClick={() => handleExport("tailwind")} className="w-full text-left px-4 py-3 text-sm font-bold text-[#38BDF8] hover:bg-base-200 transition-colors">
                        Tailwind Config
                      </button>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        )}
        
        {/* Hidden File Input (Outside of conditional renders so it doesn't lose ref) */}
        <input 
          type="file" 
          ref={fileInputRef} 
          onClick={(e) => { e.target.value = null; }} 
          onChange={(e) => { if (e.target.files?.length) handleFileUpload(e.target.files[0]); }} 
          accept="image/*" 
          className="hidden" 
        />
      </div>

      {/* --- Full-Screen Lightbox & Eyedropper --- */}
      {isLightboxOpen && imageSrc && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8 animate-in fade-in duration-300">
          
          {/* Close Button */}
          <button 
            onClick={() => setIsLightboxOpen(false)} 
            className="absolute top-4 right-4 sm:top-8 sm:right-8 btn btn-circle btn-sm sm:btn-md bg-white/10 hover:bg-error border-none text-white transition-colors z-[110]"
          >
            <X size={20} />
          </button>

          <div className="relative max-w-full max-h-full flex flex-col items-center justify-center h-full w-full">
            {/* The Image at Natural Scale (contained) */}
            <img 
              src={imageSrc} 
              alt="Full size for picking" 
              className="max-w-[95vw] max-h-[80vh] object-contain rounded-xl shadow-2xl" 
            />

            {/* Float Action Button */}
            {isEyedropperSupported ? (
              <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2">
                <button 
                  onClick={handleEyeDropper} 
                  className="btn btn-md sm:btn-lg bg-primary hover:bg-primary/90 text-white border-none shadow-2xl shadow-primary/50 rounded-full px-8 sm:px-12 font-bold animate-bounce"
                >
                  <Pipette size={24} className="mr-2" /> Activate Eyedropper
                </button>
              </div>
            ) : (
              <div className="absolute bottom-4 sm:bottom-8 bg-error/90 backdrop-blur-sm text-white px-6 py-3 rounded-full font-bold shadow-2xl text-sm text-center">
                Your browser does not support the EyeDropper API.<br/>Please use Google Chrome or Microsoft Edge.
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}