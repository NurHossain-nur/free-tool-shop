"use client";

import React, { useState, useCallback, useEffect } from "react";
import Cropper from "react-easy-crop";
import { 
  UploadCloud, Download, Camera, CheckCircle2, 
  ZoomIn, ZoomOut, CircleDashed, RefreshCw, BadgeCheck,
  SlidersHorizontal, Palette, Briefcase, Type, Image as ImageIcon,
  Wand2, Shield, Plus, X,
  Monitor
} from "lucide-react";

// --- Configuration Constants ---
const SWATCHES = [
  "#0A66C2", // LinkedIn Blue
  "#FAC02A", // Vibrant Yellow
  "#915907", // Hiring Purple
  "#057642", // OpenToWork Green
  "#E1306C", // Instagram Pink
  "#000000", // Pitch Black
  "#FFFFFF", // Clean White
];

const STATUS_BADGES = [
  { id: "none", label: "None", color: "transparent", text: "transparent" },
  { id: "opentowork", label: "#OPENTOWORK", color: "#057642", text: "#FFFFFF" },
  { id: "hiring", label: "#HIRING", color: "#915907", text: "#FFFFFF" },
  { id: "custom", label: "CUSTOM TEXT", color: "#000000", text: "#FFFFFF" },
];

const STUDIO_FILTERS = [
  { id: "normal", label: "Original", brightness: 100, contrast: 100, saturation: 100, grayscale: false },
  { id: "cinematic", label: "Cinematic B&W", brightness: 110, contrast: 130, saturation: 0, grayscale: true },
  { id: "warm", label: "Warm Founder", brightness: 105, contrast: 110, saturation: 120, grayscale: false },
  { id: "cool", label: "Cool Corporate", brightness: 100, contrast: 115, saturation: 90, grayscale: false },
];

// --- Core HTML5 Canvas Functions ---
const createImage = (url) =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener("load", () => resolve(image));
    image.addEventListener("error", (error) => reject(error));
    image.setAttribute("crossOrigin", "anonymous");
    image.src = url;
  });

async function getCroppedBaseImage(imageSrc, pixelCrop, targetResolution = 800) {
  const image = await createImage(imageSrc);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  canvas.width = targetResolution;
  canvas.height = targetResolution;
  ctx.drawImage(image, pixelCrop.x, pixelCrop.y, pixelCrop.width, pixelCrop.height, 0, 0, targetResolution, targetResolution);
  return canvas.toDataURL("image/png");
}

