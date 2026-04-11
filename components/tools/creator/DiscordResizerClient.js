"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import Cropper from "react-easy-crop";
import { 
  UploadCloud, Image as ImageIcon, Monitor, LayoutTemplate, 
  Download, RefreshCw, AlertTriangle, ZoomIn, ZoomOut, Hash, 
  MessageSquare, Mic, ChevronDown, Info, Plus, Settings2, 
  Type, FileImage, Smile, ShieldAlert, Sticker
} from "lucide-react";

// --- Discord Asset Specifications ---
const ASSET_TYPES = [
  { id: "icon", label: "Server Icon", icon: <ImageIcon size={14} />, aspect: 1 / 1, width: 512, height: 512, minRecWidth: 512 },
  { id: "banner", label: "Server Banner", icon: <LayoutTemplate size={14} />, aspect: 16 / 9, width: 960, height: 540, minRecWidth: 960 },
  { id: "splash", label: "Invite Splash", icon: <Monitor size={14} />, aspect: 16 / 9, width: 1920, height: 1080, minRecWidth: 1920 },
  { id: "emoji", label: "Custom Emoji", icon: <Smile size={14} />, aspect: 1 / 1, width: 128, height: 128, minRecWidth: 128 },
  { id: "sticker", label: "Server Sticker", icon: <Sticker size={14} />, aspect: 1 / 1, width: 320, height: 320, minRecWidth: 320 },
  { id: "role", label: "Role Icon", icon: <ShieldAlert size={14} />, aspect: 1 / 1, width: 64, height: 64, minRecWidth: 64 },
];

// --- Canvas Cropping Engine (Pure HTML5) ---
const createImage = (url) =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener("load", () => resolve(image));
    image.addEventListener("error", (error) => reject(error));
    image.setAttribute("crossOrigin", "anonymous"); 
    image.src = url;
  });

function getRadianAngle(degreeValue) { return (degreeValue * Math.PI) / 180; }

function rotateSize(width, height, rotation) {
  const rotRad = getRadianAngle(rotation);
  return {
    width: Math.abs(Math.cos(rotRad) * width) + Math.abs(Math.sin(rotRad) * height),
    height: Math.abs(Math.sin(rotRad) * width) + Math.abs(Math.cos(rotRad) * height),
  };
}

async function getCroppedImg(
  imageSrc, pixelCrop, targetWidth, targetHeight, format = "png", quality = 1.0, rotation = 0, flip = { horizontal: false, vertical: false }
) {
  const image = await createImage(imageSrc);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const rotRad = getRadianAngle(rotation);
  const { width: bBoxWidth, height: bBoxHeight } = rotateSize(image.width, image.height, rotation);

  canvas.width = bBoxWidth;
  canvas.height = bBoxHeight;
  ctx.translate(bBoxWidth / 2, bBoxHeight / 2);
  ctx.rotate(rotRad);
  ctx.scale(flip.horizontal ? -1 : 1, flip.vertical ? -1 : 1);
  ctx.translate(-image.width / 2, -image.height / 2);
  ctx.drawImage(image, 0, 0);

  const croppedCanvas = document.createElement("canvas");
  const croppedCtx = croppedCanvas.getContext("2d");
  if (!croppedCtx) return null;

  croppedCanvas.width = targetWidth;
  croppedCanvas.height = targetHeight;

  if (format === "jpeg") {
    croppedCtx.fillStyle = "#313338"; // Discord Dark Background
    croppedCtx.fillRect(0, 0, targetWidth, targetHeight);
  }

  croppedCtx.drawImage(canvas, pixelCrop.x, pixelCrop.y, pixelCrop.width, pixelCrop.height, 0, 0, targetWidth, targetHeight);

  return new Promise((resolve) => {
    croppedCanvas.toBlob((file) => {
      resolve(URL.createObjectURL(file));
    }, `image/${format}`, quality);
  });
}

