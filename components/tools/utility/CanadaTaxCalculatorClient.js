"use client";

import React, { useState, useEffect } from "react";
import { 
  Calculator, 
  DollarSign, 
  Copy, 
  CheckCircle2, 
  ReceiptText, 
  MapPin,
  Trash2,
  PieChart,
  ArrowRight,
  Sparkles,
  Info
} from "lucide-react";

// --- Canadian Tax Rates (2024/2025) ---
const PROVINCES = [
  { id: "AB", name: "Alberta", gst: 5, pst: 0, hst: 0, qst: 0, type: "GST Only" },
  { id: "BC", name: "British Columbia", gst: 5, pst: 7, hst: 0, qst: 0, type: "GST + PST" },
  { id: "MB", name: "Manitoba", gst: 5, pst: 7, hst: 0, qst: 0, pstName: "RST", type: "GST + RST" },
  { id: "NB", name: "New Brunswick", gst: 0, pst: 0, hst: 15, qst: 0, type: "HST Only" },
  { id: "NL", name: "Newfoundland & Labrador", gst: 0, pst: 0, hst: 15, qst: 0, type: "HST Only" },
  { id: "NS", name: "Nova Scotia", gst: 0, pst: 0, hst: 15, qst: 0, type: "HST Only" },
  { id: "NT", name: "Northwest Territories", gst: 5, pst: 0, hst: 0, qst: 0, type: "GST Only" },
  { id: "NU", name: "Nunavut", gst: 5, pst: 0, hst: 0, qst: 0, type: "GST Only" },
  { id: "ON", name: "Ontario", gst: 0, pst: 0, hst: 13, qst: 0, type: "HST Only" },
  { id: "PE", name: "Prince Edward Island", gst: 0, pst: 0, hst: 15, qst: 0, type: "HST Only" },
  { id: "QC", name: "Quebec", gst: 5, pst: 0, hst: 0, qst: 9.975, type: "GST + QST" },
  { id: "SK", name: "Saskatchewan", gst: 5, pst: 6, hst: 0, qst: 0, type: "GST + PST" },
  { id: "YT", name: "Yukon", gst: 5, pst: 0, hst: 0, qst: 0, type: "GST Only" },
];