async function applyStylesToImage(baseImageSrc, config) {
  const size = 800;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const strokeWidth = config.borderWidth * 4; 
  const paddingOffset = config.imagePadding * 4; 
  const innerSize = size - paddingOffset;
  const offset = paddingOffset / 2;

  // 1. Draw Background
  if (paddingOffset > 0 || strokeWidth > 0) {
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
  }

  // 2. Draw Base Image with Filters
  const img = await createImage(baseImageSrc);
  ctx.save();
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, innerSize / 2, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  ctx.filter = `brightness(${config.brightness}%) contrast(${config.contrast}%) saturate(${config.saturation}%) ${config.grayscale ? 'grayscale(100%)' : ''}`;
  ctx.drawImage(img, offset, offset, innerSize, innerSize);
  ctx.restore();

  // 3. Draw Dynamic Border Stroke
  if (strokeWidth > 0) {
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, (size - strokeWidth) / 2, 0, Math.PI * 2);
    
    if (config.borderStyle === "gradient") {
      const grad = ctx.createLinearGradient(0, 0, size, size);
      config.gradientStops.forEach((color, index) => {
        grad.addColorStop(index / (config.gradientStops.length - 1), color);
      });
      ctx.strokeStyle = grad;
    } else {
      ctx.strokeStyle = config.solidColor;
    }
    ctx.lineWidth = strokeWidth;
    ctx.stroke();
  }

  // 4. Draw Verification Badge
  if (config.showVerification) {
    const badgeRadius = 60;
    const angle = Math.PI / 4; // 45 degrees bottom right
    const badgeX = size / 2 + (size / 2 - badgeRadius - 10) * Math.cos(angle);
    const badgeY = size / 2 + (size / 2 - badgeRadius - 10) * Math.sin(angle);
    
    // Outer white ring
    ctx.beginPath();
    ctx.arc(badgeX, badgeY, badgeRadius + 10, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();

    // LinkedIn Blue Shield / Circle
    ctx.beginPath();
    ctx.arc(badgeX, badgeY, badgeRadius, 0, Math.PI * 2);
    ctx.fillStyle = "#0A66C2";
    ctx.fill();

    // White Checkmark
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(badgeX - 25, badgeY);
    ctx.lineTo(badgeX - 5, badgeY + 20);
    ctx.lineTo(badgeX + 30, badgeY - 20);
    ctx.stroke();
  }

  // 5. Draw Status Badge Arc (BUG FIXED)
  if (config.statusBadge !== "none") {
    const badge = STATUS_BADGES.find((b) => b.id === config.statusBadge);
    const badgeThickness = 90; 
    const badgeText = config.statusBadge === "custom" ? (config.customText || "CUSTOM TEXT").toUpperCase() : badge.label;
    const badgeColor = config.statusBadge === "custom" ? config.customColor : badge.color;
    
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, (size - badgeThickness) / 2, Math.PI * 0.78, Math.PI * 0.22, true);
    ctx.strokeStyle = badgeColor;
    ctx.lineWidth = badgeThickness;
    ctx.lineCap = "butt";
    ctx.stroke();

    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.font = "bold 38px Arial, sans-serif";
    ctx.fillStyle = badge.text;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Mathematical Engine: Draws text upright, perfectly centered, and dynamically kerned
    const radius = (size - badgeThickness) / 2;
    const anglePerChar = 0.085; // Optimal kerning for 38px font on a 350px radius
    const totalSpan = anglePerChar * (badgeText.length - 1);
    
    // Start to the left of the bottom center point (Math.PI / 2 is bottom center)
    const startAngle = (Math.PI / 2) + (totalSpan / 2);
    const angleStep = -anglePerChar; // Step rightwards

    for (let i = 0; i < badgeText.length; i++) {
      const currentAngle = startAngle + i * angleStep;
      ctx.save();
      ctx.rotate(currentAngle);
      ctx.translate(radius, 0); // Move out to the arc
      ctx.rotate(-Math.PI / 2); // <--- THE FIX: Rotates the letter perfectly upright (-90deg instead of +90)
      ctx.fillText(badgeText[i], 0, 0);
      ctx.restore();
    }
    ctx.restore();
  }

  return canvas.toDataURL("image/png");
}

