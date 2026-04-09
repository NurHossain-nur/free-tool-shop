"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  UploadCloud, 
  Image as ImageIcon, 
  Video, 
  Trash2, 
  Smartphone, 
  Grid3X3, 
  Maximize, 
  Minimize, 
  Volume2, 
  VolumeX 
} from "lucide-react";
import { FaInstagram, FaYoutube } from "react-icons/fa";

export default function SafeZoneClient() {
  const [media, setMedia] = useState(null); // { file, type, url }
  const [isDragging, setIsDragging] = useState(false);
  const [platform, setPlatform] = useState("tiktok"); // 'tiktok', 'reels', 'shorts'
  const [opacity, setOpacity] = useState(60); // 0 to 100
  
  // --- PRO FEATURES STATE ---
  const [fitMode, setFitMode] = useState("cover"); // 'cover' or 'contain'
  const [showGrid, setShowGrid] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const fileInputRef = useRef(null);

  // Cleanup object URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      if (media?.url) {
        URL.revokeObjectURL(media.url);
      }
    };
  }, [media]);

  // --- Handlers ---
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const processFile = (file) => {
    if (!file) return;

    const isVideo = file.type.startsWith("video/");
    const isImage = file.type.startsWith("image/");

    if (!isVideo && !isImage) {
      alert("Please upload a valid image or video file.");
      return;
    }

    if (media?.url) {
      URL.revokeObjectURL(media.url);
    }

    const url = URL.createObjectURL(file);
    setMedia({
      file,
      type: isVideo ? "video" : "image",
      url,
    });
    // Reset pro settings on new upload
    setIsMuted(true);
    setFitMode("cover");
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

  const handleReset = () => {
    if (media?.url) {
      URL.revokeObjectURL(media.url);
    }
    setMedia(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // --- Safe Zone Overlay Renderers ---
  const renderSafeZones = () => {
    const overlayStyle = "absolute bg-red-500/80 backdrop-blur-sm border border-red-400 flex items-center justify-center pointer-events-none transition-all duration-300";
    const textStyle = "text-white font-bold text-[10px] sm:text-xs uppercase tracking-widest opacity-90 rotate-[-90deg] sm:rotate-0 drop-shadow-md";

    switch (platform) {
      case "tiktok":
        return (
          <>
            {/* Top Header */}
            <div className={`${overlayStyle} top-0 left-0 w-full h-[10%] rounded-b-xl`}>
              <span className={textStyle}>Following | For You</span>
            </div>
            {/* Right Icons */}
            <div className={`${overlayStyle} bottom-[20%] right-2 w-[14%] h-[40%] rounded-full`}>
              <span className={textStyle}>Icons</span>
            </div>
            {/* Bottom Block */}
            <div className={`${overlayStyle} bottom-0 left-0 w-full h-[20%] rounded-t-xl`}>
              <span className={textStyle}>Username & Caption</span>
            </div>
          </>
        );
      case "reels":
        return (
          <>
            <div className={`${overlayStyle} bottom-[18%] right-2 w-[12%] h-[35%] rounded-full`}>
              <span className={textStyle}>Icons</span>
            </div>
            <div className={`${overlayStyle} bottom-0 left-0 w-full h-[18%] rounded-t-xl`}>
              <span className={textStyle}>Username & Caption</span>
            </div>
          </>
        );
      case "shorts":
        return (
          <>
            <div className={`${overlayStyle} bottom-[15%] right-2 w-[14%] h-[45%] rounded-full`}>
              <span className={textStyle}>Icons</span>
            </div>
            <div className={`${overlayStyle} bottom-0 left-0 w-full h-[15%] rounded-t-xl`}>
              <span className={textStyle}>Title & Channel</span>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  // --- Initial Upload View ---
  if (!media) {
    return (
      <div
        className={`glow-border relative flex flex-col items-center justify-center w-full p-12 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-200 bg-base-200 ${
          isDragging ? "border-primary bg-primary/5 scale-[1.01]" : "border-gray-300 hover:border-primary hover:bg-base-100"
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="flex gap-4 mb-4">
          <ImageIcon className={`w-12 h-12 transition-colors ${isDragging ? "text-primary" : "text-gray-400"}`} />
          <Video className={`w-12 h-12 transition-colors ${isDragging ? "text-primary" : "text-gray-400"}`} />
        </div>
        <h3 className="text-xl font-semibold mb-2 text-foreground text-center">
          Upload Image or Video
        </h3>
        <p className="text-sm text-gray-500 mb-6 text-center max-w-md">
          Drag & drop your content to check if it fits perfectly within the safe zones for TikTok, Instagram Reels, and YouTube Shorts.
        </p>
        <button className="btn btn-primary px-8">Browse Files</button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileInput}
          className="hidden"
          accept="image/*,video/mp4,video/quicktime,video/webm"
        />
      </div>
    );
  }

  // --- Active Tool View ---
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
      
      {/* LEFT COLUMN: Controls */}
      <div className="glow-border bg-base-200 p-6 sm:p-8 rounded-2xl shadow-sm space-y-8 border border-base-300">
        
        {/* 1. Platform Selection */}
        <div>
          <h3 className="text-xl font-bold text-foreground mb-4">1. Select Platform</h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setPlatform("tiktok")}
              className={`btn flex-1 ${platform === "tiktok" ? "btn-primary" : "btn-outline border-base-300 bg-white"}`}
            >
              <Smartphone size={18} /> TikTok
            </button>
            <button
              onClick={() => setPlatform("reels")}
              className={`btn flex-1 ${platform === "reels" ? "btn-primary bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 border-none text-white hover:opacity-90" : "btn-outline border-base-300 bg-white"}`}
            >
              <FaInstagram size={18} /> Reels
            </button>
            <button
              onClick={() => setPlatform("shorts")}
              className={`btn flex-1 ${platform === "shorts" ? "bg-red-600 hover:bg-red-700 border-none text-white" : "btn-outline border-base-300 bg-white"}`}
            >
              <FaYoutube size={18} /> Shorts
            </button>
          </div>
        </div>

        {/* 2. Pro Creator Tools */}
        <div>
          <h3 className="text-xl font-bold text-foreground mb-4">2. Pro Composition Tools</h3>
          <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-row">
            <button
              onClick={() => setFitMode(fitMode === "cover" ? "contain" : "cover")}
              className={`btn flex-1 ${fitMode === "contain" ? "btn-secondary text-white" : "btn-outline border-base-300 bg-white"}`}
              title="Toggle between cropping the video or showing black bars"
            >
              {fitMode === "cover" ? <Minimize size={16} /> : <Maximize size={16} />}
              {fitMode === "cover" ? "Fit (Show Bars)" : "Fill (Crop)"}
            </button>
            
            <button
              onClick={() => setShowGrid(!showGrid)}
              className={`btn flex-1 ${showGrid ? "btn-secondary text-white" : "btn-outline border-base-300 bg-white"}`}
            >
              <Grid3X3 size={16} /> Grid
            </button>

            {media.type === "video" && (
              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`btn flex-1 sm:max-w-[120px] ${!isMuted ? "btn-secondary text-white" : "btn-outline border-base-300 bg-white"}`}
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                {isMuted ? "Unmute" : "Mute"}
              </button>
            )}
          </div>
        </div>

        {/* 3. Opacity Slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-bold text-foreground">3. Danger Zone Opacity</h3>
            <span className="text-sm font-semibold text-primary">{opacity}%</span>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            Adjust the slider to peek underneath the UI elements.
          </p>
          <input
            type="range"
            min="0"
            max="100"
            value={opacity}
            onChange={(e) => setOpacity(Number(e.target.value))}
            className="range range-primary"
          />
        </div>

        {/* File Info & Reset */}
        <div className="pt-6 border-t border-gray-300/50 flex justify-between items-center">
          <div className="text-sm text-foreground font-medium truncate pr-4">
            File: <span className="text-gray-500">{media.file.name}</span>
          </div>
          <button
            onClick={handleReset}
            className="btn btn-sm btn-outline text-error hover:bg-error hover:border-error hover:text-white shrink-0"
          >
            <Trash2 size={16} /> Reset
          </button>
        </div>
      </div>

      {/* RIGHT COLUMN: Device Preview */}
      <div className="flex flex-col items-center justify-center bg-gray-50/50 p-6 rounded-2xl border border-gray-100">
        <h3 className="text-lg font-bold text-foreground mb-4 capitalize">
          {platform} Preview
        </h3>
        
        {/* Mobile Device Container */}
        <div className="relative w-full max-w-[320px] sm:max-w-[350px] aspect-[9/16] bg-black rounded-[2.5rem] sm:rounded-[3rem] border-[8px] sm:border-[12px] border-gray-900 overflow-hidden shadow-2xl mx-auto ring-4 ring-gray-200">
          
          {/* Media Content */}
          {media.type === "video" ? (
            <video
              src={media.url}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className={`w-full h-full transition-all duration-300 ${fitMode === "cover" ? "object-cover" : "object-contain"}`}
            />
          ) : (
            <img
              src={media.url}
              alt="Uploaded media preview"
              className={`w-full h-full transition-all duration-300 ${fitMode === "cover" ? "object-cover" : "object-contain"}`}
            />
          )}

          {/* Authentic Bottom Shadow Gradient */}
          <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none"></div>

          {/* Rule of Thirds Grid Overlay */}
          {showGrid && (
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none border border-white/20">
              <div className="border-r border-b border-white/30"></div>
              <div className="border-r border-b border-white/30"></div>
              <div className="border-b border-white/30"></div>
              <div className="border-r border-b border-white/30"></div>
              <div className="border-r border-b border-white/30"></div>
              <div className="border-b border-white/30"></div>
              <div className="border-r border-white/30"></div>
              <div className="border-r border-white/30"></div>
              <div></div>
            </div>
          )}

          {/* Safe Zone Overlays */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{ opacity: opacity / 100 }}
          >
            {renderSafeZones()}
          </div>
          
          {/* Fake Device Notch (Aesthetics) */}
          <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20 pointer-events-none">
            <div className="w-1/3 h-5 bg-gray-900 rounded-b-xl"></div>
          </div>
        </div>
        
        <p className="text-xs text-gray-400 mt-6 text-center max-w-xs">
          Red areas indicate where platform UI will block your content. Use the Pro tools to adjust your composition.
        </p>
      </div>

    </div>
  );
}