export default function CanadaTaxCalculatorClient() {
  // --- State ---
  const [provinceId, setProvinceId] = useState("ON");
  
  // Keep raw strings for inputs to allow seamless typing
  const [netStr, setNetStr] = useState("");
  const [taxStr, setTaxStr] = useState("");
  const [grossStr, setGrossStr] = useState("");

  const [copiedId, setCopiedId] = useState(null);
  const [lastEdited, setLastEdited] = useState("net"); // 'net' | 'tax' | 'gross'

  // --- Core Math Logic ---
  const getActiveProvince = () => PROVINCES.find((p) => p.id === provinceId);
  
  const getTotalRateDecimal = () => {
    const p = getActiveProvince();
    return (p.gst + p.pst + p.hst + p.qst) / 100;
  };

  const parseNum = (val) => {
    const num = parseFloat(val);
    return isNaN(num) ? 0 : num;
  };

  // Recalculate everything when the Province changes based on the last edited field
  useEffect(() => {
    if (!netStr && !taxStr && !grossStr) return;
    
    const rate = getTotalRateDecimal();
    
    if (lastEdited === "net" && netStr !== "") {
      const net = parseNum(netStr);
      setTaxStr((net * rate).toFixed(2));
      setGrossStr((net + (net * rate)).toFixed(2));
    } else if (lastEdited === "gross" && grossStr !== "") {
      const gross = parseNum(grossStr);
      const net = gross / (1 + rate);
      setNetStr(net.toFixed(2));
      setTaxStr((gross - net).toFixed(2));
    } else if (lastEdited === "tax" && taxStr !== "") {
      const tax = parseNum(taxStr);
      if (rate === 0) {
        setNetStr("0.00");
        setGrossStr(tax.toFixed(2));
      } else {
        const net = tax / rate;
        setNetStr(net.toFixed(2));
        setGrossStr((net + tax).toFixed(2));
      }
    }
  }, [provinceId]);

  // --- Input Handlers (Bi-Directional) ---
  const handleNetChange = (e) => {
    const val = e.target.value;
    setNetStr(val);
    setLastEdited("net");
    
    if (val === "") {
      setTaxStr("");
      setGrossStr("");
      return;
    }

    const net = parseNum(val);
    const rate = getTotalRateDecimal();
    setTaxStr((net * rate).toFixed(2));
    setGrossStr((net + (net * rate)).toFixed(2));
  };

  const handleTaxChange = (e) => {
    const val = e.target.value;
    setTaxStr(val);
    setLastEdited("tax");

    if (val === "") {
      setNetStr("");
      setGrossStr("");
      return;
    }

    const tax = parseNum(val);
    const rate = getTotalRateDecimal();
    
    if (rate === 0) {
      setNetStr("0.00");
      setGrossStr(val); 
      return;
    }

    const net = tax / rate;
    setNetStr(net.toFixed(2));
    setGrossStr((net + tax).toFixed(2));
  };

  const handleGrossChange = (e) => {
    const val = e.target.value;
    setGrossStr(val);
    setLastEdited("gross");

    if (val === "") {
      setNetStr("");
      setTaxStr("");
      return;
    }

    const gross = parseNum(val);
    const rate = getTotalRateDecimal();
    const net = gross / (1 + rate);
    
    setNetStr(net.toFixed(2));
    setTaxStr((gross - net).toFixed(2));
  };

  // --- Formatting on Blur ---
  const handleBlur = (setter, val) => {
    if (val !== "") setter(parseNum(val).toFixed(2));
  };

  // --- Quick Actions ---
  const clearAll = () => {
    setNetStr(""); setTaxStr(""); setGrossStr("");
  };

  const addQuickNet = (amount) => {
    const currentNet = parseNum(netStr);
    const newNet = (currentNet + amount).toFixed(2);
    setNetStr(newNet);
    setLastEdited("net");
    
    const rate = getTotalRateDecimal();
    setTaxStr((newNet * rate).toFixed(2));
    setGrossStr((parseFloat(newNet) + (newNet * rate)).toFixed(2));
  };

  // --- Breakdown & Copy Logic ---
  const generateBreakdowns = () => {
    const active = getActiveProvince();
    const netVal = parseNum(netStr);
    const breakdowns = [];

    if (active.gst > 0) breakdowns.push({ name: "GST", rate: active.gst, amount: netVal * (active.gst / 100) });
    if (active.pst > 0) breakdowns.push({ name: active.pstName || "PST", rate: active.pst, amount: netVal * (active.pst / 100) });
    if (active.hst > 0) breakdowns.push({ name: "HST", rate: active.hst, amount: netVal * (active.hst / 100) });
    if (active.qst > 0) breakdowns.push({ name: "QST", rate: active.qst, amount: netVal * (active.qst / 100) });

    return breakdowns;
  };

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
    const gross = parseNum(grossStr).toFixed(2);
    const breakdowns = generateBreakdowns();

    let receiptText = `--- Canadian Tax Receipt ---\nProvince: ${getActiveProvince().name}\nSubtotal: $${net}\n`;
    breakdowns.forEach(b => {
      receiptText += `${b.name} (${b.rate}%): $${b.amount.toFixed(2)}\n`;
    });
    receiptText += `----------------------------\nTotal Due: $${gross}`;

    copyToClipboard(receiptText, "receipt");
  };

  // --- Dynamic Formula Text ---
  const renderFormula = () => {
    if (!netStr && !taxStr && !grossStr) return "Type in any box to see the live math.";
    const rateMultiplier = (1 + getTotalRateDecimal()).toFixed(5).replace(/\.?0+$/, ''); // Handle Quebec's tight decimals
    
    if (lastEdited === "net") return `Net × ${rateMultiplier} = Gross`;
    if (lastEdited === "gross") return `Gross ÷ ${rateMultiplier} = Net`;
    if (lastEdited === "tax") return `Tax ÷ ${getTotalRateDecimal().toFixed(5).replace(/\.?0+$/, '')} = Net`;
    return "";
  };

  const breakdowns = generateBreakdowns();
  const activeProv = getActiveProvince();
  const totalRatePct = (activeProv.gst + activeProv.pst + activeProv.hst + activeProv.qst).toFixed(3).replace(/\.?0+$/, '');

  return (
    <div className="max-w-6xl mx-auto glow-border bg-base-100 p-4 sm:p-8 md:p-12 rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6 mb-8 sm:mb-10 border-b border-base-200 pb-5 sm:pb-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-3 sm:p-4 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm">
            <Calculator size={28} className="sm:w-8 sm:h-8" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-foreground tracking-tight leading-tight">Canada Tax Calculator</h2>
            <p className="text-xs sm:text-sm text-foreground/60 font-medium mt-1">Instant bi-directional math for all provinces</p>
          </div>
        </div>
        <button onClick={clearAll} className="btn btn-sm bg-error/10 hover:bg-error text-error hover:text-white border-none rounded-lg w-full md:w-auto">
          <Trash2 size={14} className="mr-1.5"/> Clear All
        </button>
      </div>

      {/* Top Bar: Province Selector */}
      <div className="bg-base-200/50 p-4 sm:p-6 rounded-[1.5rem] sm:rounded-3xl border border-base-300 shadow-sm mb-8 sm:mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div className="flex-1 w-full">
          <div className="flex items-center justify-between mb-2">
            <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/60 flex items-center gap-1.5">
              <MapPin size={14} /> Select Province or Territory
            </label>
            <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-md hidden sm:block">
              {activeProv.type}
            </span>
          </div>
          <div className="relative w-full md:w-3/4 lg:w-2/3">
            <select 
              value={provinceId}
              onChange={(e) => setProvinceId(e.target.value)}
              className="w-full h-14 pl-4 pr-10 bg-base-100 border border-base-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm sm:text-base font-bold text-foreground transition-all outline-none shadow-inner appearance-none cursor-pointer"
            >
              {PROVINCES.map(p => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.id}) - {(p.gst + p.pst + p.hst + p.qst).toFixed(3).replace(/\.?0+$/, '')}% Total
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
              <ArrowRight size={16} className="text-foreground/40 rotate-90" />
            </div>
          </div>
          <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-md inline-block mt-2 sm:hidden">
            {activeProv.type}
          </span>
        </div>
        
        {/* Total Rate Display Badge */}
        <div className="flex flex-col items-start sm:items-end w-full sm:w-auto bg-base-100 p-3 rounded-xl border border-base-200 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-foreground/50 tracking-wider">Total Tax Rate</span>
          <span className="text-xl sm:text-2xl font-black text-primary">{totalRatePct}%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        
        {/* --- LEFT PANE: The 3-Way Inputs --- */}
        <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
          
          {/* Quick Add Chips */}
          <div className="flex items-center gap-2 mb-[-10px] z-10 pl-1">
            <span className="text-[10px] font-bold text-foreground/50 uppercase mr-1">Quick Test:</span>
            {[10, 100, 1000].map(amt => (
              <button key={amt} onClick={() => addQuickNet(amt)} className="text-[10px] sm:text-xs font-bold bg-base-200 hover:bg-primary hover:text-white px-2 sm:px-3 py-1 rounded-md transition-colors text-foreground/70">
                +${amt}
              </button>
            ))}
          </div>

          {/* 1. Net Input */}
          <div className="flex flex-col gap-1.5 sm:gap-2 relative group">
            <label className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80 pl-1">
              Net Amount <span className="text-[10px] sm:text-xs font-normal lowercase opacity-60">(Excluding Tax)</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
                <DollarSign size={20} className="text-foreground/40 sm:w-6 sm:h-6" />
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

          {/* 2. Total Tax Input */}
          <div className="flex flex-col gap-1.5 sm:gap-2 relative group">
            <label className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80 pl-1">
              Total Tax Amount <span className="text-[10px] sm:text-xs font-normal lowercase opacity-60">(Tax Only)</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
                <DollarSign size={20} className="text-foreground/40 sm:w-6 sm:h-6" />
              </div>
              <input 
                type="number" min="0" step="0.01"
                value={taxStr}
                onChange={handleTaxChange}
                onBlur={() => handleBlur(setTaxStr, taxStr)}
                className={`w-full h-16 sm:h-20 pl-10 sm:pl-12 pr-14 sm:pr-16 bg-base-200/40 border ${lastEdited === 'tax' ? 'border-warning ring-2 ring-warning/10 bg-base-100' : 'border-base-300'} rounded-xl sm:rounded-[1.5rem] focus:bg-base-100 focus:border-warning focus:ring-4 focus:ring-warning/10 text-2xl sm:text-4xl font-black text-foreground transition-all outline-none shadow-sm`}
                placeholder="0.00"
              />
              <button 
                onClick={() => copyToClipboard(taxStr, "tax")}
                className="absolute inset-y-0 right-2 my-auto h-10 w-10 sm:h-12 sm:w-12 flex items-center justify-center text-foreground/40 hover:text-warning hover:bg-warning/10 rounded-lg sm:rounded-xl transition-all"
              >
                {copiedId === "tax" ? <CheckCircle2 size={20} className="text-success sm:w-6 sm:h-6" /> : <Copy size={20} className="sm:w-6 sm:h-6"/>}
              </button>
            </div>
          </div>

          {/* Visual Tax Breakdown (Crucial Pro Feature) */}
          {breakdowns.length > 0 && parseNum(taxStr) > 0 && (
            <div className="bg-warning/5 border border-warning/20 p-4 sm:p-5 rounded-2xl flex flex-col gap-3 animate-in fade-in slide-in-from-top-2 ml-1 mr-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-warning flex items-center justify-between gap-2">
                <span className="flex items-center gap-2"><PieChart size={14}/> Provincial Tax Breakdown</span>
                <Info size={14} className="opacity-50" title="Splits the combined rate for your receipt" />
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {breakdowns.map((b, i) => (
                  <div key={i} className="flex items-center justify-between bg-base-100 p-3 rounded-xl border border-base-200 shadow-sm">
                    <span className="text-sm font-bold text-foreground/70">{b.name} ({b.rate}%)</span>
                    <span className="text-base font-mono font-black text-foreground">${b.amount.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. Gross Input */}
          <div className="flex flex-col gap-1.5 sm:gap-2 relative group mt-2">
            <label className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80 pl-1">
              Gross Amount <span className="text-[10px] sm:text-xs font-normal lowercase opacity-60">(Including Tax)</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
                <DollarSign size={20} className="text-foreground/40 sm:w-6 sm:h-6" />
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
        <div className="lg:col-span-5 flex flex-col mt-6 lg:mt-0">
          <div className="bg-base-200/60 p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] border border-base-300 shadow-inner h-full flex flex-col">
            
            <div className="flex items-center gap-2 mb-6 sm:mb-8 pb-3 sm:pb-4 border-b-2 border-dashed border-base-300 text-foreground/80">
              <ReceiptText size={20} className="sm:w-6 sm:h-6"/>
              <h3 className="font-bold uppercase tracking-widest text-xs sm:text-sm">Digital Receipt</h3>
            </div>

            <div className="flex flex-col gap-4 sm:gap-6 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-sm sm:text-base font-medium text-foreground/70">Subtotal</span>
                <span className="text-lg sm:text-xl font-bold font-mono text-foreground">${parseNum(netStr).toFixed(2)}</span>
              </div>
              
              {/* Dynamic Tax Breakdown in Receipt */}
              <div className="flex flex-col gap-3 border-l-2 border-primary/30 pl-4 py-1">
                {breakdowns.map((b, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground/70">{b.name} ({b.rate}%)</span>
                    <span className="text-base font-medium font-mono text-foreground">${b.amount.toFixed(2)}</span>
                  </div>
                ))}
                {breakdowns.length === 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground/70">Taxes</span>
                    <span className="text-base font-medium font-mono text-foreground">$0.00</span>
                  </div>
                )}
              </div>

              <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-base-300 to-transparent my-1 sm:my-2"></div>

              <div className="flex items-center justify-between">
                <span className="text-lg sm:text-xl font-black text-foreground">Total</span>
                <span className="text-3xl sm:text-4xl font-black font-mono text-primary break-all">${parseNum(grossStr).toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-base-300">
              <button 
                onClick={copyReceipt}
                disabled={!netStr && !taxStr && !grossStr}
                className={`flex items-center justify-center gap-2 w-full py-3 sm:py-4 rounded-xl font-bold text-sm sm:text-base transition-all ${copiedId === "receipt" ? "bg-success text-white shadow-lg shadow-success/20" : "bg-primary text-white hover:bg-primary/90 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"}`}
              >
                {copiedId === "receipt" ? <CheckCircle2 size={18} className="sm:w-5 sm:h-5"/> : <Copy size={18} className="sm:w-5 sm:h-5"/>}
                {copiedId === "receipt" ? "Receipt Copied!" : "Copy Receipt"}
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}