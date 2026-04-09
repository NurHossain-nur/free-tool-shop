"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  UploadCloud, 
  Trash2, 
  Download, 
  Image as ImageIcon, 
  Camera, 
  MapPin, 
  Settings, 
  Aperture, 
  Zap, 
  Sun, 
  Code2, 
  ShieldCheck,
  AlertCircle,
  FileJson,
  Maximize,
  RefreshCw,
  Info,
  Calendar,
  AlertTriangle,
  Globe
} from "lucide-react";
import exifr from "exifr";

// Helper to format bytes to MB/KB
const formatBytes = (bytes, decimals = 2) => {
  if (!+bytes) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
};

// Helper to format shutter speed
const formatShutterSpeed = (value) => {
  if (!value) return null;
  if (value >= 1) return `${value}s`;
  const fraction = Math.round(1 / value);
  return `1/${fraction}s`;
};

// Helper for JSON Syntax Highlighting
const highlightJSON = (jsonString) => {
  if (!jsonString) return "";
  let html = jsonString.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  html = html.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, (match) => {
    let cls = "text-[#F59E0B]"; // Numbers (Amber)
    if (/^"/.test(match)) {
      if (/:$/.test(match)) {
        cls = "text-[#38BDF8] font-medium"; // Keys (Sky Blue)
      } else {
        cls = "text-[#A3E635]"; // Strings (Lime)
      }
    } else if (/true|false/.test(match)) {
      cls = "text-[#F43F5E] font-medium"; // Booleans (Rose)
    } else if (/null/.test(match)) {
      cls = "text-[#94A3B8] italic"; // Null (Slate)
    }
    return `<span class="${cls}">${match}</span>`;
  });
  return html;
};

