"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { 
  UploadCloud, 
  Trash2, 
  Download, 
  Settings2, 
  FileArchive, 
  AlertCircle,
  RefreshCw,
  Maximize,
  FileType,
  TrendingDown
} from "lucide-react";
import imageCompression from "browser-image-compression";
import JSZip from "jszip";
import { saveAs } from "file-saver";

// --- Helpers ---
const formatBytes = (bytes, decimals = 2) => {
  if (!+bytes) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
};

export default function ImageCompressorClient() {
  // --- State ---
  const [files, setFiles] = useState([]);
  
  // Global Pro Settings
  const [quality, setQuality] = useState(75);
  const [maxWidth, setMaxWidth] = useState("");
  const [outputFormat, setOutputFormat] = useState("original"); // 'original', 'image/webp', 'image/jpeg'
  
  // UI State
  const [isDragging, setIsDragging] = useState(false);
  const [isZipping, setIsZipping] = useState(false);
  
  const fileInputRef = useRef(null);
  const filesRef = useRef(files);

  // Keep a ref of current files for the debounced effect
  useEffect(() => {
    filesRef.current = files;
  }, [files]);

  // --- Core Compression Engine ---
  const processFiles = useCallback(async (filesToProcess, q, maxW, outFormat) => {
    // 1. Mark target files as compressing
    setFiles((prev) => 
      prev.map((p) => filesToProcess.find((f) => f.id === p.id) ? { ...p, isCompressing: true, error: null } : p)
    );

    // 2. Process each file
    for (let fileItem of filesToProcess) {
      const options = {
        maxSizeMB: 50, 
        initialQuality: q / 100,
        useWebWorker: true,
        alwaysKeepResolution: !maxW,
      };
      
      if (maxW && !isNaN(parseInt(maxW))) options.maxWidthOrHeight = parseInt(maxW);
      if (outFormat !== "original") options.fileType = outFormat;

      try {
        let compressedBlob = await imageCompression(fileItem.originalFile, options);
        
        // Smart Fallback: If compression made it larger (happens with already optimized tiny images), keep original unless format changed
        if (compressedBlob.size > fileItem.originalSize && outFormat === "original" && !maxW) {
            compressedBlob = fileItem.originalFile;
        }

        // Handle extension naming based on format
        let finalExtension = fileItem.originalFile.name.split('.').pop();
        if (outFormat === "image/webp") finalExtension = "webp";
        if (outFormat === "image/jpeg") finalExtension = "jpg";
        
        const newName = fileItem.originalFile.name.replace(/\.[^/.]+$/, "") + "_min." + finalExtension;

        setFiles((prev) => 
          prev.map((p) => {
            if (p.id === fileItem.id) {
              return { 
                ...p, 
                compressedFile: compressedBlob, 
                compressedSize: compressedBlob.size,
                downloadName: newName,
                isCompressing: false 
              };
            }
            return p;
          })
        );
      } catch (err) {
        console.error("Compression error:", err);
        setFiles((prev) => 
          prev.map((p) => p.id === fileItem.id ? { ...p, isCompressing: false, error: "Compression failed" } : p)
        );
      }
    }
  }, []);

  // --- Handle Global Setting Changes (Debounced) ---
  useEffect(() => {
    const timer = setTimeout(() => {
      if (filesRef.current.length > 0) {
        processFiles(filesRef.current, quality, maxWidth, outputFormat);
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [quality, maxWidth, outputFormat, processFiles]);

  // --- Input Handlers ---
  const handleFilesAdded = (newFiles) => {
    if (!newFiles || newFiles.length === 0) return;
    
    const validFiles = Array.from(newFiles).filter(f => f.type.match(/image\/(jpeg|png|webp)/i));
    if (validFiles.length === 0) {
      alert("Please upload valid image files (JPG, PNG, WEBP).");
      return;
    }

    const newFileItems = validFiles.map((f) => ({
      id: Math.random().toString(36).substring(7),
      originalFile: f,
      originalSize: f.size,
      compressedFile: null,
      compressedSize: null,
      downloadName: f.name,
      previewUrl: URL.createObjectURL(f),
      isCompressing: true,
      error: null
    }));

    setFiles((prev) => [...prev, ...newFileItems]);
    processFiles(newFileItems, quality, maxWidth, outputFormat);
    
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDrop = (e) => { 
    e.preventDefault(); setIsDragging(false); handleFilesAdded(e.dataTransfer.files); 
  };

  // --- Output Actions ---
  const handleClearAll = () => {
    files.forEach(f => URL.revokeObjectURL(f.previewUrl));
    setFiles([]);
  };

  const removeFile = (id) => {
    setFiles((prev) => {
      const fileToRemove = prev.find(f => f.id === id);
      if (fileToRemove) URL.revokeObjectURL(fileToRemove.previewUrl);
      return prev.filter(f => f.id !== id);
    });
  };

  const downloadSingle = (fileItem) => {
    if (!fileItem.compressedFile) return;
    saveAs(fileItem.compressedFile, fileItem.downloadName);
  };

  const downloadZip = async () => {
    if (files.length === 0) return;
    setIsZipping(true);
    
    try {
      const zip = new JSZip();
      let hasFiles = false;

      files.forEach((f) => {
        if (f.compressedFile) {
          zip.file(f.downloadName, f.compressedFile);
          hasFiles = true;
        }
      });

      if (!hasFiles) {
        alert("No compressed files ready to download.");
        return;
      }

      const content = await zip.generateAsync({ type: "blob" });
      saveAs(content, "optimized_images.zip");
    } catch (err) {
      alert("Failed to generate ZIP file.");
    } finally {
      setIsZipping(false);
    }
  };

  // --- Render Helpers ---
  const getSavingsPercentage = (original, compressed) => {
    if (!compressed) return 0;
    const savings = original - compressed;
    if (savings <= 0) return 0;
    return ((savings / original) * 100).toFixed(0);
  };

  // Calculate Total Analytics
  const totalOriginalSize = files.reduce((acc, curr) => acc + curr.originalSize, 0);
  const totalCompressedSize = files.reduce((acc, curr) => acc + (curr.compressedSize || curr.originalSize), 0);
  const totalSaved = Math.max(0, totalOriginalSize - totalCompressedSize);

  return (
    <div className="glow-border bg-base-100 p-4 sm:p-6 lg:p-8 rounded-[2rem] shadow-2xl border border-base-200/60">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-primary/10 text-primary rounded-xl">
          <FileArchive size={28} />
        </div>
        <div>
          <h2 className="text-2xl font-extrabold text-foreground tracking-tight">Image Compressor Pro</h2>
          <p className="text-sm text-foreground/60 font-medium">100% Client-Side • WEBP Conversion</p>
        </div>
      </div>

      {/* Pro Settings Panel */}
      <div className="bg-base-200/50 p-5 sm:p-6 rounded-2xl border border-base-300 mb-8 flex flex-col xl:flex-row gap-6 xl:items-center justify-between shadow-inner">
        <div className="flex items-center gap-2 text-foreground font-bold text-sm shrink-0">
          <Settings2 size={18} className="text-primary" /> Optimization Settings
        </div>
        
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Output Format (NEW) */}
          <div>
            <label className="text-xs font-bold text-foreground/70 uppercase tracking-wider mb-2 flex items-center gap-1">
              <FileType size={12} /> Convert Format
            </label>
            <select 
              value={outputFormat} 
              onChange={(e) => setOutputFormat(e.target.value)}
              className="select select-sm w-full bg-base-100 border-base-300 focus:border-primary focus:ring-0 text-foreground font-bold rounded-lg h-10"
            >
              <option value="original">Keep Original</option>
              <option value="image/webp">WebP (Best for SEO)</option>
              <option value="image/jpeg">JPEG</option>
            </select>
          </div>

          {/* Quality Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-foreground/70 uppercase tracking-wider">Quality</label>
              <span className="text-sm font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">{quality}%</span>
            </div>
            <input 
              type="range" min="10" max="100" step="5" value={quality} 
              onChange={(e) => setQuality(parseInt(e.target.value))}
              className="w-full accent-primary h-2 bg-base-300 rounded-lg appearance-none cursor-pointer mt-1.5"
            />
          </div>

          {/* Max Dimensions */}
          <div>
            <label className="text-xs font-bold text-foreground/70 uppercase tracking-wider mb-2 flex items-center gap-1">
              <Maximize size={12} /> Max Width (px)
            </label>
            <input 
              type="number" min="100" placeholder="e.g. 1920 (Optional)" value={maxWidth}
              onChange={(e) => setMaxWidth(e.target.value)}
              className="input input-sm w-full bg-base-100 border-base-300 focus:border-primary focus:ring-0 text-foreground font-mono font-bold rounded-lg h-10"
            />
          </div>
        </div>
      </div>

      {/* Dropzone */}
      <div 
        className={`flex flex-col items-center justify-center p-10 sm:p-14 border-2 border-dashed rounded-3xl transition-all duration-200 text-center cursor-pointer mb-8 ${isDragging ? "border-primary bg-primary/5 scale-[1.01]" : "border-base-300 hover:border-primary hover:bg-base-200/50"}`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="w-16 h-16 bg-base-100 rounded-full shadow-md flex items-center justify-center mb-4">
          <UploadCloud size={28} className={`transition-colors ${isDragging ? "text-primary animate-bounce" : "text-foreground/50"}`} />
        </div>
        <h3 className="text-xl font-extrabold text-foreground mb-1">Bulk Drag & Drop Images</h3>
        <p className="text-sm text-foreground/60 max-w-sm mx-auto mb-6">
          Supports JPG, PNG, and WEBP. Unlimited files, processed securely in your browser&apos;s memory.
        </p>
        <button className="btn btn-primary px-8 rounded-full shadow-lg shadow-primary/30">Browse Files</button>
        <input type="file" ref={fileInputRef} onChange={(e) => handleFilesAdded(e.target.files)} multiple accept="image/jpeg, image/png, image/webp" className="hidden" />
      </div>

      {/* Results Section */}
      {files.length > 0 && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* Macro Analytics Banner (NEW) */}
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500 text-white rounded-lg shadow-md shadow-emerald-500/30">
                <TrendingDown size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Total Bandwidth Saved</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-emerald-500 font-mono">{formatBytes(totalSaved)}</span>
                  <span className="text-sm font-bold text-emerald-500/70">
                    ({getSavingsPercentage(totalOriginalSize, totalCompressedSize)}% Reduction)
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <button onClick={handleClearAll} className="btn btn-sm btn-outline text-error border-error/30 hover:bg-error hover:border-error hover:text-white flex-1 sm:flex-none">
                <Trash2 size={14} className="mr-1" /> Clear All
              </button>
              <button onClick={downloadZip} disabled={isZipping || files.some(f => f.isCompressing)} className="btn btn-sm btn-accent text-white flex-1 sm:flex-none shadow-md">
                {isZipping ? <span className="loading loading-spinner loading-xs"></span> : <FileArchive size={14} className="mr-1" />}
                Download ZIP
              </button>
            </div>
          </div>

          {/* Live Results Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {files.map((f) => {
              const savingsPercent = getSavingsPercentage(f.originalSize, f.compressedSize);
              return (
                <div key={f.id} className="flex items-center gap-4 p-3 bg-base-200/50 border border-base-300 rounded-2xl hover:bg-base-200 transition-colors relative overflow-hidden group">
                  
                  {/* Thumbnail */}
                  <div className="w-16 h-16 shrink-0 bg-base-300 rounded-xl overflow-hidden relative flex items-center justify-center">
                    <img src={f.previewUrl} alt="preview" className="w-full h-full object-cover" />
                    {f.isCompressing && (
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                        <RefreshCw size={16} className="text-white animate-spin" />
                      </div>
                    )}
                  </div>

                  {/* File Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-sm font-bold text-foreground truncate pr-2" title={f.originalFile.name}>
                        {f.originalFile.name}
                      </p>
                      <button onClick={() => removeFile(f.id)} className="text-foreground/30 hover:text-error transition-colors shrink-0">
                        <Trash2 size={14} />
                      </button>
                    </div>

                    {f.error ? (
                      <div className="flex items-center gap-1 text-xs font-bold text-error">
                        <AlertCircle size={12} /> {f.error}
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-[11px] font-mono">
                        <span className="text-foreground/50 line-through">{formatBytes(f.originalSize)}</span>
                        <span className="text-foreground/30">→</span>
                        {f.isCompressing ? (
                          <span className="text-primary font-bold animate-pulse">Compressing...</span>
                        ) : (
                          <span className="text-foreground font-bold">{formatBytes(f.compressedSize)}</span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Savings Badge & Download */}
                  {!f.isCompressing && !f.error && f.compressedSize && (
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      {savingsPercent > 0 ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-success/10 text-success border border-success/20 whitespace-nowrap">
                          ⬇ {savingsPercent}% Saved
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-base-300 text-foreground/50 border border-base-300 whitespace-nowrap">
                          Already Optimized
                        </span>
                      )}
                      <button 
                        onClick={() => downloadSingle(f)} 
                        className="p-1.5 bg-base-100 border border-base-300 rounded-lg text-foreground hover:text-primary hover:border-primary/50 transition-all shadow-sm"
                        title={`Download ${f.downloadName}`}
                      >
                        <Download size={14} />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          
        </div>
      )}

    </div>
  );
}