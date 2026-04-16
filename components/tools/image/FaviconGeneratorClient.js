"use client";

import React, { useState, useRef, useEffect } from "react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { 
  UploadCloud, Download, Settings2, Monitor, Smartphone, 
  Code2, Copy, CheckCircle2, Trash2, Package, Info, Image as ImageIcon, Smile, Type, Globe
} from "lucide-react";

export default function FaviconGeneratorClient() {
  // --- Core State ---
  const [genMode, setGenMode] = useState("image"); // 'image', 'emoji', 'text'
  const [imageSrc, setImageSrc] = useState(null);
  const [textVal, setTextVal] = useState("🚀");
  const [appName, setAppName] = useState("My Awesome App");
  const [isDragging, setIsDragging] = useState(false);
  
  // Styling State
  const [padding, setPadding] = useState(15); // 0 to 40 percent
  const [isTransparent, setIsTransparent] = useState(false);
  const [bgColor, setBgColor] = useState("#0A66C2");
  const [textColor, setTextColor] = useState("#FFFFFF");
  
  // UI State
  const [previewUrl, setPreviewUrl] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const fileInputRef = useRef(null);

  // --- Real-time Canvas Preview Engine ---
  useEffect(() => {
    generateCanvasPreview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [genMode, imageSrc, textVal, bgColor, textColor, padding, isTransparent]);

  const generateCanvasData = (size) => {
    return new Promise((resolve) => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");

      // 1. Draw Background
      if (!isTransparent) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, size, size);
      } else {
        ctx.clearRect(0, 0, size, size);
      }

      // 2. Calculate Padding
      const padPx = (size * padding) / 100;
      const drawSize = size - padPx * 2;

      if (genMode === "image" && imageSrc) {
        const img = new Image();
        img.src = imageSrc;
        img.onload = () => {
          const scale = Math.min(drawSize / img.width, drawSize / img.height);
          const w = img.width * scale;
          const h = img.height * scale;
          ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
          resolve(canvas);
        };
        img.onerror = () => resolve(canvas);
      } else if (genMode === "emoji" || genMode === "text") {
        ctx.fillStyle = textColor;
        let fontSize = drawSize * 0.75;
        // Scale down if multiple letters
        if (textVal.length > 1) fontSize = drawSize * (0.8 / textVal.length) * 1.4;
        
        ctx.font = `bold ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        // Magic offset to perfectly center text/emojis vertically
        ctx.fillText(textVal || (genMode === "emoji" ? "🚀" : "A"), size / 2, size / 2 + (fontSize * 0.05));
        resolve(canvas);
      } else {
        resolve(canvas);
      }
    });
  };

  const generateCanvasPreview = async () => {
    if (genMode === "image" && !imageSrc) {
      setPreviewUrl(null);
      return;
    }
    const canvas = await generateCanvasData(256); // 256 for crisp UI preview
    setPreviewUrl(canvas.toDataURL("image/png"));
  };

  // --- Handlers ---
  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
  const handleDrop = (e) => {
    e.preventDefault(); setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) loadFile(e.dataTransfer.files[0]);
  };
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) loadFile(e.target.files[0]);
  };

  const loadFile = (file) => {
    if (!file.type.startsWith("image/")) { alert("Please upload a valid PNG, JPG, or SVG."); return; }
    if (imageSrc) URL.revokeObjectURL(imageSrc);
    setImageSrc(URL.createObjectURL(file));
    setGenMode("image");
    setIsTransparent(true); // Default images to transparent
  };

  const removeImage = () => {
    if (imageSrc) URL.revokeObjectURL(imageSrc);
    setImageSrc(null); setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // --- Zip Generation ---
  const generateZip = async () => {
    if (genMode === "image" && !imageSrc) return;
    setIsGenerating(true);

    try {
      const zip = new JSZip();
      const sizes = [
        { name: "favicon-16x16.png", size: 16 },
        { name: "favicon-32x32.png", size: 32 },
        { name: "apple-touch-icon.png", size: 180 },
        { name: "android-chrome-192x192.png", size: 192 },
        { name: "android-chrome-512x512.png", size: 512 }
      ];

      for (const s of sizes) {
        const canvas = await generateCanvasData(s.size);
        const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
        zip.file(s.name, blob);
      }

      // Generate site.webmanifest
      const manifest = {
        name: appName || "My App",
        short_name: appName ? appName.substring(0, 12) : "App",
        icons: [
          { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
          { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" }
        ],
        theme_color: isTransparent ? "#ffffff" : bgColor,
        background_color: isTransparent ? "#ffffff" : bgColor,
        display: "standalone"
      };

      zip.file("site.webmanifest", JSON.stringify(manifest, null, 2));

      const zipBlob = await zip.generateAsync({ type: "blob" });
      saveAs(zipBlob, "favicon_package.zip");
    } catch (error) {
      console.error("Failed to generate zip:", error);
      alert("An error occurred while generating the package.");
    } finally {
      setIsGenerating(false);
    }
  };

  const htmlSnippet = `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(htmlSnippet);
      setCopied(true); setTimeout(() => setCopied(false), 2000);
    } catch (err) {}
  };

  return (
    <div className="max-w-7xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 mb-6 sm:mb-8 border-b border-base-200 pb-6 sm:pb-8">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-3 sm:p-4 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm shrink-0">
            <Package size={28} className="sm:w-8 sm:h-8" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight leading-tight">
              Favicon Generator <span className="text-primary text-lg sm:text-2xl">PRO</span>
            </h2>
            <p className="text-[10px] sm:text-xs md:text-sm text-foreground/60 font-medium mt-1">
              Design and export modern web icons from an image, emoji, or text.
            </p>
          </div>
        </div>
      </div>

      {/* WORKSPACE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* --- LEFT PANE: UPLOAD & ADJUSTMENTS --- */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          <div className="bg-base-200/30 p-4 sm:p-5 rounded-[1.5rem] border border-base-300 shadow-sm flex flex-col gap-5">
            
            {/* Mode Tabs */}
            <div className="flex bg-base-100 p-1 rounded-xl border border-base-300 shadow-inner">
              <button onClick={() => { setGenMode('image'); setIsTransparent(true); setPadding(0); }} className={`flex-1 py-2.5 rounded-lg text-[10px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${genMode === 'image' ? 'bg-primary text-primary-content shadow-md scale-[1.02]' : 'text-foreground/60 hover:text-foreground'}`}><ImageIcon size={14}/> Image</button>
              <button onClick={() => { setGenMode('emoji'); setTextVal('🚀'); setIsTransparent(false); setPadding(15); }} className={`flex-1 py-2.5 rounded-lg text-[10px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${genMode === 'emoji' ? 'bg-primary text-primary-content shadow-md scale-[1.02]' : 'text-foreground/60 hover:text-foreground'}`}><Smile size={14}/> Emoji</button>
              <button onClick={() => { setGenMode('text'); setTextVal('Ac'); setIsTransparent(false); setPadding(15); }} className={`flex-1 py-2.5 rounded-lg text-[10px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${genMode === 'text' ? 'bg-primary text-primary-content shadow-md scale-[1.02]' : 'text-foreground/60 hover:text-foreground'}`}><Type size={14}/> Text</button>
            </div>

            {/* Input Areas based on Mode */}
            {genMode === 'image' && (
              <div className="flex flex-col gap-2 animate-in fade-in">
                {!imageSrc ? (
                  <div 
                    className={`flex flex-col items-center justify-center w-full aspect-square max-h-[250px] rounded-2xl border-2 border-dashed transition-all duration-300 ease-out bg-base-100 ${isDragging ? "border-primary bg-primary/5 scale-[1.02]" : "border-base-300 hover:border-primary/50"}`}
                    onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}
                  >
                    <UploadCloud size={28} className={isDragging ? "text-primary animate-bounce" : "text-foreground/40"} />
                    <p className="text-[10px] text-foreground/50 font-medium mt-3 mb-4 px-4 text-center">Drag & Drop Image (PNG/SVG)</p>
                    <label className="cursor-pointer">
                      <input type="file" accept="image/png, image/jpeg, image/svg+xml" onChange={handleFileChange} className="hidden" ref={fileInputRef} />
                      <span className="btn btn-sm bg-primary hover:bg-primary/90 text-primary-content border-none rounded-lg px-6 font-bold shadow-sm">Browse</span>
                    </label>
                  </div>
                ) : (
                  <div className="flex items-center justify-between bg-success/10 border border-success/30 p-3 rounded-xl">
                    <span className="text-xs font-bold text-success flex items-center gap-2"><CheckCircle2 size={16}/> Image Loaded</span>
                    <button onClick={removeImage} className="btn btn-xs bg-base-100 hover:bg-error/10 text-foreground/60 hover:text-error border-base-300"><Trash2 size={12}/> Clear</button>
                  </div>
                )}
              </div>
            )}

            {genMode === 'emoji' && (
              <div className="flex flex-col gap-1.5 animate-in fade-in">
                <label className="text-[10px] font-bold text-foreground/70 uppercase ml-1">Type an Emoji</label>
                <input 
                  type="text" value={textVal} onChange={(e) => setTextVal(e.target.value)} maxLength={2}
                  className="w-full bg-base-100 border border-base-300 rounded-xl py-4 px-4 text-2xl text-center font-medium outline-none focus:border-primary shadow-inner"
                />
              </div>
            )}

            {genMode === 'text' && (
              <div className="flex flex-col gap-1.5 animate-in fade-in">
                <label className="text-[10px] font-bold text-foreground/70 uppercase ml-1">Type 1-2 Letters</label>
                <div className="flex items-center gap-3">
                  <input 
                    type="text" value={textVal} onChange={(e) => setTextVal(e.target.value.substring(0,2))}
                    className="w-full bg-base-100 border border-base-300 rounded-xl py-4 px-4 text-2xl text-center font-bold text-foreground outline-none focus:border-primary shadow-inner uppercase"
                  />
                  <div className="flex flex-col gap-1 w-24 shrink-0">
                    <label className="text-[10px] font-bold text-foreground/70 uppercase">Text Color</label>
                    <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="w-full h-10 rounded-lg border-2 border-base-300 cursor-pointer overflow-hidden bg-transparent" />
                  </div>
                </div>
              </div>
            )}

            {/* Global Settings */}
            <div className="flex flex-col gap-5 border-t border-base-300/50 pt-5">
              
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-foreground/70 uppercase ml-1 flex items-center gap-1.5"><Smartphone size={14} className="text-primary"/> App Name (PWA)</label>
                <input 
                  type="text" value={appName} onChange={(e) => setAppName(e.target.value)}
                  className="w-full bg-base-100 border border-base-300 rounded-xl py-2.5 px-4 text-xs font-bold text-foreground outline-none focus:border-primary shadow-inner"
                  placeholder="My Awesome App"
                />
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between text-[10px] sm:text-xs font-bold text-foreground/70 uppercase tracking-wider">
                  <span>Padding Scale</span>
                  <span className="text-foreground/50">{padding}%</span>
                </div>
                <input 
                  type="range" value={padding} min={0} max={40} step={1} 
                  onChange={(e) => setPadding(Number(e.target.value))} 
                  className="w-full h-2 bg-base-300 rounded-lg appearance-none cursor-pointer accent-primary" 
                />
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] sm:text-xs font-bold text-foreground/70 uppercase tracking-wider">Background</span>
                  <button onClick={() => setIsTransparent(!isTransparent)} className={`w-10 h-5 rounded-full transition-colors relative flex items-center px-0.5 shrink-0 ${!isTransparent ? 'bg-primary' : 'bg-base-300'}`}>
                    <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${!isTransparent ? 'translate-x-5' : 'translate-x-0'}`}></div>
                  </button>
                </div>
                
                {!isTransparent && (
                  <div className="flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                    <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="w-10 h-10 rounded-lg border-2 border-base-300 cursor-pointer overflow-hidden bg-transparent shrink-0" />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-foreground">Solid Fill</span>
                      <span className="text-[10px] font-mono text-foreground/50 uppercase">{bgColor}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* --- RIGHT PANE: LIVE PREVIEWS & EXPORT --- */}
        <div className="lg:col-span-7 flex flex-col gap-6 lg:sticky lg:top-8 h-fit">
          
          <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-2">
            <Monitor size={16} className="text-primary"/> Live Real-Time Previews
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* 1. Chrome Tab Preview */}
            <div className="bg-base-200/50 border border-base-300 rounded-[1.5rem] p-4 flex flex-col gap-4 shadow-sm relative overflow-hidden">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-foreground/50 flex items-center gap-1.5"><Monitor size={12}/> Browser Tab</h4>
              <div className="bg-[#DEE1E6] rounded-t-xl pt-2 px-2 flex items-end w-full h-[50px] border border-gray-300 shadow-inner overflow-hidden">
                <div className="bg-white h-[36px] min-w-[160px] max-w-full rounded-t-lg flex items-center px-3 gap-2 shadow-sm border-x border-t border-gray-200 relative z-10 before:content-[''] before:absolute before:bottom-0 before:-left-2 before:w-2 before:h-2 before:bg-transparent before:shadow-[2px_2px_0_0_#ffffff] before:rounded-br-lg after:content-[''] after:absolute after:bottom-0 after:-right-2 after:w-2 after:h-2 after:bg-transparent after:shadow-[-2px_2px_0_0_#ffffff] after:rounded-bl-lg">
                  {previewUrl ? (
                    <img src={previewUrl} alt="Favicon" className="w-4 h-4 object-contain rounded-[2px]" />
                  ) : (
                    <div className="w-4 h-4 bg-gray-300 rounded-full animate-pulse shrink-0"></div>
                  )}
                  <span className="text-xs text-[#3C4043] truncate font-medium">{appName || "My Site"}</span>
                </div>
              </div>
            </div>

            {/* 2. iOS App Icon Preview */}
            <div className="bg-base-200/50 border border-base-300 rounded-[1.5rem] p-4 flex flex-col gap-4 shadow-sm items-center justify-center relative overflow-hidden">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-foreground/50 flex items-center gap-1.5 absolute top-4 left-4"><Smartphone size={12}/> iOS Home Screen</h4>
              <div className="mt-8 flex flex-col items-center gap-2">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-[22%] shadow-md flex items-center justify-center overflow-hidden border border-gray-200">
                   {previewUrl ? (
                    <img src={previewUrl} alt="App Icon" className="w-full h-full object-contain" />
                  ) : (
                    <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse"></div>
                  )}
                </div>
                <span className="text-[11px] font-medium text-foreground tracking-tight">{appName ? appName.substring(0, 12) : "App"}</span>
              </div>
            </div>

            {/* 3. Google Search Preview (Full Width) */}
            <div className="sm:col-span-2 bg-base-200/50 border border-base-300 rounded-[1.5rem] p-4 sm:p-6 flex flex-col gap-4 shadow-sm relative overflow-hidden">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-foreground/50 flex items-center gap-1.5 mb-2"><Globe size={12}/> Google Search Result</h4>
              <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm flex flex-col max-w-[500px]">
                <div className="flex items-center gap-3 mb-1.5">
                  <div className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden shrink-0 border border-gray-200">
                     {previewUrl ? (
                      <img src={previewUrl} alt="Search Icon" className="w-full h-full object-contain p-[2px]" />
                    ) : (
                      <Globe size={14} className="text-gray-400"/>
                    )}
                  </div>
                  <div className="flex flex-col leading-tight">
                    <span className="text-[14px] text-[#202124] font-normal">{appName || "Your Brand"}</span>
                    <span className="text-[12px] text-[#4d5156]">yoursite.com</span>
                  </div>
                </div>
                <h3 className="text-[18px] text-[#1a0dab] font-normal hover:underline cursor-pointer leading-snug">Welcome to {appName || "My Site"}</h3>
              </div>
            </div>

          </div>

          {/* EXPORT DASHBOARD */}
          <div className="mt-2 bg-[#0F172A] rounded-[1.5rem] border border-gray-800 shadow-xl overflow-hidden flex flex-col">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-black/40 border-b border-gray-800 p-4 gap-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5"><Code2 size={14} className="text-emerald-400"/> HTML Tags</span>
              <button onClick={copyToClipboard} className="w-full sm:w-auto btn btn-sm bg-gray-800 hover:bg-gray-700 text-white border-gray-700 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5">
                {copied ? <CheckCircle2 size={14} className="text-emerald-400"/> : <Copy size={14}/>} {copied ? "Copied!" : "Copy Code"}
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-x-auto custom-scrollbar">
              <pre className="text-[11px] sm:text-xs font-mono text-emerald-400 leading-relaxed whitespace-pre-wrap"><code>{htmlSnippet}</code></pre>
            </div>
            
            <div className="p-4 sm:p-6 border-t border-gray-800 bg-gray-900/50">
              <button 
                onClick={generateZip}
                disabled={(!imageSrc && genMode === "image") || isGenerating}
                className="w-full btn bg-primary hover:bg-primary/90 text-primary-content border-none h-auto py-4 rounded-xl font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-95"
              >
                {isGenerating ? (
                   <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Packaging Assets...</>
                ) : (
                   <><Download size={20} /> Download .ZIP Package</>
                )}
              </button>
              <p className="text-[10px] text-center text-gray-500 mt-3 font-medium">Includes favicon-16, 32, apple-touch, android 192, 512, and site.webmanifest.</p>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}