export default function ExifViewerClient() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });
  
  const [exifData, setExifData] = useState(null);
  const [rawExif, setRawExif] = useState(null);
  const [highlightedJson, setHighlightedJson] = useState("");
  const [privacyScore, setPrivacyScore] = useState({ level: "safe", message: "Clean" });
  
  // UI States
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isStripping, setIsStripping] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  const fileInputRef = useRef(null);

  // --- Processing Logic ---
  const processFile = async (selectedFile) => {
    if (!selectedFile) return;
    
    const validTypes = ["image/jpeg", "image/jpg", "image/tiff", "image/heic", "image/png"];
    if (!validTypes.includes(selectedFile.type) && !selectedFile.name.match(/\.(jpg|jpeg|tiff|heic)$/i)) {
      setError("Unsupported file format. Please upload JPG, TIFF, or HEIC.");
      return;
    }

    setIsProcessing(true);
    setError(null);
    setFile(selectedFile);

    try {
      const objectUrl = URL.createObjectURL(selectedFile);
      setPreviewUrl(objectUrl);
      
      const img = new Image();
      img.onload = () => setImageDimensions({ width: img.width, height: img.height });
      img.src = objectUrl;

      // Extract EXIF Data
      const parsedData = await exifr.parse(selectedFile, { 
        tiff: true, exif: true, gps: true, mergeOutput: true 
      });

      if (parsedData && Object.keys(parsedData).length > 0) {
        setExifData(parsedData);
        const jsonStr = JSON.stringify(parsedData, null, 2);
        setRawExif(jsonStr);
        setHighlightedJson(highlightJSON(jsonStr));

        // Calculate Privacy Risk
        if (parsedData.latitude || parsedData.longitude || parsedData.GPSLatitude) {
          setPrivacyScore({ level: "danger", message: "High Risk: Exact GPS Location Found" });
        } else if (parsedData.Make || parsedData.Model || parsedData.SerialNumber) {
          setPrivacyScore({ level: "warning", message: "Medium Risk: Camera/Device Info Found" });
        } else {
          setPrivacyScore({ level: "info", message: "Low Risk: Basic Settings Found" });
        }

      } else {
        setExifData(null);
        setRawExif(null);
        setHighlightedJson("");
        setPrivacyScore({ level: "safe", message: "100% Clean: No Metadata Found" });
      }
    } catch (err) {
      console.error(err);
      setError("Failed to parse metadata. The file might be corrupted or unsupported.");
      setExifData(null);
    } finally {
      setIsProcessing(false);
    }
    
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDrop = (e) => { e.preventDefault(); setIsDragging(false); processFile(e.dataTransfer.files?.[0]); };
  
  const handleClear = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null); setPreviewUrl(null); setExifData(null); setRawExif(null); setHighlightedJson("");
    setError(null); setImageDimensions({ width: 0, height: 0 }); setActiveTab("overview");
  };

  // --- Export Actions ---
  const handleStripExif = () => {
    if (!previewUrl || !imageDimensions.width) return;
    setIsStripping(true);

    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        const strippedDataUrl = canvas.toDataURL("image/jpeg", 1.0);
        const a = document.createElement("a");
        a.href = strippedDataUrl;
        a.download = `stripped_${file.name.replace(/\.[^/.]+$/, "")}.jpg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        setIsStripping(false);
      };
      img.onerror = () => {
        alert("Failed to process image. Browser may not support rendering this format natively.");
        setIsStripping(false);
      };
      img.src = previewUrl;
    } catch (err) {
      alert("Error stripping EXIF data.");
      setIsStripping(false);
    }
  };

  const handleDownloadJson = () => {
    if (!rawExif) return;
    const blob = new Blob([rawExif], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `metadata_${file.name.replace(/\.[^/.]+$/, "")}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // --- Reusable Stat Component ---
  const StatCard = ({ icon: Icon, label, value }) => {
    if (!value) return null; // Don't render if data is missing
    return (
      <div className="bg-base-100 p-3.5 rounded-xl border border-base-200 flex flex-col gap-1 shadow-sm hover:border-primary/30 transition-colors">
        <div className="flex items-center gap-1.5 text-foreground/60">
          <Icon size={14} />
          <span className="text-[11px] font-bold uppercase tracking-wider">{label}</span>
        </div>
        <span className="text-sm font-semibold text-foreground truncate" title={String(value)}>
          {value}
        </span>
      </div>
    );
  };

  return (
    <div className="glow-border bg-base-100 p-4 sm:p-6 lg:p-8 rounded-[2rem] shadow-2xl border border-base-200/60">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 text-primary rounded-xl">
            <Camera size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground leading-tight">EXIF Metadata Forensics</h2>
            <p className="text-sm text-foreground/60 font-medium">100% Private Client-Side Extraction</p>
          </div>
        </div>
        
        {file && (
          <button onClick={handleClear} className="btn btn-sm btn-outline border-base-300 text-foreground hover:bg-base-200">
            <RefreshCw size={14} /> Analyze New Image
          </button>
        )}
      </div>

      {error && (
        <div className="mb-6 bg-rose-500/10 border border-rose-500/30 text-rose-500 p-4 rounded-xl flex items-start gap-3">
          <AlertCircle size={20} className="shrink-0 mt-0.5" />
          <p className="text-sm font-semibold">{error}</p>
        </div>
      )}

      {!file ? (
        /* Upload Area */
        <div 
          className={`flex flex-col items-center justify-center p-12 min-h-[400px] border-2 border-dashed rounded-3xl transition-all duration-200 text-center cursor-pointer ${isDragging ? "border-primary bg-primary/5 scale-[1.02]" : "border-base-300 hover:border-primary hover:bg-base-200/50"}`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="w-20 h-20 bg-base-100 rounded-full shadow-md flex items-center justify-center mb-6">
            <UploadCloud size={32} className={`transition-colors ${isDragging ? "text-primary animate-bounce" : "text-foreground/50"}`} />
          </div>
          <h3 className="text-xl font-extrabold text-foreground mb-2">Drop your image here</h3>
          <p className="text-sm text-foreground/60 max-w-md mx-auto mb-6">
            Supports JPG, JPEG, TIFF, and HEIC files. Your image never leaves your device—all metadata extraction happens locally in your browser.
          </p>
          <button className="btn btn-primary px-8 rounded-full shadow-lg shadow-primary/30">Browse Files</button>
          <input type="file" ref={fileInputRef} onChange={(e) => processFile(e.target.files?.[0])} accept=".jpg,.jpeg,.tiff,.heic,image/jpeg,image/tiff,image/heic" className="hidden" />
        </div>
      ) : (
        /* Results Dashboard */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Preview & Privacy Hub */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Image Preview Card */}
            <div className="bg-base-200 rounded-3xl border border-base-300 overflow-hidden shadow-inner flex flex-col relative group">
              <div className="aspect-square bg-black/5 relative flex items-center justify-center overflow-hidden">
                {isProcessing ? (
                  <span className="loading loading-spinner text-primary loading-lg"></span>
                ) : (
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-contain backdrop-blur-sm" />
                )}
              </div>
              <div className="p-5 bg-base-100 border-t border-base-200 flex flex-col gap-2">
                <h4 className="font-bold text-foreground text-sm truncate" title={file.name}>{file.name}</h4>
                <div className="flex flex-wrap gap-2 mt-1">
                  <span className="badge badge-sm badge-outline text-foreground/70 font-mono font-bold">
                    {formatBytes(file.size)}
                  </span>
                  {imageDimensions.width > 0 && (
                    <span className="badge badge-sm badge-outline text-foreground/70 font-mono font-bold">
                      {imageDimensions.width} × {imageDimensions.height}
                    </span>
                  )}
                </div>
              </div>

              {/* Privacy Threat Badge Over Image */}
              {!isProcessing && privacyScore.level !== "safe" && (
                <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-lg flex items-center gap-1.5 animate-in fade-in zoom-in duration-300 ${privacyScore.level === "danger" ? "bg-rose-500" : privacyScore.level === "warning" ? "bg-amber-500" : "bg-blue-500"}`}>
                  <AlertTriangle size={12} /> {privacyScore.message}
                </div>
              )}
            </div>

            {/* Privacy Actions */}
            <div className="flex flex-col gap-3 bg-base-200/50 p-5 rounded-3xl border border-base-300">
              <h3 className="text-sm font-bold text-foreground mb-1 flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-500"/> Privacy Center
              </h3>
              <p className="text-xs text-foreground/60 leading-relaxed mb-2">
                Destroy all tracking data, GPS coordinates, and camera history by downloading a stripped copy.
              </p>
              <button 
                onClick={handleStripExif}
                disabled={isStripping || isProcessing || privacyScore.level === "safe"}
                className="btn w-full bg-emerald-500 hover:bg-emerald-600 text-white border-none rounded-xl shadow-lg shadow-emerald-500/20 group disabled:opacity-50 disabled:shadow-none"
              >
                {isStripping ? <span className="loading loading-spinner loading-sm"></span> : <Download size={18} className="group-hover:-translate-y-0.5 transition-transform" />}
                Strip EXIF & Download
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Metadata Results */}
          <div className="lg:col-span-8 flex flex-col min-h-[500px]">
            
            {/* Tabs */}
            <div className="flex bg-base-200 rounded-xl p-1 mb-6 shadow-inner w-full sm:w-max">
              <button 
                onClick={() => setActiveTab("overview")}
                className={`flex-1 sm:px-6 flex items-center justify-center gap-2 py-2 text-sm font-bold rounded-lg transition-all duration-300 ${activeTab === "overview" ? "bg-base-100 text-primary shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
              >
                <Settings size={16} /> Forensics
              </button>
              <button 
                onClick={() => setActiveTab("raw")}
                disabled={!exifData}
                className={`flex-1 sm:px-6 flex items-center justify-center gap-2 py-2 text-sm font-bold rounded-lg transition-all duration-300 ${activeTab === "raw" ? "bg-base-100 text-primary shadow-sm" : "text-foreground/60 hover:text-foreground disabled:opacity-50"}`}
              >
                <Code2 size={16} /> Raw Metadata
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 bg-base-200/30 rounded-3xl border border-base-300/50 p-6 shadow-sm">
              
              {isProcessing ? (
                <div className="flex flex-col items-center justify-center h-full text-foreground/50 gap-3 min-h-[300px]">
                  <span className="loading loading-spinner loading-md text-primary"></span>
                  <p className="font-bold">Analyzing Binary Data...</p>
                </div>
              ) : !exifData ? (
                /* Empty State */
                <div className="flex flex-col items-center justify-center h-full text-center px-4 min-h-[300px] animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mb-5">
                    <ShieldCheck size={40} className="text-emerald-500" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-foreground mb-2">No Metadata Found</h3>
                  <p className="text-foreground/60 max-w-sm text-sm leading-relaxed">
                    This image is perfectly clean! We could not find any EXIF, camera, or location tracking data hidden in this file.
                  </p>
                </div>
              ) : activeTab === "overview" ? (
                /* Parsed Data Grid */
                <div className="space-y-8 animate-in fade-in duration-300">
                  
                  {/* Location Data - Render First if exists */}
                  {(exifData.latitude || exifData.longitude || exifData.GPSLatitude) && (
                    <div>
                      <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2 border-b border-base-300 pb-2">
                        <MapPin size={16} className="text-rose-500"/> GPS Location Tracking
                      </h3>
                      <div className="bg-rose-500/5 border border-rose-500/20 rounded-2xl p-2 shadow-sm overflow-hidden flex flex-col">
                        <div className="p-3 flex justify-between items-center">
                          <div>
                            <p className="text-xs font-bold text-rose-500 uppercase tracking-wider mb-0.5">Exact Coordinates Found</p>
                            <p className="text-sm font-mono font-medium text-foreground">
                              {exifData.latitude?.toFixed(6) || "N/A"}, {exifData.longitude?.toFixed(6) || "N/A"}
                            </p>
                          </div>
                        </div>
                        {/* Live Embedded Map */}
                        {exifData.latitude && exifData.longitude && (
                          <div className="w-full h-[200px] rounded-xl overflow-hidden mt-2 bg-base-200">
                            <iframe 
                              width="100%" 
                              height="100%" 
                              style={{ border: 0 }} 
                              loading="lazy" 
                              allowFullScreen 
                              src={`https://maps.google.com/maps?q=${exifData.latitude},${exifData.longitude}&z=15&output=embed`}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Camera Details */}
                  <div>
                    <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2 border-b border-base-300 pb-2">
                      <Camera size={16} className="text-primary"/> Camera & Origins
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <StatCard icon={Camera} label="Make" value={exifData.Make} />
                      <StatCard icon={ImageIcon} label="Model" value={exifData.Model} />
                      <StatCard icon={Calendar} label="Date Taken" value={exifData.DateTimeOriginal ? new Date(exifData.DateTimeOriginal).toLocaleDateString() : null} />
                      <StatCard icon={Aperture} label="Lens" value={exifData.LensModel} />
                      <StatCard icon={Code2} label="Software" value={exifData.Software} />
                      <StatCard icon={Globe} label="Color Space" value={exifData.ColorSpace} />
                    </div>
                  </div>

                  {/* Exposure Settings */}
                  <div>
                    <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2 border-b border-base-300 pb-2">
                      <Sun size={16} className="text-amber-500"/> Exposure & Settings
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <StatCard icon={Zap} label="ISO" value={exifData.ISO} />
                      <StatCard icon={Aperture} label="F-Stop" value={exifData.FNumber ? `f/${exifData.FNumber}` : null} />
                      <StatCard icon={Settings} label="Shutter" value={formatShutterSpeed(exifData.ExposureTime)} />
                      <StatCard icon={Maximize} label="Focal Len" value={exifData.FocalLength ? `${exifData.FocalLength}mm` : null} />
                      <StatCard icon={Zap} label="Flash" value={exifData.Flash} />
                    </div>
                  </div>

                </div>
              ) : (
                /* Raw JSON View (IDE Style) */
                <div className="flex flex-col h-full animate-in fade-in duration-300">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                      <FileJson size={16} className="text-accent"/> Full Metadata Dump
                    </h3>
                    <button onClick={handleDownloadJson} className="btn btn-xs btn-outline border-base-300">
                      <Download size={12} className="mr-1"/> Export JSON
                    </button>
                  </div>
                  <div className="flex-1 bg-[#0F172A] rounded-2xl shadow-inner border border-gray-800 overflow-hidden relative min-h-[400px]">
                    <pre
                      className="absolute inset-0 w-full h-full p-5 font-mono text-[12px] leading-relaxed outline-none overflow-auto whitespace-pre text-gray-300"
                      dangerouslySetInnerHTML={{ __html: highlightedJson || rawExif }}
                    />
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      )}

    </div>
  );
}