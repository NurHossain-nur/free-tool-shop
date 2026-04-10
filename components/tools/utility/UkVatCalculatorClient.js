"use client";

import React, { useState, useEffect } from "react";
import { 
  Calculator, 
  PoundSterling, 
  Copy, 
  CheckCircle2, 
  ReceiptText, 
  Settings2,
  Percent,
  Trash2,
  Sparkles
} from "lucide-react";

export default function UkVatCalculatorClient() {
  // --- State ---
  const [rateType, setRateType] = useState("standard"); // 'standard' | 'reduced' | 'zero' | 'custom'
  const [customRateStr, setCustomRateStr] = useState("17.5");
  
  // Keep raw strings for inputs to allow seamless typing
  const [netStr, setNetStr] = useState("");
  const [vatStr, setVatStr] = useState("");
  const [grossStr, setGrossStr] = useState("");

  const [copiedId, setCopiedId] = useState(null);
  const [lastEdited, setLastEdited] = useState("net"); // 'net' | 'vat' | 'gross'

  // --- Core Math Logic ---
  const getRateDecimal = () => {
    if (rateType === "standard") return 0.20;
    if (rateType === "reduced") return 0.05;
    if (rateType === "zero") return 0.00;
    const custom = parseFloat(customRateStr);
    return isNaN(custom) || custom < 0 ? 0 : custom / 100;
  };

  const getRateDisplay = () => {
    if (rateType === "standard") return "20%";
    if (rateType === "reduced") return "5%";
    if (rateType === "zero") return "0%";
    const custom = parseFloat(customRateStr);
    return isNaN(custom) ? "0%" : `${custom}%`;
  };

  const parseNum = (val) => {
    const num = parseFloat(val);
    return isNaN(num) ? 0 : num;
  };

  // Recalculate everything when the VAT rate changes based on the last edited field
  useEffect(() => {
    if (!netStr && !vatStr && !grossStr) return;
    
    const rate = getRateDecimal();
    
    if (lastEdited === "net" && netStr !== "") {
      const net = parseNum(netStr);
      setVatStr((net * rate).toFixed(2));
      setGrossStr((net + (net * rate)).toFixed(2));
    } else if (lastEdited === "gross" && grossStr !== "") {
      const gross = parseNum(grossStr);
      const net = gross / (1 + rate);
      setNetStr(net.toFixed(2));
      setVatStr((gross - net).toFixed(2));
    } else if (lastEdited === "vat" && vatStr !== "") {
      const vat = parseNum(vatStr);
      if (rate === 0) {
        setNetStr("0.00");
        setGrossStr(vat.toFixed(2));
      } else {
        const net = vat / rate;
        setNetStr(net.toFixed(2));
        setGrossStr((net + vat).toFixed(2));
      }
    }
  }, [rateType, customRateStr]);

  // --- Input Handlers (Bi-Directional) ---
  const handleNetChange = (e) => {
    const val = e.target.value;
    setNetStr(val);
    setLastEdited("net");
    
    if (val === "") {
      setVatStr("");
      setGrossStr("");
      return;
    }

    const net = parseNum(val);
    const rate = getRateDecimal();
    setVatStr((net * rate).toFixed(2));
    setGrossStr((net + (net * rate)).toFixed(2));
  };

  const handleVatChange = (e) => {
    const val = e.target.value;
    setVatStr(val);
    setLastEdited("vat");

    if (val === "") {
      setNetStr("");
      setGrossStr("");
      return;
    }

    const vat = parseNum(val);
    const rate = getRateDecimal();
    
    if (rate === 0) {
      setNetStr("0.00");
      setGrossStr(val); 
      return;
    }

    const net = vat / rate;
    setNetStr(net.toFixed(2));
    setGrossStr((net + vat).toFixed(2));
  };

  const handleGrossChange = (e) => {
    const val = e.target.value;
    setGrossStr(val);
    setLastEdited("gross");

    if (val === "") {
      setNetStr("");
      setVatStr("");
      return;
    }

    const gross = parseNum(val);
    const rate = getRateDecimal();
    const net = gross / (1 + rate);
    
    setNetStr(net.toFixed(2));
    setVatStr((gross - net).toFixed(2));
  };

  // --- Formatting on Blur ---
  const handleBlur = (setter, val) => {
    if (val !== "") setter(parseNum(val).toFixed(2));
  };

  // --- Quick Actions ---
  const clearAll = () => {
    setNetStr(""); setVatStr(""); setGrossStr("");
  };

  const addQuickNet = (amount) => {
    const currentNet = parseNum(netStr);
    const newNet = (currentNet + amount).toFixed(2);
    setNetStr(newNet);
    setLastEdited("net");
    
    const rate = getRateDecimal();
    setVatStr((newNet * rate).toFixed(2));
    setGrossStr((parseFloat(newNet) + (newNet * rate)).toFixed(2));
  };

  // --- Copy Actions ---
  const copyToClipboard = async (text, id) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("Failed to copy");
    }
  };

  const copyReceipt = () => {
    const net = parseNum(netStr).toFixed(2);
    const vat = parseNum(vatStr).toFixed(2);
    const gross = parseNum(grossStr).toFixed(2);
    const rateDisp = getRateDisplay();

    const receiptText = `--- UK VAT Receipt ---\nSubtotal (Net): £${net}\nVAT (${rateDisp}): £${vat}\n----------------------\nTotal Due (Gross): £${gross}`;
    copyToClipboard(receiptText, "receipt");
  };

  // --- Dynamic Formula Text ---
  const renderFormula = () => {
    if (!netStr && !vatStr && !grossStr) return "Type in any box to see the live math.";
    const rateMultiplier = (1 + getRateDecimal()).toFixed(2);
    
    if (lastEdited === "net") return `Net × ${rateMultiplier} = Gross`;
    if (lastEdited === "gross") return `Gross ÷ ${rateMultiplier} = Net`;
    if (lastEdited === "vat") return `VAT ÷ ${getRateDecimal()} = Net`;
    return "";
  };

  return (
    <div className="max-w-5xl mx-auto glow-border bg-base-100 p-4 sm:p-8 md:p-12 rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6 mb-8 sm:mb-10 border-b border-base-200 pb-5 sm:pb-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-3 sm:p-4 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm">
            <Calculator size={28} className="sm:w-8 sm:h-8" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-foreground tracking-tight leading-tight">UK VAT Calculator</h2>
            <p className="text-xs sm:text-sm text-foreground/60 font-medium mt-1">Instant bi-directional tax math</p>
          </div>
        </div>
        <button onClick={clearAll} className="btn btn-sm bg-error/10 hover:bg-error text-error hover:text-white border-none rounded-lg w-full md:w-auto">
          <Trash2 size={14} className="mr-1.5"/> Clear All
        </button>
      </div>

      {/* Top Bar: VAT Rate Selector */}
      <div className="bg-base-200/50 p-4 sm:p-5 rounded-[1.5rem] sm:rounded-3xl border border-base-300 shadow-sm mb-8 sm:mb-10 flex flex-col lg:flex-row items-start lg:items-center gap-5 sm:gap-6">
        <div className="flex flex-col w-full lg:w-auto">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/60 mb-2 flex items-center gap-1.5">
            <Percent size={14} /> Active VAT Rate
          </span>
          <div className="grid grid-cols-2 md:flex md:flex-wrap items-center bg-base-100 rounded-xl p-1 shadow-inner border border-base-200 w-full lg:w-auto gap-1 md:gap-0">
            <button 
              onClick={() => setRateType("standard")}
              className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${rateType === "standard" ? "bg-primary text-white shadow-md" : "text-foreground/70 hover:text-foreground"}`}
            >
              Standard <span className="opacity-70">(20%)</span>
            </button>
            <button 
              onClick={() => setRateType("reduced")}
              className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${rateType === "reduced" ? "bg-primary text-white shadow-md" : "text-foreground/70 hover:text-foreground"}`}
            >
              Reduced <span className="opacity-70">(5%)</span>
            </button>
            <button 
              onClick={() => setRateType("zero")}
              className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${rateType === "zero" ? "bg-primary text-white shadow-md" : "text-foreground/70 hover:text-foreground"}`}
            >
              Zero <span className="opacity-70">(0%)</span>
            </button>
            <button 
              onClick={() => setRateType("custom")}
              className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${rateType === "custom" ? "bg-secondary text-white shadow-md" : "text-foreground/70 hover:text-foreground"}`}
            >
              Custom
            </button>
          </div>
        </div>

        {/* Custom Rate Input */}
        {rateType === "custom" && (
          <div className="flex flex-col w-full lg:w-auto animate-in fade-in slide-in-from-left-4 duration-300">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-secondary mb-2 flex items-center gap-1.5">
              <Settings2 size={14} /> Custom Rate %
            </span>
            <div className="relative w-full lg:w-32">
              <input 
                type="number" min="0" step="0.1" autoFocus
                value={customRateStr}
                onChange={(e) => setCustomRateStr(e.target.value)}
                className="w-full h-10 sm:h-11 pl-4 pr-8 bg-base-100 border border-secondary/30 rounded-xl focus:border-secondary focus:ring-2 focus:ring-secondary/20 text-sm sm:text-base font-black text-foreground transition-all outline-none shadow-inner"
                placeholder="17.5"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 font-bold text-xs sm:text-sm">%</span>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        
        {/* --- LEFT PANE: The 3-Way Inputs --- */}
        <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
          
          {/* Quick Add Chips */}
          <div className="flex items-center gap-2 mb-[-10px] z-10 pl-1">
            <span className="text-[10px] font-bold text-foreground/50 uppercase mr-1">Quick Add:</span>
            {[10, 100, 1000].map(amt => (
              <button key={amt} onClick={() => addQuickNet(amt)} className="text-[10px] sm:text-xs font-bold bg-base-200 hover:bg-primary hover:text-white px-2 sm:px-3 py-1 rounded-md transition-colors text-foreground/70">
                +£{amt}
              </button>
            ))}
          </div>

          {/* 1. Net Input */}
          <div className="flex flex-col gap-1.5 sm:gap-2 relative group">
            <label className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80 pl-1">
              Net Amount <span className="text-[10px] sm:text-xs font-normal lowercase opacity-60">(Excluding VAT)</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
                <PoundSterling size={20} className="text-foreground/40 sm:w-6 sm:h-6" />
              </div>
              <input 
                type="number" min="0" step="0.01"
                value={netStr}
                onChange={handleNetChange}
                onBlur={() => handleBlur(setNetStr, netStr)}
                className={`w-full h-16 sm:h-20 pl-10 sm:pl-12 pr-14 sm:pr-16 bg-base-200/40 border ${lastEdited === 'net' ? 'border-primary ring-2 ring-primary/10 bg-base-100' : 'border-base-300'} rounded-xl sm:rounded-[1.5rem] focus:bg-base-100 focus:border-primary focus:ring-4 focus:ring-primary/10 text-2xl sm:text-4xl font-black text-foreground transition-all outline-none shadow-sm`}
                placeholder="0.00"
              />
              <button 
                onClick={() => copyToClipboard(netStr, "net")}
                className="absolute inset-y-0 right-2 my-auto h-10 w-10 sm:h-12 sm:w-12 flex items-center justify-center text-foreground/40 hover:text-primary hover:bg-primary/10 rounded-lg sm:rounded-xl transition-all"
              >
                {copiedId === "net" ? <CheckCircle2 size={20} className="text-success sm:w-6 sm:h-6" /> : <Copy size={20} className="sm:w-6 sm:h-6"/>}
              </button>
            </div>
          </div>

          {/* 2. VAT Input */}
          <div className="flex flex-col gap-1.5 sm:gap-2 relative group">
            <label className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80 pl-1">
              VAT Amount <span className="text-[10px] sm:text-xs font-normal lowercase opacity-60">(Tax Only)</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
                <PoundSterling size={20} className="text-foreground/40 sm:w-6 sm:h-6" />
              </div>
              <input 
                type="number" min="0" step="0.01"
                value={vatStr}
                onChange={handleVatChange}
                onBlur={() => handleBlur(setVatStr, vatStr)}
                className={`w-full h-16 sm:h-20 pl-10 sm:pl-12 pr-14 sm:pr-16 bg-base-200/40 border ${lastEdited === 'vat' ? 'border-warning ring-2 ring-warning/10 bg-base-100' : 'border-base-300'} rounded-xl sm:rounded-[1.5rem] focus:bg-base-100 focus:border-warning focus:ring-4 focus:ring-warning/10 text-2xl sm:text-4xl font-black text-foreground transition-all outline-none shadow-sm`}
                placeholder="0.00"
              />
              <button 
                onClick={() => copyToClipboard(vatStr, "vat")}
                className="absolute inset-y-0 right-2 my-auto h-10 w-10 sm:h-12 sm:w-12 flex items-center justify-center text-foreground/40 hover:text-warning hover:bg-warning/10 rounded-lg sm:rounded-xl transition-all"
              >
                {copiedId === "vat" ? <CheckCircle2 size={20} className="text-success sm:w-6 sm:h-6" /> : <Copy size={20} className="sm:w-6 sm:h-6"/>}
              </button>
            </div>
          </div>

          {/* 3. Gross Input */}
          <div className="flex flex-col gap-1.5 sm:gap-2 relative group">
            <label className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80 pl-1">
              Gross Amount <span className="text-[10px] sm:text-xs font-normal lowercase opacity-60">(Including VAT)</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
                <PoundSterling size={20} className="text-foreground/40 sm:w-6 sm:h-6" />
              </div>
              <input 
                type="number" min="0" step="0.01"
                value={grossStr}
                onChange={handleGrossChange}
                onBlur={() => handleBlur(setGrossStr, grossStr)}
                className={`w-full h-16 sm:h-20 pl-10 sm:pl-12 pr-14 sm:pr-16 bg-base-200/40 border ${lastEdited === 'gross' ? 'border-success ring-2 ring-success/10 bg-base-100' : 'border-base-300'} rounded-xl sm:rounded-[1.5rem] focus:bg-base-100 focus:border-success focus:ring-4 focus:ring-success/10 text-2xl sm:text-4xl font-black text-foreground transition-all outline-none shadow-sm`}
                placeholder="0.00"
              />
              <button 
                onClick={() => copyToClipboard(grossStr, "gross")}
                className="absolute inset-y-0 right-2 my-auto h-10 w-10 sm:h-12 sm:w-12 flex items-center justify-center text-foreground/40 hover:text-success hover:bg-success/10 rounded-lg sm:rounded-xl transition-all"
              >
                {copiedId === "gross" ? <CheckCircle2 size={20} className="text-success sm:w-6 sm:h-6" /> : <Copy size={20} className="sm:w-6 sm:h-6"/>}
              </button>
            </div>
          </div>

          {/* Live Educational Formula */}
          <div className="bg-primary/5 border border-primary/20 p-3 sm:p-4 rounded-xl flex items-center gap-3 text-primary animate-in fade-in mt-2">
            <Sparkles size={18} className="shrink-0" />
            <div className="text-xs sm:text-sm font-medium">
              <span className="font-bold uppercase tracking-wider text-[10px] sm:text-xs block mb-0.5 opacity-70">Live Math Formula:</span>
              <span className="font-mono bg-white/50 px-2 py-0.5 rounded">{renderFormula()}</span>
            </div>
          </div>

        </div>

        {/* --- RIGHT PANE: Visual Receipt --- */}
        <div className="lg:col-span-5 flex flex-col mt-4 lg:mt-0">
          <div className="bg-base-200/60 p-5 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] border border-base-300 shadow-inner h-full flex flex-col">
            
            <div className="flex items-center gap-2 mb-6 sm:mb-8 pb-3 sm:pb-4 border-b-2 border-dashed border-base-300 text-foreground/80">
              <ReceiptText size={18} className="sm:w-5 sm:h-5"/>
              <h3 className="font-bold uppercase tracking-widest text-xs sm:text-sm">VAT Summary</h3>
            </div>

            <div className="flex flex-col gap-4 sm:gap-6 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-sm sm:text-base font-medium text-foreground/70">Subtotal (Net)</span>
                <span className="text-lg sm:text-xl font-bold font-mono text-foreground">£{parseNum(netStr).toFixed(2)}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm sm:text-base font-medium text-foreground/70">VAT ({getRateDisplay()})</span>
                <span className="text-lg sm:text-xl font-bold font-mono text-foreground">£{parseNum(vatStr).toFixed(2)}</span>
              </div>

              <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-base-300 to-transparent my-1 sm:my-2"></div>

              <div className="flex items-center justify-between">
                <span className="text-base sm:text-lg font-black text-foreground">Total Due</span>
                <span className="text-2xl sm:text-3xl font-black font-mono text-primary break-all">£{parseNum(grossStr).toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-base-300">
              <button 
                onClick={copyReceipt}
                disabled={!netStr && !vatStr && !grossStr}
                className={`flex items-center justify-center gap-2 w-full py-3 sm:py-4 rounded-xl font-bold text-sm sm:text-base transition-all ${copiedId === "receipt" ? "bg-success text-white shadow-lg shadow-success/20" : "bg-primary text-white hover:bg-primary/90 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"}`}
              >
                {copiedId === "receipt" ? <CheckCircle2 size={18} className="sm:w-5 sm:h-5"/> : <Copy size={18} className="sm:w-5 sm:h-5"/>}
                {copiedId === "receipt" ? "Receipt Copied!" : "Copy Full Receipt"}
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}