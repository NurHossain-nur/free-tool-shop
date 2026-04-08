"use client";

import React, { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function QrCodeGenerator() {
  // --- State for QR Code Features ---
  const [text, setText] = useState("https://www.freetoolshop.com");
  const [size, setSize] = useState(256);
  const [bgColor, setBgColor] = useState("#ffffff");
  const [fgColor, setFgColor] = useState("#000000");
  const [includeMargin, setIncludeMargin] = useState(true);
  
  // Logo State
  const [logoEnabled, setLogoEnabled] = useState(false);
  const [logoUrl, setLogoUrl] = useState("");
  
  const qrRef = useRef(null); // Removed <HTMLDivElement>

  // --- Handlers ---
  const handleLogoUpload = (e) => { // Removed React.ChangeEvent type
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setLogoUrl(url);
      setLogoEnabled(true);
    }
  };

  const downloadQRCode = () => {
    if (!qrRef.current) return;
    const canvas = qrRef.current.querySelector("canvas"); 
    if (!canvas) return;

    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");
    
    let downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = "freetoolshop-qrcode.png";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 p-4">
      {/* LEFT COLUMN: Controls */}
      <div className="bg-base-100 p-6 rounded-lg shadow-md space-y-6">
        <h2 className="text-2xl font-bold text-primary">Customize QR Code</h2>

        {/* URL/Text Input */}
        <div className="form-control w-full">
          <label className="label">
            <span className="label-text font-semibold">Enter URL or Text</span>
          </label>
          <input
            type="text"
            placeholder="https://example.com"
            className="input input-bordered w-full"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        {/* Color Pickers */}
        <div className="flex gap-4">
          <div className="form-control w-1/2">
            <label className="label">
              <span className="label-text">Foreground Color</span>
            </label>
            <input
              type="color"
              className="w-full h-12 cursor-pointer rounded-md border-gray-300"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
            />
          </div>
          <div className="form-control w-1/2">
            <label className="label">
              <span className="label-text">Background Color</span>
            </label>
            <input
              type="color"
              className="w-full h-12 cursor-pointer rounded-md border-gray-300"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
            />
          </div>
        </div>

        {/* Size Slider */}
        <div className="form-control w-full">
          <label className="label">
            <span className="label-text">Size ({size}px)</span>
          </label>
          <input
            type="range"
            min="128"
            max="512"
            value={size}
            className="range range-primary range-sm"
            onChange={(e) => setSize(Number(e.target.value))}
          />
        </div>

        {/* Toggles */}
        <div className="form-control">
          <label className="cursor-pointer label">
            <span className="label-text">Include White Margin</span>
            <input
              type="checkbox"
              className="toggle toggle-primary"
              checked={includeMargin}
              onChange={(e) => setIncludeMargin(e.target.checked)}
            />
          </label>
        </div>

        {/* Logo Upload */}
        <div className="form-control w-full">
          <label className="label">
            <span className="label-text font-semibold">Center Logo (Optional)</span>
          </label>
          <input
            type="file"
            accept="image/*"
            className="file-input file-input-bordered file-input-primary w-full"
            onChange={handleLogoUpload}
          />
          {logoEnabled && (
            <button 
              className="btn btn-sm btn-outline btn-error mt-2 w-fit"
              onClick={() => { setLogoEnabled(false); setLogoUrl(""); }}
            >
              Remove Logo
            </button>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: Live Preview */}
      <div className="bg-base-200 p-6 rounded-lg shadow-md flex flex-col items-center justify-center">
        <h3 className="text-xl font-bold mb-6 text-base-content">Live Preview</h3>
        
        {/* The QR Code Canvas Container */}
        <div 
          ref={qrRef} 
          className="bg-white p-4 rounded-xl shadow-inner mb-8 flex items-center justify-center overflow-hidden"
          style={{ width: 'fit-content', height: 'fit-content' }}
        >
          <QRCodeCanvas
            value={text || " "} // Fallback space if empty so it doesn't crash
            size={size}
            bgColor={bgColor}
            fgColor={fgColor}
            level={"H"} // High error correction level, crucial if adding logos
            includeMargin={includeMargin}
            imageSettings={
              logoEnabled && logoUrl
                ? {
                    src: logoUrl,
                    x: undefined,
                    y: undefined,
                    height: size * 0.2, // Logo takes up 20% of QR size
                    width: size * 0.2,
                    excavate: true, // Digs out the QR squares behind the logo
                  }
                : undefined
            }
          />
        </div>

        <button 
          onClick={downloadQRCode} 
          className="btn btn-primary btn-lg w-full max-w-xs"
          disabled={!text}
        >
          Download PNG
        </button>
      </div>
    </div>
  );
}