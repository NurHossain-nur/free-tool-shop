"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { 
  ShieldCheck, UploadCloud, Download, Image as ImageIcon, 
  Brush, Square, Undo, Trash2, Droplets, Grid3X3,
  ZoomIn, Settings2, Move, Eye, Eraser, Focus
} from "lucide-react";

export default function ImageBlurClient() {
  // --- Core Image State ---
  const [imageSrc, setImageSrc] = useState(null);
  const [imageObj, setImageObj] = useState(null);

  // --- Interaction State ---
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isSpaceDown, setIsSpaceDown] = useState(false);
  const [isPanning, setIsPanning] = useState(false);
  const [startPan, setStartPan] = useState({ x: 0, y: 0 });
  const [isDrawing, setIsDrawing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isPeeking, setIsPeeking] = useState(false); // The "Peek" feature

  // --- Tool State ---
  const [activeTool, setActiveTool] = useState("box"); // 'brush' | 'box' | 'pan'
  const [appMode, setAppMode] = useState("redact"); // 'redact' (hide selection) | 'spotlight' (hide everything ELSE)
  const [effect, setEffect] = useState("pixelate"); // 'blur' | 'pixelate' | 'blackout'
  const [intensity, setIntensity] = useState(40); // 1 - 100
  const [brushSize, setBrushSize] = useState(40); // 5 - 200

  // --- History & Mask State ---
  const [actions, setActions] = useState([]);
  const [currentAction, setCurrentAction] = useState(null);

  // --- Refs ---
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const effectCanvasRef = useRef(null);
  const maskCanvasRef = useRef(null);
  const cursorRef = useRef(null);
  const fileInputRef = useRef(null);

  // --- Initialization & Event Listeners ---
  useEffect(() => {
    const handleKeyDown = (e) => { if (e.code === "Space") setIsSpaceDown(true); };
    const handleKeyUp = (e) => { if (e.code === "Space") setIsSpaceDown(false); };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    if (!effectCanvasRef.current) effectCanvasRef.current = document.createElement("canvas");
    if (!maskCanvasRef.current) maskCanvasRef.current = document.createElement("canvas");

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // --- Wheel Zoom Logic ---
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleWheel = (e) => {
      e.preventDefault();
      const zoomFactor = 0.08;
      const delta = e.deltaY < 0 ? 1 + zoomFactor : 1 - zoomFactor;
      
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      setScale((prevScale) => {
        const newScale = Math.min(Math.max(0.1, prevScale * delta), 20);
        setPan((prevPan) => ({
          x: mouseX - (mouseX - prevPan.x) * (newScale / prevScale),
          y: mouseY - (mouseY - prevPan.y) * (newScale / prevScale)
        }));
        return newScale;
      });
    };

    canvas.addEventListener("wheel", handleWheel, { passive: false });
    return () => canvas.removeEventListener("wheel", handleWheel);
  }, [imageObj]);

  // --- File Upload Handling ---
  const handleFileChange = (e) => { if (e.target.files?.length > 0) processFile(e.target.files[0]); };
  const handleDrop = (e) => { 
    e.preventDefault(); 
    setIsDragging(false);
    if (e.dataTransfer.files?.length > 0) processFile(e.dataTransfer.files[0]); 
  };
  
  const processFile = (file) => {
    if (!file.type.startsWith("image/")) { alert("Please upload a valid image file."); return; }
    const url = URL.createObjectURL(file);
    setImageSrc(url);
    setActions([]);
    setCurrentAction(null);
    
    const img = new Image();
    img.onload = () => {
      setImageObj(img);
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const scaleX = rect.width / img.width;
        const scaleY = rect.height / img.height;
        const initialScale = Math.min(scaleX, scaleY) * 0.95;
        setScale(initialScale);
        setPan({
          x: (rect.width - img.width * initialScale) / 2,
          y: (rect.height - img.height * initialScale) / 2
        });
      }
    };
    img.src = url;
  };

  // --- Pre-Compute Effect Layer ---
  useEffect(() => {
    if (!imageObj || !effectCanvasRef.current) return;
    
    const canvas = effectCanvasRef.current;
    canvas.width = imageObj.width;
    canvas.height = imageObj.height;
    const ctx = canvas.getContext("2d");

    if (effect === "blur") {
      ctx.filter = `blur(${intensity}px)`;
      ctx.drawImage(imageObj, 0, 0);
    } else if (effect === "pixelate") {
      const blockSize = Math.max(2, Math.floor((intensity / 100) * 100)); 
      const w = Math.ceil(imageObj.width / blockSize);
      const h = Math.ceil(imageObj.height / blockSize);
      
      const tinyCanvas = document.createElement("canvas");
      tinyCanvas.width = w;
      tinyCanvas.height = h;
      tinyCanvas.getContext("2d").drawImage(imageObj, 0, 0, w, h);
      
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(tinyCanvas, 0, 0, w, h, 0, 0, imageObj.width, imageObj.height);
    } else if (effect === "blackout") {
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, imageObj.width, imageObj.height);
    }
  }, [imageObj, effect, intensity]);

  // --- Main Rendering Engine ---
  const renderCanvas = useCallback(() => {
    if (!imageObj || !canvasRef.current || !containerRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    
    const rect = containerRef.current.getBoundingClientRect();
    if (canvas.width !== rect.width || canvas.height !== rect.height) {
      canvas.width = rect.width;
      canvas.height = rect.height;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(pan.x, pan.y);
    ctx.scale(scale, scale);

    // 1. Draw Original Image Base
    ctx.drawImage(imageObj, 0, 0);

    // If peeking, skip drawing redactions
    if (!isPeeking) {
      // 2. Prepare Mask
      const mCanvas = maskCanvasRef.current;
      mCanvas.width = imageObj.width;
      mCanvas.height = imageObj.height;
      const mCtx = mCanvas.getContext("2d");

      mCtx.lineCap = "round";
      mCtx.lineJoin = "round";
      
      // Spotlight logic: fill mask with black, punch holes. Redact logic: keep transparent, draw black.
      if (appMode === "spotlight") {
        mCtx.fillStyle = "black";
        mCtx.fillRect(0, 0, mCanvas.width, mCanvas.height);
        mCtx.globalCompositeOperation = "destination-out"; // Punch holes
      } else {
        mCtx.fillStyle = "black";
        mCtx.strokeStyle = "black";
        mCtx.globalCompositeOperation = "source-over"; // Draw shapes
      }

      const allActions = [...actions];
      if (currentAction) allActions.push(currentAction);

      allActions.forEach((action) => {
        if (action.type === "brush") {
          mCtx.lineWidth = action.brushSize;
          mCtx.beginPath();
          action.points.forEach((p, i) => {
            if (i === 0) mCtx.moveTo(p.x, p.y);
            else mCtx.lineTo(p.x, p.y);
          });
          mCtx.stroke();
        } else if (action.type === "box") {
          mCtx.fillRect(action.rect.x, action.rect.y, action.rect.w, action.rect.h);
        }
      });

      // 3. Composite Effect using Mask
      mCtx.globalCompositeOperation = "source-in";
      mCtx.drawImage(effectCanvasRef.current, 0, 0);

      // 4. Draw Masked Effect over Main Canvas
      ctx.drawImage(mCanvas, 0, 0);
    }

    ctx.restore();
  }, [imageObj, scale, pan, actions, currentAction, effect, intensity, appMode, isPeeking]);

  useEffect(() => {
    requestAnimationFrame(renderCanvas);
  }, [renderCanvas]);

  // --- Interaction Logic ---
  const getPointerPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: (e.clientX - rect.left - pan.x) / scale, y: (e.clientY - rect.top - pan.y) / scale };
  };

  const handlePointerDown = (e) => {
    if (!imageObj || isPeeking) return;
    if (e.button === 1 || e.altKey || isSpaceDown || activeTool === "pan") {
      setIsPanning(true);
      setStartPan({ x: e.clientX - pan.x, y: e.clientY - pan.y });
      // Capture pointer to ensure smooth dragging even if cursor leaves element
      if (e.pointerId && canvasRef.current) canvasRef.current.setPointerCapture(e.pointerId);
      return;
    }
    const pos = getPointerPos(e);
    setIsDrawing(true);
    if (e.pointerId && canvasRef.current) canvasRef.current.setPointerCapture(e.pointerId);

    if (activeTool === "brush") {
      setCurrentAction({ type: "brush", brushSize, points: [pos] });
    } else if (activeTool === "box") {
      setCurrentAction({ type: "box", start: pos, rect: { x: pos.x, y: pos.y, w: 0, h: 0 } });
    }
  };

  const handlePointerMove = (e) => {
    if (!imageObj) return;

    if (cursorRef.current && activeTool === "brush" && !isSpaceDown && !isPanning) {
      const rect = canvasRef.current.getBoundingClientRect();
      cursorRef.current.style.left = `${e.clientX - rect.left}px`;
      cursorRef.current.style.top = `${e.clientY - rect.top}px`;
      cursorRef.current.style.width = `${brushSize * scale}px`;
      cursorRef.current.style.height = `${brushSize * scale}px`;
    }

    if (isPanning) {
      setPan({ x: e.clientX - startPan.x, y: e.clientY - startPan.y });
      return;
    }

    if (!isDrawing) return;

    const pos = getPointerPos(e);
    if (activeTool === "brush") {
      setCurrentAction((prev) => ({ ...prev, points: [...prev.points, pos] }));
    } else if (activeTool === "box") {
      setCurrentAction((prev) => ({
        ...prev,
        rect: {
          x: Math.min(prev.start.x, pos.x),
          y: Math.min(prev.start.y, pos.y),
          w: Math.abs(pos.x - prev.start.x),
          h: Math.abs(pos.y - prev.start.y)
        }
      }));
    }
  };

  const handlePointerUp = (e) => {
    if (e.pointerId && canvasRef.current) canvasRef.current.releasePointerCapture(e.pointerId);
    if (isPanning) { setIsPanning(false); return; }
    if (isDrawing && currentAction) {
      setActions((prev) => [...prev, currentAction]);
      setCurrentAction(null);
      setIsDrawing(false);
    }
  };

  // --- Export Logic ---
  const downloadImage = () => {
    if (!imageObj) return;
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = imageObj.width;
    exportCanvas.height = imageObj.height;
    const ctx = exportCanvas.getContext("2d");

    ctx.drawImage(imageObj, 0, 0);
    ctx.drawImage(maskCanvasRef.current, 0, 0); 

    const link = document.createElement("a");
    link.download = `secured-image-${Date.now()}.png`;
    link.href = exportCanvas.toDataURL("image/png");
    link.click();
  };

  // --- Dynamic Cursor ---
  let canvasCursorClass = "cursor-default";
  if (isSpaceDown || activeTool === "pan") canvasCursorClass = isPanning ? "cursor-grabbing" : "cursor-grab";
  else if (imageObj && !isPeeking) {
    canvasCursorClass = activeTool === "box" ? "cursor-crosshair" : "cursor-none";
  }

  return (
    <div className="max-w-7xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* 100% PRIVATE TRUST BANNER */}
      <div className="bg-success/10 border border-success/30 rounded-2xl p-4 sm:p-5 flex items-center justify-center gap-3 text-success shadow-sm mb-6 animate-in fade-in slide-in-from-top-4">
        <ShieldCheck size={24} className="shrink-0 sm:w-7 sm:h-7" />
        <span className="font-bold text-[11px] sm:text-sm md:text-base text-center leading-snug tracking-wide">
          100% Secure & Private. Images never leave your device. All rendering is local.
        </span>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 h-[calc(100vh-200px)] min-h-[700px]">
        
        {/* --- LEFT PANE: PRO TOOLBAR (Scrollable on Mobile) --- */}
        <div className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-6 overflow-y-auto custom-scrollbar lg:pr-2">
          
          {/* App Mode (The Viral Spotlight Feature) */}
          <div className="bg-base-200/40 p-4 sm:p-5 rounded-2xl border border-base-300 shadow-sm flex flex-col gap-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-foreground/70 flex items-center gap-1.5"><Focus size={14} className="text-primary"/> Redaction Mode</span>
            <div className="flex bg-base-100 p-1.5 rounded-xl border border-base-300 shadow-inner">
              <button onClick={() => setAppMode('redact')} className={`flex-1 py-2.5 rounded-lg text-[10px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${appMode === 'redact' ? 'bg-primary text-primary-content shadow-sm scale-[1.02]' : 'text-foreground/60 hover:text-foreground'}`}><Eraser size={14}/> Redact</button>
              <button onClick={() => setAppMode('spotlight')} className={`flex-1 py-2.5 rounded-lg text-[10px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${appMode === 'spotlight' ? 'bg-secondary text-secondary-content shadow-sm scale-[1.02]' : 'text-foreground/60 hover:text-foreground'}`}><Focus size={14}/> Spotlight</button>
            </div>
            <p className="text-[9px] text-foreground/50 leading-tight">
              {appMode === 'redact' ? "Draw over sensitive areas to hide them." : "Hides the entire image EXCEPT the area you draw."}
            </p>
          </div>

          {/* Core Tools */}
          <div className="bg-base-200/40 p-4 sm:p-5 rounded-2xl border border-base-300 shadow-sm flex flex-col gap-6">
            
            {/* Draw Tool */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-foreground/70 flex items-center gap-1.5"><Settings2 size={14} className="text-primary"/> Cursor Tool</span>
              <div className="grid grid-cols-3 bg-base-100 p-1.5 rounded-xl border border-base-300 shadow-inner gap-1">
                <button onClick={() => setActiveTool('box')} className={`py-2 rounded-lg text-[10px] font-bold transition-all flex flex-col items-center justify-center gap-1 ${activeTool === 'box' ? 'bg-base-200 text-foreground shadow-sm' : 'text-foreground/50 hover:text-foreground'}`}><Square size={16}/> Box</button>
                <button onClick={() => setActiveTool('brush')} className={`py-2 rounded-lg text-[10px] font-bold transition-all flex flex-col items-center justify-center gap-1 ${activeTool === 'brush' ? 'bg-base-200 text-foreground shadow-sm' : 'text-foreground/50 hover:text-foreground'}`}><Brush size={16}/> Brush</button>
                <button onClick={() => setActiveTool('pan')} className={`py-2 rounded-lg text-[10px] font-bold transition-all flex flex-col items-center justify-center gap-1 ${activeTool === 'pan' ? 'bg-base-200 text-foreground shadow-sm' : 'text-foreground/50 hover:text-foreground'}`}><Move size={16}/> Pan</button>
              </div>
            </div>

            {/* Obfuscation Style */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-foreground/70 flex items-center gap-1.5"><ZoomIn size={14} className="text-primary"/> Style</span>
              <div className="grid grid-cols-3 bg-base-100 p-1.5 rounded-xl border border-base-300 shadow-inner gap-1">
                <button onClick={() => setEffect('pixelate')} className={`py-2 rounded-lg text-[10px] font-bold transition-all flex flex-col items-center justify-center gap-1 ${effect === 'pixelate' ? 'bg-base-200 text-foreground shadow-sm' : 'text-foreground/50 hover:text-foreground'}`}><Grid3X3 size={16}/> Pixel</button>
                <button onClick={() => setEffect('blur')} className={`py-2 rounded-lg text-[10px] font-bold transition-all flex flex-col items-center justify-center gap-1 ${effect === 'blur' ? 'bg-base-200 text-foreground shadow-sm' : 'text-foreground/50 hover:text-foreground'}`}><Droplets size={16}/> Blur</button>
                <button onClick={() => setEffect('blackout')} className={`py-2 rounded-lg text-[10px] font-bold transition-all flex flex-col items-center justify-center gap-1 ${effect === 'blackout' ? 'bg-black text-white shadow-sm' : 'text-foreground/50 hover:text-foreground'}`}><Square size={16} className="fill-current"/> CIA</button>
              </div>
            </div>

            {/* Sliders */}
            <div className="flex flex-col gap-5">
              {effect !== 'blackout' && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-[10px] font-bold text-foreground/70 uppercase">
                    <span>Intensity</span><span>{intensity}</span>
                  </div>
                  <input type="range" value={intensity} min={1} max={100} step={1} onChange={(e) => setIntensity(Number(e.target.value))} className="w-full h-2 bg-base-300 rounded-lg appearance-none cursor-pointer accent-primary" />
                </div>
              )}
              {activeTool === "brush" && (
                <div className="flex flex-col gap-2 animate-in fade-in">
                  <div className="flex items-center justify-between text-[10px] font-bold text-foreground/70 uppercase">
                    <span>Brush Size</span><span>{brushSize}px</span>
                  </div>
                  <input type="range" value={brushSize} min={5} max={200} step={1} onChange={(e) => setBrushSize(Number(e.target.value))} className="w-full h-2 bg-base-300 rounded-lg appearance-none cursor-pointer accent-primary" />
                </div>
              )}
            </div>
          </div>

          {/* Action Dashboard */}
          <div className="bg-base-200/40 p-4 sm:p-5 rounded-2xl border border-base-300 shadow-sm flex flex-col gap-4 mt-auto">
            <div className="flex items-center gap-2">
              <button onClick={() => setActions(prev => prev.slice(0, -1))} disabled={actions.length === 0} className="flex-1 btn btn-sm bg-base-100 hover:bg-base-200 border-base-300 text-foreground/70 font-bold disabled:opacity-50">
                <Undo size={14} className="mr-1"/> Undo
              </button>
              <button onClick={() => setActions([])} disabled={actions.length === 0} className="flex-1 btn btn-sm bg-base-100 hover:bg-error/10 hover:text-error hover:border-error/30 border-base-300 text-foreground/70 font-bold disabled:opacity-50 transition-colors">
                <Trash2 size={14} className="mr-1"/> Clear
              </button>
            </div>
            
            <button 
              onPointerDown={() => setIsPeeking(true)} 
              onPointerUp={() => setIsPeeking(false)}
              onPointerLeave={() => setIsPeeking(false)}
              disabled={!imageObj}
              className="w-full btn btn-sm bg-base-100 border-base-300 text-foreground font-bold active:bg-base-300 transition-all select-none"
            >
              <Eye size={14} className="mr-1 text-primary"/> Hold to Peek Original
            </button>

            <button 
              onClick={downloadImage} disabled={!imageObj || actions.length === 0}
              className="w-full btn bg-primary hover:bg-primary/90 text-primary-content border-none h-12 rounded-xl font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
            >
              <Download size={18} /> Export Image
            </button>
          </div>
        </div>

        {/* --- RIGHT PANE: CANVAS WORKSTATION --- */}
        <div className="flex-1 flex flex-col min-h-[400px] h-full">
          {!imageSrc ? (
            <div 
              className={`flex flex-col items-center justify-center w-full h-full rounded-[2rem] border-2 border-dashed transition-all duration-300 ease-out bg-base-200/30 ${isDragging ? "border-primary bg-primary/5 scale-[1.02]" : "border-base-300 hover:border-primary/50"}`}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
              onDrop={handleDrop}
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-base-100 rounded-full flex items-center justify-center mb-4 sm:mb-6 shadow-sm border border-base-200">
                <UploadCloud size={32} className={isDragging ? "text-primary animate-bounce" : "text-foreground/40"} />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-foreground mb-2 text-center px-4">Upload Image to Redact</h3>
              <p className="text-xs text-foreground/50 font-medium mb-6 sm:mb-8 text-center px-4 max-w-sm">Drag & drop a screenshot, ID, or photo here.</p>
              <label className="cursor-pointer">
                <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" ref={fileInputRef} />
                <span className="btn bg-primary text-primary-content border-none rounded-xl px-8 py-3 text-sm font-bold shadow-md shadow-primary/20 active:scale-95">Browse Files</span>
              </label>
            </div>
          ) : (
            <div className="relative w-full h-full rounded-[2rem] border border-base-300 shadow-inner bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-base-200/50 overflow-hidden flex flex-col touch-none">
              
              <div className="absolute top-4 left-4 z-30 flex items-center gap-2 bg-base-100/90 backdrop-blur px-3 py-2 rounded-xl border border-base-300 shadow-sm text-[10px] font-bold text-foreground/60 uppercase tracking-wider pointer-events-none hidden sm:flex">
                <Move size={14} className="text-primary"/> Scroll to Zoom
              </div>
              
              <button 
                onClick={() => { setImageSrc(null); setImageObj(null); }}
                className="absolute top-4 right-4 z-30 btn btn-sm bg-base-100/90 backdrop-blur hover:bg-error/10 text-foreground/60 hover:text-error border border-base-300 rounded-lg shadow-sm"
              >
                <Trash2 size={14} className="mr-1"/> Close
              </button>

              <div 
                ref={containerRef}
                className={`w-full h-full flex-1 relative outline-none touch-none ${canvasCursorClass}`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
              >
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
                
                {activeTool === "brush" && !isSpaceDown && !isPanning && imageObj && !isPeeking && (
                  <div
                    ref={cursorRef}
                    className="absolute rounded-full border border-white mix-blend-difference pointer-events-none transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_0_1px_rgba(0,0,0,0.3)] z-20 hidden sm:block"
                    style={{ display: isDrawing ? 'none' : 'block' }}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}