// --- Main Component ---
export default function LinkedinBorderClient() {
  const [imageSrc, setImageSrc] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  
  const [baseCroppedImage, setBaseCroppedImage] = useState(null);
  const [finalPreviewUrl, setFinalPreviewUrl] = useState(null);

  // --- STYLING STATE ---
  const [borderWidth, setBorderWidth] = useState(15);
  const [imagePadding, setImagePadding] = useState(4);
  const [borderStyle, setBorderStyle] = useState("solid");
  const [solidColor, setSolidColor] = useState(SWATCHES[0]);
  const [gradientStops, setGradientStops] = useState(["#0A66C2", "#E1306C"]); // Dynamic Gradient Array
  
  // Custom Badge State
  const [statusBadge, setStatusBadge] = useState("none");
  const [customText, setCustomText] = useState("#FOUNDER");
  const [customColor, setCustomColor] = useState("#000000");
  
  // Premium Filters & Custom Adjustments
  const [activeFilter, setActiveFilter] = useState("normal");
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [grayscale, setGrayscale] = useState(false);
  const [showVerification, setShowVerification] = useState(false);
  
  // Profile Mockup State
  const [previewName, setPreviewName] = useState("Jane Doe");
  const [previewHeadline, setPreviewHeadline] = useState("Software Engineer | Building beautiful web applications");
  const [activeTab, setActiveTab] = useState("tune"); 

  const handleFileChange = async (e) => { if (e.target.files?.length > 0) await loadFile(e.target.files[0]); };
  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
  const handleDrop = async (e) => { e.preventDefault(); setIsDragging(false); if (e.dataTransfer.files?.length > 0) await loadFile(e.dataTransfer.files[0]); };

  const loadFile = async (file) => {
    if (!file.type.startsWith("image/")) { alert("Please upload a valid image file."); return; }
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => setImageSrc(reader.result);
  };

  const onCropComplete = useCallback(async (croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
    const baseImg = await getCroppedBaseImage(imageSrc, croppedAreaPixels);
    setBaseCroppedImage(baseImg);
  }, [imageSrc]);

  const applyPreset = (presetId) => {
    setActiveFilter(presetId);
    const filter = STUDIO_FILTERS.find(f => f.id === presetId);
    if (filter) {
      setBrightness(filter.brightness);
      setContrast(filter.contrast);
      setSaturation(filter.saturation);
      setGrayscale(filter.grayscale);
    }
  };

  useEffect(() => {
    const generatePreview = async () => {
      if (!baseCroppedImage) return;
      const result = await applyStylesToImage(baseCroppedImage, {
        borderWidth, imagePadding, borderStyle, solidColor, gradientStops,
        statusBadge, customText, customColor, showVerification,
        brightness, contrast, saturation, grayscale
      });
      setFinalPreviewUrl(result);
    };
    generatePreview();
  }, [baseCroppedImage, borderWidth, imagePadding, borderStyle, solidColor, gradientStops, statusBadge, customText, customColor, showVerification, brightness, contrast, saturation, grayscale]);

  const handleDownload = () => {
    if (!finalPreviewUrl) return;
    const link = document.createElement("a");
    link.href = finalPreviewUrl;
    link.download = `linkedin-profile-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setImageSrc(null); setBaseCroppedImage(null); setFinalPreviewUrl(null);
    setCrop({ x: 0, y: 0 }); setZoom(1); setBorderWidth(15); setImagePadding(4); 
    setStatusBadge("none"); applyPreset("normal"); setShowVerification(false);
  };

  return (
    <div className="max-w-7xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 mb-8 border-b border-base-200 pb-6 sm:pb-8">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-3 sm:p-4 bg-[#0A66C2]/10 text-[#0A66C2] rounded-xl sm:rounded-2xl shadow-sm shrink-0">
            <BadgeCheck size={28} className="sm:w-8 sm:h-8" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight leading-tight">
              LinkedIn Profile Maker <span className="text-[#0A66C2] text-lg sm:text-2xl">PRO</span>
            </h2>
            <p className="text-[10px] sm:text-xs md:text-sm text-foreground/60 font-medium mt-1">
              Create a standout, perfectly formatted profile picture with custom borders and badges.
            </p>
          </div>
        </div>
        
        {imageSrc && (
          <button onClick={handleReset} className="w-full sm:w-auto px-4 py-2 text-xs font-bold text-foreground/60 hover:text-error hover:bg-error/10 rounded-xl transition-colors flex items-center justify-center gap-1.5 border border-base-300 hover:border-error/30 shadow-sm">
            <RefreshCw size={14} /> Start Over
          </button>
        )}
      </div>

      {/* WORKSPACE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* --- LEFT PANE: UPLOAD & STYLING --- */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          
          {/* STEP 1: CROPPER */}
          {!imageSrc ? (
            <div className="flex flex-col gap-3 h-full">
              <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-2">
                <span className="bg-[#0A66C2] text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px]">1</span> Upload Headshot
              </h3>
              <div 
                className={`flex flex-col items-center justify-center w-full aspect-square max-h-[450px] rounded-[2rem] border-2 border-dashed transition-all duration-300 ease-out bg-base-200/30 ${isDragging ? "border-[#0A66C2] bg-[#0A66C2]/5 scale-[1.02]" : "border-base-300 hover:border-primary/50 hover:bg-base-200/60"}`}
                onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-base-100 rounded-full flex items-center justify-center mb-4 sm:mb-6 shadow-sm border border-base-200">
                  <UploadCloud size={32} className={isDragging ? "text-[#0A66C2] animate-bounce" : "text-foreground/40"} />
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-foreground mb-2 text-center px-4">Drag & Drop Image</h3>
                <p className="text-xs text-foreground/50 font-medium mb-6 sm:mb-8 text-center px-4 max-w-sm">Supports JPG, PNG, WEBP. Best results with a high-resolution portrait.</p>
                <label className="cursor-pointer">
                  <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                  <span className="btn bg-[#0A66C2] hover:bg-[#004182] text-white border-none rounded-xl px-8 py-3 text-sm font-bold shadow-md shadow-[#0A66C2]/20 transition-transform active:scale-95">Browse Files</span>
                </label>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-5 animate-in fade-in zoom-in-95 duration-300">
              <div className="relative w-full aspect-square max-h-[350px] rounded-[2rem] overflow-hidden bg-base-200 border border-base-300 shadow-inner group">
                <Cropper
                  image={imageSrc} crop={crop} zoom={zoom} aspect={1} cropShape="round" showGrid={false}
                  onCropChange={setCrop} onCropComplete={onCropComplete} onZoomChange={setZoom}
                  classes={{ containerClassName: "w-full h-full", cropAreaClassName: "border-2 border-white/80 shadow-[0_0_0_9999em_rgba(0,0,0,0.7)]" }}
                />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white/80 text-[10px] font-bold px-3 py-1.5 rounded-lg border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center gap-1.5">
                  <CircleDashed size={12}/> Drag to center face
                </div>
              </div>
              <div className="bg-base-200/50 p-4 rounded-2xl border border-base-300 flex items-center gap-4 shadow-sm">
                <ZoomOut size={18} className="text-foreground/40 shrink-0" />
                <input type="range" value={zoom} min={1} max={3} step={0.01} onChange={(e) => setZoom(Number(e.target.value))} className="w-full h-2 bg-base-300 rounded-lg appearance-none cursor-pointer accent-[#0A66C2]" />
                <ZoomIn size={18} className="text-foreground/40 shrink-0" />
              </div>

              {/* STYLING ACCORDION / TABS */}
              <div className="bg-base-100 border border-base-300 rounded-[1.5rem] shadow-sm overflow-hidden mt-2">
                <div className="flex bg-base-200/50 p-1.5 border-b border-base-300">
                  <button onClick={() => setActiveTab('tune')} className={`flex-1 py-2.5 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${activeTab === 'tune' ? 'bg-white shadow-sm text-[#0A66C2]' : 'text-foreground/60 hover:text-foreground'}`}><SlidersHorizontal size={14}/> Filters</button>
                  <button onClick={() => setActiveTab('border')} className={`flex-1 py-2.5 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${activeTab === 'border' ? 'bg-white shadow-sm text-[#0A66C2]' : 'text-foreground/60 hover:text-foreground'}`}><Palette size={14}/> Border</button>
                  <button onClick={() => setActiveTab('badge')} className={`flex-1 py-2.5 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${activeTab === 'badge' ? 'bg-white shadow-sm text-[#0A66C2]' : 'text-foreground/60 hover:text-foreground'}`}><Briefcase size={14}/> Badges</button>
                </div>

                <div className="p-5 sm:p-6 bg-base-200/10 min-h-[260px]">
                  
                  {/* TAB 1: Image Tuning & Presets */}
                  {activeTab === 'tune' && (
                    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-left-2">
                      <div className="flex flex-col gap-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-foreground/50">Studio Presets</span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {STUDIO_FILTERS.map(filter => (
                            <button 
                              key={filter.id} onClick={() => applyPreset(filter.id)}
                              className={`py-2 rounded-lg text-[11px] font-bold transition-all border ${activeFilter === filter.id ? 'bg-[#0A66C2]/10 border-[#0A66C2] text-[#0A66C2]' : 'bg-base-100 border-base-300 text-foreground/70 hover:bg-base-200'}`}
                            >
                              {filter.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-4 border-t border-base-300 pt-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-foreground/50">Custom Adjustments</span>
                          <button onClick={() => { setGrayscale(!grayscale); setActiveFilter("custom"); }} className={`w-10 h-5 rounded-full transition-colors relative flex items-center px-0.5 shrink-0 ${grayscale ? 'bg-[#0A66C2]' : 'bg-base-300'}`}>
                            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${grayscale ? 'translate-x-5' : 'translate-x-0'}`}></div>
                          </button>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between text-[10px] sm:text-xs font-bold text-foreground/70 uppercase tracking-wider"><span>Brightness</span><span className="text-foreground/50">{brightness}%</span></div>
                          <input type="range" value={brightness} min={50} max={150} step={1} onChange={(e) => { setBrightness(Number(e.target.value)); setActiveFilter("custom"); }} className="w-full h-2 bg-base-300 rounded-lg appearance-none cursor-pointer accent-[#0A66C2]" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between text-[10px] sm:text-xs font-bold text-foreground/70 uppercase tracking-wider"><span>Contrast</span><span className="text-foreground/50">{contrast}%</span></div>
                          <input type="range" value={contrast} min={50} max={150} step={1} onChange={(e) => { setContrast(Number(e.target.value)); setActiveFilter("custom"); }} className="w-full h-2 bg-base-300 rounded-lg appearance-none cursor-pointer accent-[#0A66C2]" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between text-[10px] sm:text-xs font-bold text-foreground/70 uppercase tracking-wider"><span>Saturation</span><span className="text-foreground/50">{saturation}%</span></div>
                          <input type="range" value={saturation} min={0} max={200} step={1} disabled={grayscale} onChange={(e) => { setSaturation(Number(e.target.value)); setActiveFilter("custom"); }} className="w-full h-2 bg-base-300 rounded-lg appearance-none cursor-pointer accent-[#0A66C2] disabled:opacity-50" />
                        </div>
                      </div>

                      <div className="flex flex-col gap-3 border-t border-base-300 pt-4">
                        <label className="flex items-center justify-between bg-base-100 p-3 rounded-xl border border-base-300 cursor-pointer hover:border-[#0A66C2]/50 transition-colors shadow-sm">
                          <div className="flex items-center gap-3">
                            <Shield size={18} className={showVerification ? "text-[#0A66C2]" : "text-foreground/40"}/>
                            <div className="flex flex-col">
                              <span className="text-xs font-bold text-foreground">Verification Badge</span>
                              <span className="text-[9px] text-foreground/50">Adds a pro shield to the corner</span>
                            </div>
                          </div>
                          <div className={`w-10 h-5 rounded-full transition-colors relative flex items-center px-0.5 ${showVerification ? 'bg-[#0A66C2]' : 'bg-base-300'}`}>
                            <input type="checkbox" className="hidden" checked={showVerification} onChange={(e) => setShowVerification(e.target.checked)} />
                            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${showVerification ? 'translate-x-5' : 'translate-x-0'}`}></div>
                          </div>
                        </label>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: Border Styling */}
                  {activeTab === 'border' && (
                    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-left-2">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between text-[10px] font-bold text-foreground/70 uppercase tracking-wider"><span>Thickness</span><span>{borderWidth}px</span></div>
                          <input type="range" value={borderWidth} min={0} max={40} step={1} onChange={(e) => setBorderWidth(Number(e.target.value))} className="w-full h-2 bg-base-300 rounded-lg appearance-none cursor-pointer accent-[#0A66C2]" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between text-[10px] font-bold text-foreground/70 uppercase tracking-wider"><span>Inner Gap</span><span>{imagePadding}px</span></div>
                          <input type="range" value={imagePadding} min={0} max={20} step={1} onChange={(e) => setImagePadding(Number(e.target.value))} className="w-full h-2 bg-base-300 rounded-lg appearance-none cursor-pointer accent-[#0A66C2]" />
                        </div>
                      </div>

                      <div className="flex bg-base-200/50 p-1 rounded-xl border border-base-300 shadow-inner">
                        <button onClick={() => setBorderStyle('solid')} className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${borderStyle === 'solid' ? 'bg-white shadow-sm text-[#0A66C2]' : 'text-foreground/60 hover:text-foreground'}`}>Solid</button>
                        <button onClick={() => setBorderStyle('gradient')} className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${borderStyle === 'gradient' ? 'bg-white shadow-sm text-[#0A66C2]' : 'text-foreground/60 hover:text-foreground'}`}>Dynamic Gradient</button>
                      </div>

                      {borderStyle === 'solid' ? (
                        <div className="flex items-center gap-3 animate-in fade-in">
                          <input type="color" value={solidColor} onChange={(e) => setSolidColor(e.target.value)} className="w-10 h-10 rounded-lg border-2 border-base-300 cursor-pointer overflow-hidden bg-transparent shrink-0" />
                          <div className="flex flex-wrap gap-2 flex-1">
                            {SWATCHES.map((color) => (
                              <button key={color} onClick={() => setSolidColor(color)} className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 shadow-sm ${solidColor === color ? 'border-foreground scale-110' : 'border-black/10'}`} style={{ backgroundColor: color }} aria-label={`Color ${color}`} />
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-3 animate-in fade-in">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-foreground/50 uppercase">Gradient Stops</span>
                            {gradientStops.length < 5 && (
                              <button onClick={() => setGradientStops([...gradientStops, "#FFFFFF"])} className="text-[10px] font-bold text-[#0A66C2] flex items-center gap-1 bg-[#0A66C2]/10 px-2 py-1 rounded hover:bg-[#0A66C2]/20 transition-colors">
                                <Plus size={12}/> Add Color
                              </button>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-3">
                            {gradientStops.map((stop, index) => (
                              <div key={index} className="flex items-center gap-1.5 bg-base-100 p-1.5 rounded-lg border border-base-300 relative group shadow-sm">
                                <input 
                                  type="color" value={stop} 
                                  onChange={(e) => {
                                    const newStops = [...gradientStops];
                                    newStops[index] = e.target.value;
                                    setGradientStops(newStops);
                                  }}
                                  className="w-8 h-8 rounded cursor-pointer border-none bg-transparent"
                                />
                                {gradientStops.length > 2 && (
                                  <button 
                                    onClick={() => setGradientStops(gradientStops.filter((_, i) => i !== index))}
                                    className="absolute -top-2 -right-2 bg-error text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                                  >
                                    <X size={12} />
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 3: Status Banners */}
                  {activeTab === 'badge' && (
                    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-left-2">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {STATUS_BADGES.map((badge) => (
                          <button
                            key={badge.id} onClick={() => setStatusBadge(badge.id)}
                            className={`py-3 px-1 rounded-xl text-xs font-bold border-2 transition-all flex flex-col items-center justify-center gap-2 ${statusBadge === badge.id ? "bg-base-100 border-[#0A66C2] shadow-sm scale-[1.02]" : "bg-base-200/50 border-transparent hover:bg-base-200"}`}
                          >
                            {badge.id !== 'none' ? (
                              <span className="px-1.5 py-0.5 rounded text-[8px] sm:text-[9px] text-white shadow-sm max-w-full truncate" style={{ backgroundColor: badge.id === 'custom' ? customColor : badge.color }}>
                                {badge.label}
                              </span>
                            ) : (
                              <span className="px-1.5 py-0.5 rounded text-[9px] bg-base-300 text-foreground/60">No Banner</span>
                            )}
                          </button>
                        ))}
                      </div>

                      {/* Custom Text Injector */}
                      {statusBadge === 'custom' && (
                        <div className="flex flex-col gap-3 mt-2 border-t border-base-300 pt-4 animate-in slide-in-from-top-2">
                          <div className="flex items-center gap-3">
                            <div className="flex flex-col gap-1 flex-1">
                              <label className="text-[10px] font-bold text-foreground/70 uppercase">Custom Text (Max 15)</label>
                              <input 
                                type="text" value={customText} onChange={(e) => setCustomText(e.target.value)} maxLength={15}
                                className="w-full bg-base-100 border border-base-300 rounded-lg py-2 px-3 text-xs font-bold text-foreground outline-none focus:border-[#0A66C2] shadow-inner uppercase"
                                placeholder="#FOUNDER"
                              />
                            </div>
                            <div className="flex flex-col gap-1 w-20">
                              <label className="text-[10px] font-bold text-foreground/70 uppercase">Color</label>
                              <input 
                                type="color" value={customColor} onChange={(e) => setCustomColor(e.target.value)}
                                className="w-full h-8 rounded-lg border border-base-300 cursor-pointer overflow-hidden bg-transparent"
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              </div>
            </div>
          )}
        </div>

        {/* --- RIGHT PANE: LIVE LINKEDIN UI PREVIEW --- */}
        <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-6 lg:sticky lg:top-8 h-fit">
          
          <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80 flex items-center justify-between">
            <span className="flex items-center gap-2"><Monitor size={16} className="text-[#0A66C2]"/> Live Profile Preview</span>
            {imageSrc && <span className="bg-success/10 text-success px-2 py-0.5 rounded-full text-[9px] font-black">800x800 HR Export</span>}
          </h3>

          <div className="rounded-[1.5rem] bg-[#F3F2EF] border border-base-300 shadow-lg relative overflow-hidden pb-8">
            <div className="h-12 bg-white w-full border-b border-gray-200 flex items-center px-6 gap-4">
              <div className="w-8 h-8 bg-[#0A66C2] rounded text-white font-bold flex items-center justify-center text-sm shadow-sm">in</div>
              <div className="w-48 h-8 bg-[#EEF3F8] rounded-md flex items-center px-3"><span className="text-[10px] text-gray-500 font-medium">Search</span></div>
            </div>

            <div className="w-[92%] mx-auto mt-6 bg-white rounded-xl border border-gray-300 shadow-sm overflow-hidden flex flex-col relative pb-6">
              <div className="h-32 sm:h-40 w-full bg-gradient-to-r from-[#D9E5E6] to-[#C1D2D6] relative">
                <div className="absolute top-4 right-4 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center text-[#0A66C2] shadow-sm"><Camera size={14}/></div>
              </div>

              <div className="absolute top-[4.5rem] sm:top-[6.5rem] left-6 z-10 w-[140px] h-[140px] rounded-full bg-white p-1 shadow-sm">
                {finalPreviewUrl ? (
                  <img src={finalPreviewUrl} alt="Live Preview" className="w-full h-full rounded-full object-cover" />
                ) : (
                  <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center text-gray-400 border-4 border-white animate-pulse">
                    <ImageIcon size={32} />
                  </div>
                )}
              </div>

              <div className="pt-[4.5rem] px-6 flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight truncate pr-2 max-w-[70%]">{previewName || "Your Name"}</h1>
                  <span className="text-[#0A66C2] font-semibold text-[10px] sm:text-xs text-right leading-tight max-w-[30%]">University of Technology</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-800 leading-snug max-w-md break-words">{previewHeadline || "Your professional headline goes here."}</p>
                <span className="text-[10px] sm:text-xs text-gray-500 mt-1">San Francisco, California, United States · <span className="text-[#0A66C2] font-semibold">Contact info</span></span>
                <span className="text-[10px] sm:text-xs text-[#0A66C2] font-semibold mt-1 hover:underline cursor-pointer">500+ connections</span>

                <div className="flex items-center gap-2 mt-4 overflow-x-auto custom-scrollbar pb-1">
                  <div className="bg-[#0A66C2] text-white px-4 py-1.5 rounded-full text-[11px] sm:text-sm font-bold shadow-sm whitespace-nowrap">Open to</div>
                  <div className="border border-[#0A66C2] text-[#0A66C2] px-4 py-1.5 rounded-full text-[11px] sm:text-sm font-bold whitespace-nowrap">Add profile section</div>
                  <div className="border border-gray-500 text-gray-600 px-4 py-1.5 rounded-full text-[11px] sm:text-sm font-bold whitespace-nowrap">More</div>
                </div>
              </div>
            </div>

            <div className="w-[92%] mx-auto mt-4 bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-gray-300 shadow-inner flex flex-col gap-3">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1.5"><Type size={12}/> Personalize Preview</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input type="text" value={previewName} onChange={(e) => setPreviewName(e.target.value)} maxLength={30} className="w-full bg-white border border-gray-300 rounded-lg py-2 px-3 text-xs font-bold text-gray-900 outline-none focus:border-[#0A66C2]" placeholder="Your Name" />
                <input type="text" value={previewHeadline} onChange={(e) => setPreviewHeadline(e.target.value)} maxLength={120} className="w-full bg-white border border-gray-300 rounded-lg py-2 px-3 text-xs font-bold text-gray-900 outline-none focus:border-[#0A66C2]" placeholder="Your Headline" />
              </div>
            </div>
          </div>

          <div className="mt-2 flex flex-col gap-3">
            <button 
              onClick={handleDownload}
              disabled={!imageSrc || !finalPreviewUrl}
              className="w-full btn bg-[#0A66C2] hover:bg-[#004182] text-white border-none h-auto py-4 rounded-xl font-black text-sm sm:text-base flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[#0A66C2]/20 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Download size={20} />
              Download High-Res Picture
            </button>
            <div className="flex items-start justify-center gap-2 text-foreground/50 px-2 text-center">
              <Wand2 size={14} className="shrink-0 mt-0.5 text-[#0A66C2]" />
              <p className="text-[9px] sm:text-[10px] leading-relaxed">
                Exports at <strong>800x800 pixels</strong> (LinkedIn&apos;s recommended max resolution) as a transparent PNG. Hardware-accelerated processing is done securely in your browser.
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}