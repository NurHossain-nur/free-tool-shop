"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  UploadCloud, 
  Image as ImageIcon, 
  Download, 
  Archive, 
  RefreshCw, 
  Moon, 
  Sun, 
  Grid,
  Wand2,
  CheckCircle2
} from "lucide-react";
import JSZip from "jszip";
import { saveAs } from "file-saver";

const EMOTE_SIZES = [112, 56, 28];

export default function TwitchEmoteClient() {
  const [originalFile, setOriginalFile] = useState(null);
  const [emotes, setEmotes] = useState({});
  const [fileSizes, setFileSizes] = useState({});
  const [isDragging, setIsDragging] = useState(false);
  
  // Pro Features State
  const [bgPreview, setBgPreview] = useState("checkerboard"); 
  const [isPixelArt, setIsPixelArt] = useState(false);

  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (originalFile?.url) URL.revokeObjectURL(originalFile.url);
    };
  }, [originalFile]);

  useEffect(() => {
    if (originalFile?.url) {
      generateEmotes(originalFile.url, isPixelArt);
    }
  }, [isPixelArt]);

  // --- Handlers ---
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    processFile(file);
  };

  const handleFileInput = (e) => {
    const file = e.target.files?.[0];
    processFile(file);
  };

  const resetTool = () => {
    setOriginalFile(null);
    setEmotes({});
    setFileSizes({});
    setIsPixelArt(false);
    setBgPreview("checkerboard");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // --- Image Processing Logic ---
  const processFile = (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file (PNG, JPG, WEBP).");
      return;
    }

    const url = URL.createObjectURL(file);
    setOriginalFile({ file, url, name: file.name.split('.')[0] });
    generateEmotes(url, isPixelArt);
  };

  const calculateSizeFromBase64 = (dataUrl) => {
    const base64Length = dataUrl.length - (dataUrl.indexOf(',') + 1);
    const padding = (dataUrl.charAt(dataUrl.length - 2) === '=') ? 2 : ((dataUrl.charAt(dataUrl.length - 1) === '=') ? 1 : 0);
    const fileSizeInBytes = (base64Length * 0.75) - padding;
    return (fileSizeInBytes / 1024).toFixed(1) + " KB";
  };

  const generateEmotes = (imageUrl, pixelArtMode) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = () => {
      const minDimension = Math.min(img.width, img.height);
      const startX = (img.width - minDimension) / 2;
      const startY = (img.height - minDimension) / 2;

      const generatedEmotes = {};
      const generatedSizes = {};

      EMOTE_SIZES.forEach((size) => {
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");

        ctx.imageSmoothingEnabled = !pixelArtMode;
        ctx.clearRect(0, 0, size, size);
        ctx.drawImage(
          img,
          startX, startY, minDimension, minDimension, 
          0, 0, size, size 
        );

        const dataUrl = canvas.toDataURL("image/png");
        generatedEmotes[size] = dataUrl;
        generatedSizes[size] = calculateSizeFromBase64(dataUrl);
      });

      setEmotes(generatedEmotes);
      setFileSizes(generatedSizes);
    };
    img.src = imageUrl;
  };

  // --- Download Handlers ---
  const downloadSingle = (size, dataUrl) => {
    const fileName = `${originalFile?.name || "emote"}_${size}x${size}.png`;
    saveAs(dataUrl, fileName);
  };

  const downloadAllZip = async () => {
    const zip = new JSZip();
    const baseName = originalFile?.name || "twitch_emote";

    EMOTE_SIZES.forEach((size) => {
      const dataUrl = emotes[size];
      if (dataUrl) {
        const base64Data = dataUrl.split(",")[1];
        zip.file(`${baseName}_${size}x${size}.png`, base64Data, { base64: true });
      }
    });

    try {
      const content = await zip.generateAsync({ type: "blob" });
      saveAs(content, `${baseName}_emotes.zip`);
    } catch (error) {
      console.error("Error generating ZIP:", error);
      alert("Failed to create ZIP file. Please try downloading individually.");
    }
  };

  // Dynamic Background Style for Previews
  const getPreviewBgStyle = () => {
    if (bgPreview === "dark") return { backgroundColor: "#18181B" }; 
    if (bgPreview === "light") return { backgroundColor: "#F7F7F8" }; 
    return { backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/5/5c/Image_checkerboard.png')", backgroundRepeat: "repeat" };
  };

  // --- UI Render ---
  if (!originalFile) {
    return (
      <div
        className={`glow-border relative group flex flex-col items-center justify-center w-full p-16 sm:p-24 border-2 border-dashed rounded-[2rem] cursor-pointer transition-all duration-300 overflow-hidden ${
          isDragging 
            ? "border-primary bg-primary/10 scale-[1.02] shadow-xl" 
            : "border-primary/30 bg-gradient-to-b from-base-100 to-base-200 hover:border-primary/60 hover:bg-base-100 hover:shadow-lg"
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[2rem]"></div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className={`p-4 rounded-full mb-6 transition-transform duration-300 ${isDragging ? "bg-primary text-white scale-110 shadow-lg" : "bg-base-100 text-primary shadow-sm group-hover:-translate-y-2 group-hover:shadow-md"}`}>
            <UploadCloud className="w-10 h-10" />
          </div>
          
          <h3 className="text-3xl font-extrabold mb-3 text-foreground tracking-tight text-center">
            Upload Your Emote Art
          </h3>
          <p className="text-base text-foreground/60 mb-8 text-center max-w-md leading-relaxed">
            Drag & drop your artwork here. We auto-crop to 1:1 and recommend using a <strong className="text-primary font-semibold">high-res PNG</strong> for transparency.
          </p>
          <button className="btn btn-primary btn-lg px-10 rounded-full shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-shadow">
            Browse Files
          </button>
        </div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileInput}
          className="hidden"
          accept=".png,.jpg,.jpeg,.webp"
        />
      </div>
    );
  }

  return (
    <div className="glow-border bg-base-100 p-6 sm:p-10 rounded-[2rem] shadow-xl border border-base-200/60 space-y-8">
      
      {/* Header & Main Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-base-200">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl overflow-hidden bg-base-200 shadow-inner border border-base-300 shrink-0 relative group">
            <img src={originalFile.url} alt="Original" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
              <span className="text-white text-xs font-bold uppercase tracking-wider">Original</span>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-foreground tracking-tight">Your Emotes Are Ready</h3>
            <p className="text-sm text-foreground/60 font-medium truncate max-w-[200px] sm:max-w-xs mt-1">
              File: {originalFile.file.name}
            </p>
          </div>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <button onClick={resetTool} className="btn btn-ghost hover:bg-base-200 text-foreground flex-1 md:flex-none rounded-xl">
            <RefreshCw size={18} /> Start Over
          </button>
          <button onClick={downloadAllZip} className="btn btn-primary flex-1 md:flex-none rounded-xl shadow-lg shadow-primary/30 hover:shadow-primary/50 text-white">
            <Archive size={18} /> Download All (ZIP)
          </button>
        </div>
      </div>

      {/* PRO FEATURES BAR (Frosted Glass Look) */}
      <div className="flex flex-col sm:flex-row justify-between items-center bg-base-200/50 p-5 rounded-2xl border border-base-300/50 backdrop-blur-sm gap-6">
        
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="flex items-center gap-2 text-primary font-semibold">
            <Wand2 size={18} />
            <span className="text-sm">Preview Mode:</span>
          </div>
          <div className="join bg-base-100 rounded-lg p-1 shadow-sm border border-base-300">
            <button 
              onClick={() => setBgPreview("checkerboard")}
              className={`join-item btn btn-sm border-none ${bgPreview === "checkerboard" ? "bg-base-300 text-foreground" : "bg-transparent hover:bg-base-200"}`}
              title="Transparent"
            >
              <Grid size={16} />
            </button>
            <button 
              onClick={() => setBgPreview("dark")}
              className={`join-item btn btn-sm border-none ${bgPreview === "dark" ? "bg-[#18181B] text-white hover:bg-[#18181B]" : "bg-transparent hover:bg-base-200"}`}
              title="Twitch Dark Mode"
            >
              <Moon size={16} />
            </button>
            <button 
              onClick={() => setBgPreview("light")}
              className={`join-item btn btn-sm border-none ${bgPreview === "light" ? "bg-[#F7F7F8] text-neutral-900 hover:bg-[#F7F7F8]" : "bg-transparent hover:bg-base-200"}`}
              title="Twitch Light Mode"
            >
              <Sun size={16} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <span className="text-sm font-semibold text-foreground">Art Style:</span>
          <label className="cursor-pointer flex items-center gap-3 bg-base-100 px-4 py-2 rounded-lg border border-base-300 shadow-sm hover:border-primary/50 transition-colors">
            <span className={`text-sm font-medium ${!isPixelArt ? "text-primary" : "text-foreground/50"}`}>Smooth</span>
            <input 
              type="checkbox" 
              className="toggle toggle-primary toggle-sm" 
              checked={isPixelArt}
              onChange={(e) => setIsPixelArt(e.target.checked)}
            />
            <span className={`text-sm font-medium ${isPixelArt ? "text-primary" : "text-foreground/50"}`}>Pixel Art</span>
          </label>
        </div>

      </div>

      {/* Visual Preview Row - Display Cards */}
      <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 pt-6 pb-4">
        {EMOTE_SIZES.map((size) => (
          <div key={size} className="flex-1 flex flex-col items-center bg-white border border-base-200 shadow-sm rounded-3xl p-6 hover:shadow-md transition-shadow duration-300">
            
            {/* The Emote Container */}
            <div 
              className="rounded-xl shadow-inner border border-base-300 flex items-center justify-center overflow-hidden transition-colors duration-300 mb-6 relative"
              style={{ width: size, height: size, ...getPreviewBgStyle() }}
            >
              {emotes[size] && (
                <img 
                  src={emotes[size]} 
                  alt={`${size}x${size} Emote`} 
                  width={size} 
                  height={size}
                  className={`drop-shadow-sm ${isPixelArt ? "pixelated" : ""}`}
                  style={{ imageRendering: isPixelArt ? "pixelated" : "auto" }}
                />
              )}
            </div>
            
            {/* Info & Download Container */}
            <div className="w-full flex flex-col items-center mt-auto">
              <h4 className="font-extrabold text-foreground text-xl mb-1">{size}x{size}</h4>
              
              <div className="flex items-center gap-1.5 mb-5 bg-success/10 text-success px-3 py-1 rounded-full border border-success/20">
                <CheckCircle2 size={12} className="shrink-0" />
                <span className="text-xs font-bold tracking-wide">
                  {fileSizes[size] || "Processing..."}
                </span>
              </div>

              <button 
                onClick={() => downloadSingle(size, emotes[size])}
                className="btn btn-outline border-base-300 hover:bg-primary hover:border-primary hover:text-white w-full rounded-xl transition-all"
              >
                <Download size={18} className="mr-1" /> Download
              </button>
            </div>

          </div>
        ))}
      </div>
      
    </div>
  );
}