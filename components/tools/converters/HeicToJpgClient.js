"use client";

import React, { useState, useRef } from "react";
import { UploadCloud, FileImage, Trash2, Download, Loader2, Settings, Archive } from "lucide-react";

export default function HeicToJpgClient() {
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [format, setFormat] = useState("jpeg"); // 'jpeg' or 'png'
  const [quality, setQuality] = useState(90); // 1 to 100
  const fileInputRef = useRef(null);

  // --- Helper: Format File Size ---
  const formatBytes = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  // --- Drag & Drop Handlers ---
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const processSelectedFiles = (selectedFiles) => {
    const newFiles = Array.from(selectedFiles)
      .filter((file) => file.name.toLowerCase().endsWith(".heic") || file.name.toLowerCase().endsWith(".heif"))
      .map((file) => ({
        id: crypto.randomUUID(),
        file,
        status: "idle", 
        url: null,
        error: null,
      }));

    setFiles((prev) => [...prev, ...newFiles]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    processSelectedFiles(e.dataTransfer.files);
  };

  // --- File Actions ---
  const removeFile = (id) => {
    setFiles((prev) => {
      const fileToRemove = prev.find((f) => f.id === id);
      if (fileToRemove?.url) URL.revokeObjectURL(fileToRemove.url); 
      return prev.filter((f) => f.id !== id);
    });
  };

  const clearAll = () => {
    files.forEach(f => f.url && URL.revokeObjectURL(f.url));
    setFiles([]);
  };

  const convertFile = async (id) => {
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "converting", error: null } : f)));

    try {
      const heic2any = (await import("heic2any")).default;
      const fileObj = files.find((f) => f.id === id).file;
      
      const convertedBlob = await heic2any({
        blob: fileObj,
        toType: `image/${format}`,
        quality: format === "jpeg" ? quality / 100 : undefined, // Quality only applies to JPEG
      });

      const finalBlob = Array.isArray(convertedBlob) ? convertedBlob[0] : convertedBlob;
      const url = URL.createObjectURL(finalBlob);

      setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "done", url } : f)));
    } catch (error) {
      setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "error", error: "Failed" } : f)));
    }
  };

  const convertAll = () => {
    const idleFiles = files.filter((f) => f.status === "idle" || f.status === "error");
    idleFiles.forEach((f) => convertFile(f.id));
  };

  // --- Download All as ZIP ---
  const downloadAllZip = async () => {
    const doneFiles = files.filter(f => f.status === "done");
    if (doneFiles.length === 0) return;

    try {
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();

      // Fetch all blobs and add to zip
      await Promise.all(doneFiles.map(async (f) => {
        const response = await fetch(f.url);
        const blob = await response.blob();
        const ext = format === "jpeg" ? "jpg" : "png";
        const filename = f.file.name.replace(/\.heic$|\.heif$/i, `.${ext}`);
        zip.file(filename, blob);
      }));

      const zipBlob = await zip.generateAsync({ type: "blob" });
      const zipUrl = URL.createObjectURL(zipBlob);
      
      const a = document.createElement('a');
      a.href = zipUrl;
      a.download = `Converted_Images_${new Date().getTime()}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(zipUrl);
    } catch (error) {
      console.error("Failed to create ZIP", error);
      alert("Something went wrong while creating the ZIP file.");
    }
  };

  const allDone = files.length > 0 && files.every(f => f.status === "done");

  return (
    <div className="space-y-8">
      {/* Settings Panel */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex items-center gap-2 text-primary font-semibold">
          <Settings size={20} />
          <span>Conversion Settings</span>
        </div>
        
        <div className="flex flex-col md:flex-row gap-6 w-full md:w-auto text-foreground">
          {/* Format Toggle */}
          <div className="form-control">
            <label className="label cursor-pointer space-x-3">
              <span className="label-text font-medium">Format:</span>
              <select 
                className="select select-bordered select-sm w-24" 
                value={format} 
                onChange={(e) => setFormat(e.target.value)}
              >
                <option value="jpeg">JPG</option>
                <option value="png">PNG</option>
              </select>
            </label>
          </div>

          {/* Quality Slider (Only show if JPG is selected) */}
          {format === "jpeg" && (
            <div className="form-control w-full md:w-48">
              <label className="label pt-0 pb-1">
                <span className="label-text font-medium">Quality: {quality}%</span>
              </label>
              <input 
                type="range" 
                min="10" 
                max="100" 
                value={quality} 
                className="range range-primary range-xs" 
                onChange={(e) => setQuality(Number(e.target.value))}
              />
            </div>
          )}
        </div>
      </div>

      {/* Drag & Drop Zone */}
      <div
        className={`glow-border relative flex flex-col items-center justify-center w-full p-12 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-200 bg-base-200 ${
          isDragging ? "border-primary bg-primary/5 scale-[1.01]" : "border-gray-300 hover:border-primary hover:bg-base-100"
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <UploadCloud className={`w-16 h-16 mb-4 transition-colors ${isDragging ? "text-primary" : "text-gray-400"}`} />
        <h3 className="text-xl font-semibold mb-2 text-foreground">
          Drag & Drop HEIC files here
        </h3>
        <p className="text-sm text-gray-500 mb-4">or click to browse from your device</p>
        <button className="btn btn-primary">Select Images</button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={(e) => processSelectedFiles(e.target.files)}
          className="hidden"
          multiple
          accept=".heic,.heif"
        />
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              Queue ({files.length})
              <button onClick={clearAll} className="text-xs text-error hover:underline ml-2 font-normal">
                Clear All
              </button>
            </h3>
            
            <div className="flex gap-2 w-full sm:w-auto">
              {files.some((f) => f.status === "idle" || f.status === "error") && (
                <button onClick={convertAll} className="btn btn-primary btn-sm flex-1 sm:flex-none">
                  Convert All
                </button>
              )}
              {files.filter(f => f.status === "done").length > 1 && (
                <button onClick={downloadAllZip} className="btn btn-accent btn-sm text-white flex-1 sm:flex-none flex items-center gap-1">
                  <Archive size={16} />
                  Download ZIP
                </button>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {files.map((file) => (
              <div
                key={file.id}
                className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
                  file.status === "done" ? "bg-green-50/50 border-green-100" : "bg-base-200 border-transparent"
                }`}
              >
                <div className="flex items-center space-x-4 overflow-hidden">
                  {/* Thumbnail Preview or Icon */}
                  <div className="w-12 h-12 shrink-0 bg-white rounded-md shadow-sm flex items-center justify-center overflow-hidden text-primary">
                    {file.url ? (
                      <img src={file.url} alt="preview" className="w-full h-full object-cover" />
                    ) : (
                      <FileImage size={24} />
                    )}
                  </div>
                  <div className="truncate pr-4">
                    <p className="text-sm font-medium text-foreground truncate">
                      {file.file.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatBytes(file.file.size)} 
                      {file.status === "done" && <span className="text-green-600 ml-2 font-medium">✓ Ready</span>}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  {(file.status === "idle" || file.status === "error") && (
                    <button
                      onClick={() => convertFile(file.id)}
                      className="btn btn-sm btn-outline text-primary border-primary hover:bg-primary hover:border-primary"
                    >
                      {file.status === "error" ? "Retry" : "Convert"}
                    </button>
                  )}

                  {file.status === "converting" && (
                    <span className="flex items-center space-x-2 text-primary px-3 py-1 bg-white rounded-md shadow-sm">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span className="text-sm font-medium hidden sm:inline">Processing...</span>
                    </span>
                  )}

                  {file.status === "done" && (
                    <a
                      href={file.url}
                      download={file.file.name.replace(/\.heic$|\.heif$/i, format === "jpeg" ? ".jpg" : ".png")}
                      className="btn btn-sm bg-primary hover:bg-primary-focus border-none text-white flex items-center space-x-1"
                    >
                      <Download size={16} />
                      <span className="hidden sm:inline">Download</span>
                    </a>
                  )}

                  <button
                    onClick={() => removeFile(file.id)}
                    className="p-2 text-gray-400 hover:text-error transition-colors rounded-md hover:bg-red-50 ml-1"
                    title="Remove file"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}