// --- Main Component ---
export default function DiscordResizerClient() {
  const [activeAsset, setActiveAsset] = useState(ASSET_TYPES[0]);
  
  // Image State
  const [imageSrc, setImageSrc] = useState(null);
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });
  const [isDragging, setIsDragging] = useState(false);
  
  // Cropper State
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [livePreviewUrl, setLivePreviewUrl] = useState(null);

  // Customization State
  const [serverName, setServerName] = useState("My Awesome Server");
  const [exportFormat, setExportFormat] = useState("png");
  const [exportQuality, setExportQuality] = useState(0.9);

  // --- Handlers ---
  const handleFileChange = async (e) => { if (e.target.files?.length > 0) await loadFile(e.target.files[0]); };
  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
  const handleDrop = async (e) => {
    e.preventDefault(); setIsDragging(false);
    if (e.dataTransfer.files?.length > 0) await loadFile(e.dataTransfer.files[0]);
  };

  const loadFile = async (file) => {
    if (!file.type.startsWith("image/")) { alert("Please upload an image file."); return; }
    let reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setImageSrc(reader.result);
      const img = new Image();
      img.onload = () => setImageDimensions({ width: img.width, height: img.height });
      img.src = reader.result;
    };
  };

  const onCropComplete = useCallback(async (croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
    try {
      const preview = await getCroppedImg(imageSrc, croppedAreaPixels, activeAsset.width / 2, activeAsset.height / 2, "webp", 0.7);
      setLivePreviewUrl(preview);
    } catch (e) {}
  }, [imageSrc, activeAsset]);

  const handleDownload = async () => {
    if (!imageSrc || !croppedAreaPixels) return;
    try {
      const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels, activeAsset.width, activeAsset.height, exportFormat, exportQuality);
      const link = document.createElement("a");
      link.href = croppedImage;
      link.download = `discord_${activeAsset.id}_${activeAsset.width}x${activeAsset.height}.${exportFormat === 'jpeg' ? 'jpg' : exportFormat}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      alert("Failed to process image.");
    }
  };

  const handleReset = () => {
    setImageSrc(null); setLivePreviewUrl(null); setCrop({ x: 0, y: 0 }); setZoom(1); setImageDimensions({ width: 0, height: 0 });
  };

  const handleAssetChange = (asset) => {
    setActiveAsset(asset); setCrop({ x: 0, y: 0 }); setZoom(1);
  };

  const showResolutionWarning = imageSrc && imageDimensions.width > 0 && imageDimensions.width < activeAsset.minRecWidth;

  return (
    <div className="max-w-7xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* --- HEADER & ASSET SELECTOR --- */}
      <div className="flex flex-col gap-6 mb-8 border-b border-base-200 pb-6 sm:pb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="p-3 sm:p-4 bg-[#5865F2]/10 text-[#5865F2] rounded-xl sm:rounded-2xl shadow-sm shrink-0">
              <ImageIcon size={28} className="sm:w-8 sm:h-8" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight leading-tight">
                Discord Asset Resizer <span className="text-[#5865F2] text-lg sm:text-2xl">PRO</span>
              </h2>
              <p className="text-[10px] sm:text-xs md:text-sm text-foreground/60 font-medium mt-1">
                Crop and compress all community assets to exact Discord requirements.
              </p>
            </div>
          </div>
          
          {imageSrc && (
            <button 
              onClick={handleReset}
              className="w-full sm:w-auto px-4 py-2 text-xs font-bold text-foreground/60 hover:text-error hover:bg-error/10 rounded-xl transition-colors flex items-center justify-center gap-1.5 border border-base-300 hover:border-error/30 shadow-sm"
            >
              <RefreshCw size={14} /> Start Over
            </button>
          )}
        </div>

        {/* Asset Tabs */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/50 pl-1">Select Target Asset</span>
          <div className="flex overflow-x-auto custom-scrollbar pb-2 gap-2 w-full p-1.5 bg-base-200/50 rounded-2xl border border-base-300 shadow-inner">
            {ASSET_TYPES.map((asset) => {
              const isActive = activeAsset.id === asset.id;
              return (
                <button 
                  key={asset.id} onClick={() => handleAssetChange(asset)}
                  className={`
                    flex-1 flex flex-col items-center sm:items-start text-left gap-1.5 whitespace-nowrap px-4 py-3 rounded-[1rem] transition-all
                    ${isActive ? "bg-white text-[#5865F2] shadow-md border border-[#5865F2]/30 scale-[1.02]" : "bg-transparent text-foreground/60 hover:bg-base-200 hover:text-foreground border border-transparent"}
                  `}
                >
                  <div className="flex items-center gap-1.5 font-bold text-xs sm:text-sm">
                    {asset.icon} {asset.label}
                  </div>
                  <div className={`text-[9px] sm:text-[10px] font-mono ${isActive ? "text-[#5865F2]/70" : "text-foreground/40"}`}>
                    {asset.width}x{asset.height} px
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* --- WORKSPACE GRID --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* LEFT PANE: CROPPER / UPLOADER */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-2">
              <UploadCloud size={16} className="text-[#5865F2]"/> Studio Canvas
            </h3>
            <span className="text-[10px] font-mono bg-base-200 text-foreground/60 px-2 py-0.5 rounded-md border border-base-300">
              Target: {activeAsset.aspect === 1 ? "1:1 Square" : "16:9 Widescreen"}
            </span>
          </div>

          {!imageSrc ? (
            <div 
              className={`flex flex-col items-center justify-center w-full aspect-video sm:aspect-[4/3] rounded-[2rem] border-2 border-dashed transition-all duration-300 ease-out bg-base-200/30 ${isDragging ? "border-[#5865F2] bg-[#5865F2]/5 scale-[1.02]" : "border-base-300 hover:border-primary/50 hover:bg-base-200/60"}`}
              onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-base-100 rounded-full flex items-center justify-center mb-4 sm:mb-6 shadow-sm border border-base-200">
                <UploadCloud size={32} className={isDragging ? "text-[#5865F2] animate-bounce" : "text-foreground/40"} />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-foreground mb-2 text-center px-4">
                Drag & Drop Image Here
              </h3>
              <p className="text-xs sm:text-sm text-foreground/50 font-medium mb-6 sm:mb-8 text-center px-4 max-w-sm">
                Supports JPG, PNG, WEBP. We resize and compress it perfectly for Discord limits locally in your browser.
              </p>
              <label className="cursor-pointer">
                <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                <span className="btn bg-[#5865F2] hover:bg-[#4752C4] text-white border-none rounded-xl px-8 py-3 text-sm font-bold shadow-md shadow-[#5865F2]/20 transition-transform active:scale-95">
                  Browse Files
                </span>
              </label>
            </div>
          ) : (
            <div className="flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-300">
              <div className="relative w-full aspect-video sm:aspect-[4/3] rounded-[2rem] overflow-hidden bg-[#0F172A] border border-gray-800 shadow-inner group">
                <Cropper
                  image={imageSrc}
                  crop={crop}
                  zoom={zoom}
                  aspect={activeAsset.aspect}
                  onCropChange={setCrop}
                  onCropComplete={onCropComplete}
                  onZoomChange={setZoom}
                  showGrid={true}
                  classes={{
                    containerClassName: "w-full h-full",
                    cropAreaClassName: `border-2 border-white/50 shadow-[0_0_0_9999em_rgba(0,0,0,0.6)] ${activeAsset.aspect === 1 && activeAsset.id !== 'sticker' ? 'rounded-full' : 'rounded-lg'}`,
                  }}
                />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white/80 text-[10px] font-bold px-3 py-1.5 rounded-lg border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center gap-1.5">
                  <ImageIcon size={12}/> Drag to pan
                </div>
              </div>

              <div className="bg-base-200/50 p-4 sm:p-5 rounded-2xl border border-base-300 flex items-center gap-4 shadow-sm">
                <ZoomOut size={18} className="text-foreground/40 shrink-0" />
                <input type="range" value={zoom} min={1} max={3} step={0.01} onChange={(e) => setZoom(Number(e.target.value))} className="w-full h-2 bg-base-300 rounded-lg appearance-none cursor-pointer accent-[#5865F2]" />
                <ZoomIn size={18} className="text-foreground/40 shrink-0" />
              </div>

              {showResolutionWarning && (
                <div className="bg-warning/10 border border-warning/30 p-3.5 rounded-xl flex items-start gap-3 mt-1 shadow-inner">
                  <AlertTriangle size={18} className="text-warning shrink-0 mt-0.5" />
                  <p className="text-[10px] sm:text-xs font-medium text-foreground/80 leading-relaxed">
                    <strong>Low Resolution Detected:</strong> Original image is only {imageDimensions.width}px wide. Discord recommends {activeAsset.minRecWidth}px for a {activeAsset.label}.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT PANE: LIVE PREVIEW & EXPORT */}
        <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6 lg:sticky lg:top-8 h-fit">
          
          <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-2">
            <Monitor size={16} className="text-[#5865F2]"/> Discord UI Preview
          </h3>

          <div className="p-1 rounded-[1.5rem] bg-gradient-to-b from-base-200 to-base-300 border border-base-300 shadow-sm relative overflow-hidden">
            <div className="bg-[#313338] w-full rounded-[1.25rem] overflow-hidden flex flex-col min-h-[300px] border border-[#1E1F22] shadow-inner relative">
              
              {/* MOCK UI: SERVER ICON */}
              {activeAsset.id === 'icon' && (
                <div className="flex w-full h-full p-4 gap-4">
                  <div className="w-[72px] bg-[#1E1F22] rounded-[1rem] flex flex-col items-center py-3 gap-2 shrink-0 shadow-inner border border-white/5">
                    <div className="w-12 h-12 bg-[#5865F2] rounded-2xl flex items-center justify-center text-white shadow-sm"><ImageIcon size={24}/></div>
                    <div className="w-8 h-1 bg-[#313338] rounded-full my-1"></div>
                    <div className="relative group cursor-pointer flex items-center justify-center w-full">
                      <div className="absolute -left-3 w-1 h-10 bg-white rounded-r-lg opacity-100 transition-all"></div>
                      <div className={`w-12 h-12 rounded-[16px] overflow-hidden bg-[#313338] border border-white/10 shadow-lg hover:rounded-2xl transition-all duration-200 ${!livePreviewUrl ? 'animate-pulse' : ''}`}>
                        {livePreviewUrl ? <img src={livePreviewUrl} alt="Preview" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-white/20"><ImageIcon size={20}/></div>}
                      </div>
                    </div>
                    <div className="w-12 h-12 bg-[#313338] rounded-full flex items-center justify-center text-white/20 mt-1 hover:rounded-2xl hover:bg-[#5865F2] hover:text-white transition-all"><Plus size={24}/></div>
                  </div>
                  <div className="flex-1 bg-[#2B2D31] rounded-[1rem] p-4 flex flex-col gap-3 shadow-inner border border-white/5">
                    <div className="h-6 w-3/4 bg-[#1E1F22] rounded-md mb-2"></div>
                    <div className="h-4 w-1/2 bg-[#1E1F22] rounded-md"></div>
                    <div className="h-4 w-2/3 bg-[#1E1F22] rounded-md"></div>
                    <div className="h-4 w-full bg-[#1E1F22] rounded-md mt-auto"></div>
                  </div>
                </div>
              )}

              {/* MOCK UI: SERVER BANNER */}
              {activeAsset.id === 'banner' && (
                <div className="flex w-full h-full bg-[#313338]">
                  <div className="w-[72px] bg-[#1E1F22] shrink-0 border-r border-[#1E1F22]"></div>
                  <div className="w-64 bg-[#2B2D31] flex flex-col shrink-0 border-r border-[#1E1F22]">
                    <div className="relative w-full aspect-[16/9] bg-[#1E1F22] overflow-hidden shadow-md">
                      {livePreviewUrl ? <img src={livePreviewUrl} alt="Preview" className="w-full h-full object-cover" /> : <div className="w-full h-full flex flex-col items-center justify-center text-white/20 animate-pulse"><LayoutTemplate size={24}/></div>}
                      <div className="absolute top-0 left-0 w-full p-4 bg-gradient-to-b from-black/80 via-black/30 to-transparent">
                        <div className="flex items-center justify-between text-white font-bold text-sm drop-shadow-md">
                          <span className="truncate max-w-[150px]">{serverName || "Server Name"}</span>
                          <ChevronDown size={16} className="opacity-80"/>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 flex flex-col gap-1.5 mt-2">
                      <div className="flex items-center gap-2 text-[#80848E] px-2 py-1.5 hover:bg-[#3F4147] hover:text-gray-200 rounded-md cursor-pointer"><Hash size={16}/><span className="text-xs font-medium">general</span></div>
                      <div className="flex items-center gap-2 text-white bg-[#3F4147] px-2 py-1.5 rounded-md cursor-pointer"><Hash size={16}/><span className="text-xs font-medium">announcements</span></div>
                    </div>
                  </div>
                  <div className="flex-1 bg-[#313338] p-4 flex flex-col justify-end"><div className="h-10 w-full bg-[#383A40] rounded-lg"></div></div>
                </div>
              )}

              {/* MOCK UI: SPLASH */}
              {activeAsset.id === 'splash' && (
                <div className="flex flex-col items-center justify-center w-full h-full min-h-[350px] bg-[#1E1F22] relative overflow-hidden p-6">
                  <div className="absolute inset-0 z-0">
                    {livePreviewUrl ? <img src={livePreviewUrl} alt="Preview" className="w-full h-full object-cover blur-sm opacity-50 scale-110" /> : <div className="w-full h-full bg-[#1E1F22]"></div>}
                  </div>
                  <div className="relative z-10 w-full max-w-[320px] bg-[#313338] rounded-xl overflow-hidden shadow-2xl flex flex-col border border-white/5">
                     <div className="w-full aspect-[16/9] bg-[#1E1F22] relative border-b border-black/20">
                       {livePreviewUrl ? <img src={livePreviewUrl} alt="Preview" className="w-full h-full object-cover" /> : <div className="w-full h-full flex flex-col items-center justify-center text-white/20 animate-pulse"><Monitor size={24}/></div>}
                     </div>
                     <div className="p-4 flex flex-col items-center relative">
                        <div className="w-16 h-16 bg-[#2B2D31] rounded-2xl border-4 border-[#313338] absolute -top-10 shadow-sm flex items-center justify-center text-white font-bold text-xl">
                          {serverName ? serverName.charAt(0).toUpperCase() : "M"}
                        </div>
                        <div className="mt-6 text-center">
                          <p className="text-[#B5BAC1] text-xs font-bold uppercase mb-1">You&apos;ve been invited to join</p>
                          <h4 className="text-white font-extrabold text-lg mb-2 truncate max-w-[200px]">{serverName || "Server Name"}</h4>
                        </div>
                        <button className="w-full mt-4 bg-[#5865F2] hover:bg-[#4752C4] text-white font-medium py-2 rounded-sm transition-colors text-sm shadow-sm">Accept Invite</button>
                     </div>
                  </div>
                </div>
              )}

              {/* MOCK UI: EMOJI */}
              {activeAsset.id === 'emoji' && (
                <div className="flex w-full h-full bg-[#313338] flex-col p-6 gap-6 justify-center">
                  <div className="flex items-start gap-4">
                     <div className="w-10 h-10 rounded-full bg-green-600 shrink-0"></div>
                     <div className="flex flex-col">
                       <span className="text-white font-bold text-sm">GamerPro123 <span className="text-[#80848E] text-xs font-normal ml-1">Today at 4:20 PM</span></span>
                       <span className="text-[#DBDEE1] text-sm flex items-center gap-1.5 mt-0.5">
                         This is literally the best tool ever! 
                         {livePreviewUrl ? <img src={livePreviewUrl} alt="emoji" className="w-5 h-5 object-cover" /> : <div className="w-5 h-5 bg-gray-600 rounded-sm"></div>}
                       </span>
                     </div>
                  </div>
                </div>
              )}

              {/* MOCK UI: STICKER */}
              {activeAsset.id === 'sticker' && (
                <div className="flex w-full h-full bg-[#313338] flex-col p-6 gap-6 justify-center">
                  <div className="flex items-start gap-4">
                     <div className="w-10 h-10 rounded-full bg-pink-600 shrink-0"></div>
                     <div className="flex flex-col">
                       <span className="text-white font-bold text-sm mb-1">MemeLord <span className="text-[#80848E] text-xs font-normal ml-1">Today at 4:20 PM</span></span>
                       {livePreviewUrl ? <img src={livePreviewUrl} alt="sticker" className="w-32 h-32 object-cover rounded-md" /> : <div className="w-32 h-32 bg-gray-600 rounded-md"></div>}
                     </div>
                  </div>
                </div>
              )}

              {/* MOCK UI: ROLE ICON */}
              {activeAsset.id === 'role' && (
                <div className="flex w-full h-full bg-[#313338] flex-col p-6 gap-6 justify-center">
                  <div className="flex items-start gap-4">
                     <div className="w-10 h-10 rounded-full bg-indigo-500 shrink-0"></div>
                     <div className="flex flex-col">
                       <div className="flex items-center gap-2">
                         <span className="text-white font-bold text-sm">ServerOwner</span>
                         <div className="flex items-center gap-1 bg-[#2B2D31] border border-[#1E1F22] rounded px-1.5 py-0.5 shadow-sm">
                           {livePreviewUrl ? <img src={livePreviewUrl} alt="role" className="w-4 h-4 object-cover rounded-full" /> : <div className="w-4 h-4 bg-gray-600 rounded-full"></div>}
                           <span className="text-[#00A8FC] text-[10px] font-bold uppercase tracking-wider">Admin</span>
                         </div>
                       </div>
                       <span className="text-[#DBDEE1] text-sm mt-0.5">Please check the announcements channel!</span>
                     </div>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Configuration & Export Container */}
          <div className="bg-base-200/40 p-5 rounded-[1.5rem] border border-base-300 shadow-sm flex flex-col gap-4 mt-1">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-foreground/50 flex items-center gap-1.5"><Settings2 size={14}/> Export Settings</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-foreground/70 uppercase">Format</label>
                <div className="relative">
                  <FileImage size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none" />
                  <select 
                    value={exportFormat} onChange={(e) => setExportFormat(e.target.value)}
                    className="w-full bg-base-100 border border-base-300 rounded-xl py-2.5 pl-9 pr-3 text-xs font-bold text-foreground outline-none focus:border-primary shadow-inner cursor-pointer"
                  >
                    <option value="png">PNG (Highest Quality)</option>
                    <option value="webp">WebP (Best Compression)</option>
                    <option value="jpeg">JPEG (Solid Background)</option>
                  </select>
                </div>
              </div>
              
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-foreground/70 uppercase flex justify-between">
                  <span>Quality</span>
                  <span>{Math.round(exportQuality * 100)}%</span>
                </label>
                <input
                  type="range" value={exportQuality} min={0.1} max={1.0} step={0.1}
                  disabled={exportFormat === 'png'}
                  onChange={(e) => setExportQuality(Number(e.target.value))}
                  className="w-full h-2 mt-2 bg-base-300 rounded-lg appearance-none cursor-pointer accent-[#5865F2] disabled:opacity-50"
                />
              </div>
            </div>

            {/* Server Name Injector (Only shows when relevant) */}
            {['banner', 'splash'].includes(activeAsset.id) && (
              <div className="flex flex-col gap-1.5 mt-1 border-t border-base-300/50 pt-4">
                <label className="text-[10px] font-bold text-foreground/70 uppercase flex items-center gap-1.5">
                  <Type size={12}/> Live Preview Text
                </label>
                <input 
                  type="text" value={serverName} onChange={(e) => setServerName(e.target.value)}
                  maxLength={32}
                  className="w-full bg-base-100 border border-base-300 rounded-xl py-2 px-3 text-xs font-bold text-foreground outline-none focus:border-primary transition-all shadow-inner placeholder-foreground/30"
                  placeholder="My Awesome Server"
                />
              </div>
            )}
          </div>

          {/* Export Button Area */}
          <div className="flex flex-col gap-2">
            <button 
              onClick={handleDownload}
              disabled={!imageSrc || !croppedAreaPixels}
              className="w-full btn bg-[#5865F2] hover:bg-[#4752C4] text-white border-none h-auto py-4 rounded-xl font-black text-sm sm:text-base flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[#5865F2]/20 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Download size={20} />
              Export {activeAsset.label} ({exportFormat.toUpperCase()})
            </button>
            <p className="text-[9px] sm:text-[10px] leading-relaxed text-foreground/50 text-center px-2">
              Exporting exactly at <strong>{activeAsset.width}x{activeAsset.height} pixels</strong>. To stay under Discord&apos;s file limits, try exporting as WebP.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}