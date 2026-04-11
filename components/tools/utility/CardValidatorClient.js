"use client";

import React, { useState, useMemo } from "react";
import { 
  Lock, ShieldCheck, CreditCard, CheckCircle2, XCircle, Building, 
  Hash, RefreshCw, AlertCircle, ScanFace, FileDigit, Database, 
  ChevronDown, ChevronUp, Calculator as CalcIcon, Copy, Play
} from "lucide-react";

// --- Official Developer Test Cards ---
const TEST_CARDS = [
  { brand: "Visa", number: "4242424242424242", type: "Standard Test" },
  { brand: "Mastercard", number: "5555555555554444", type: "Standard Test" },
  { brand: "American Express", number: "378282246310005", type: "Standard Test" },
  { brand: "Discover", number: "6011000000000000", type: "Standard Test" },
  { brand: "JCB", number: "3530111333300000", type: "Standard Test" },
  { brand: "Visa (Failed Luhn)", number: "4242424242424241", type: "Intentional Fail" },
];

// --- Logic Engine Helpers ---
const detectBrand = (rawNum) => {
  if (/^4/.test(rawNum)) return { name: "Visa", lengths: [13, 16, 19], color: "text-[#1A1F71]", bg: "bg-[#1A1F71]/10", cardBg: "from-[#1A1F71] to-[#0A0F41]", format: "standard" };
  if (/^5[1-5]/.test(rawNum) || /^2(22[1-9]|2[3-9][0-9]|[3-6][0-9]{2}|7[01][0-9]|720)/.test(rawNum)) 
    return { name: "Mastercard", lengths: [16], color: "text-[#EB001B]", bg: "bg-[#EB001B]/10", cardBg: "from-[#EB001B] to-[#990000]", format: "standard" };
  if (/^3[47]/.test(rawNum)) return { name: "American Express", lengths: [15], color: "text-[#2E77BC]", bg: "bg-[#2E77BC]/10", cardBg: "from-[#2E77BC] to-[#1E477C]", format: "amex" };
  if (/^6(011|5|4[4-9]|22)/.test(rawNum)) return { name: "Discover", lengths: [16, 19], color: "text-[#FF6000]", bg: "bg-[#FF6000]/10", cardBg: "from-[#FF6000] to-[#993300]", format: "standard" };
  if (/^3(6|8|0[0-5])/.test(rawNum)) return { name: "Diners Club", lengths: [14], color: "text-[#004A97]", bg: "bg-[#004A97]/10", cardBg: "from-[#004A97] to-[#002A57]", format: "diners" };
  if (/^35/.test(rawNum)) return { name: "JCB", lengths: [16], color: "text-[#007940]", bg: "bg-[#007940]/10", cardBg: "from-[#007940] to-[#004920]", format: "standard" };
  
  return { name: "Unknown Network", lengths: [], color: "text-foreground/50", bg: "bg-base-200", cardBg: "from-gray-600 to-gray-900", format: "standard" };
};

const getMII = (digit) => {
  switch(digit) {
    case '1':
    case '2': return "Airlines";
    case '3': return "Travel & Entertainment";
    case '4':
    case '5': return "Banking & Financial";
    case '6': return "Merchandising & Banking";
    case '7': return "Petroleum";
    case '8': return "Healthcare & Telecom";
    case '9': return "National Assignment";
    case '0': return "ISO/TC 68 Assignment";
    default: return "Pending Input...";
  }
};

const formatCardNumber = (raw, formatType) => {
  if (!raw) return "";
  let formatted = "";
  if (formatType === "amex" || formatType === "diners") {
    for (let i = 0; i < raw.length; i++) {
      if (i === 4 || i === 10) formatted += " ";
      formatted += raw[i];
    }
  } else {
    for (let i = 0; i < raw.length; i++) {
      if (i > 0 && i % 4 === 0) formatted += " ";
      formatted += raw[i];
    }
  }
  return formatted;
};

export default function CardValidatorClient() {
  const [rawCard, setRawCard] = useState("");
  const [showVault, setShowVault] = useState(false);
  const [showMath, setShowMath] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  // --- Derived State (Instant Math) ---
  const brandInfo = useMemo(() => detectBrand(rawCard), [rawCard]);
  const formattedCard = useMemo(() => formatCardNumber(rawCard, brandInfo.format), [rawCard, brandInfo.format]);
  const miiInfo = useMemo(() => getMII(rawCard.charAt(0)), [rawCard]);

  // Advanced Luhn Breakdown
  const luhnBreakdown = useMemo(() => {
    if (!rawCard) return { isValid: false, sum: 0, steps: [] };
    
    let sum = 0;
    let shouldDouble = false;
    let steps = [];
    
    for (let i = rawCard.length - 1; i >= 0; i--) {
      let digit = parseInt(rawCard.charAt(i), 10);
      let original = digit;
      let doubled = false;
      let subtracted = false;
      
      if (shouldDouble) {
        digit *= 2;
        doubled = true;
        if (digit > 9) {
          digit -= 9;
          subtracted = true;
        }
      }
      
      sum += digit;
      shouldDouble = !shouldDouble;
      
      // Store step for visualization (unshift so it reads left-to-right)
      steps.unshift({ original, current: digit, doubled, subtracted });
    }
    
    return { isValid: sum % 10 === 0 && rawCard.length >= 13, sum, steps };
  }, [rawCard]);

  const isLengthValid = useMemo(() => brandInfo.lengths.includes(rawCard.length), [rawCard, brandInfo]);

  // Validation Status UI States
  const luhnStatus = useMemo(() => {
    if (rawCard.length === 0) return { label: "Waiting for input...", color: "text-foreground/50", bg: "bg-base-200", icon: <AlertCircle size={20} /> };
    if (rawCard.length < 13) return { label: "Typing...", color: "text-warning", bg: "bg-warning/10", icon: <AlertCircle size={20} /> };
    if (luhnBreakdown.isValid) return { label: "Passed (Valid)", color: "text-success", bg: "bg-success/10 border-success/30 border", icon: <CheckCircle2 size={20} /> };
    return { label: "Failed (Invalid)", color: "text-error", bg: "bg-error/10 border-error/30 border", icon: <XCircle size={20} /> };
  }, [rawCard, luhnBreakdown.isValid]);

  const lengthStatus = useMemo(() => {
    if (rawCard.length === 0) return { label: "Waiting...", color: "text-foreground/50", bg: "bg-base-200", icon: <FileDigit size={20} /> };
    if (isLengthValid) return { label: "Length Correct", color: "text-success", bg: "bg-success/10 border-success/30 border", icon: <CheckCircle2 size={20} /> };
    if (brandInfo.lengths.length > 0 && rawCard.length < Math.max(...brandInfo.lengths)) return { label: "Incomplete", color: "text-warning", bg: "bg-warning/10", icon: <AlertCircle size={20} /> };
    return { label: "Invalid Length", color: "text-error", bg: "bg-error/10 border-error/30 border", icon: <XCircle size={20} /> };
  }, [rawCard, isLengthValid, brandInfo]);

  // --- Handlers ---
  const handleInputChange = (e) => {
    const sanitized = e.target.value.replace(/\D/g, "");
    if (sanitized.length <= 19) setRawCard(sanitized);
  };

  const handleClear = () => { setRawCard(""); setShowMath(false); };

  const injectTestCard = (num) => {
    setRawCard(num);
    setShowVault(false);
  };

  const copyToClipboard = async (text, id) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {}
  };

  const getPlaceholder = () => {
    if (brandInfo.format === "amex") return "•••• •••••• •••••";
    if (brandInfo.format === "diners") return "•••• •••••• ••••";
    return "•••• •••• •••• ••••";
  };

  const overallValid = luhnBreakdown.isValid && isLengthValid;

  return (
    <div className="max-w-6xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-10 rounded-[1.5rem] sm:rounded-[3rem] shadow-2xl border border-base-200/60 overflow-hidden relative">
      
      {/* Ultimate Trust Banner */}
      <div className="absolute top-0 left-0 w-full bg-success/10 border-b border-success/20 py-2.5 px-4 flex items-center justify-center gap-2 z-10">
        <ShieldCheck size={16} className="text-success shrink-0" />
        <p className="text-[10px] sm:text-xs font-black text-success uppercase tracking-widest text-center">
          100% Secure & Private. Validation runs locally in your browser. No data is sent to a server.
        </p>
      </div>

      <div className="mt-10 sm:mt-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 mb-8 sm:mb-10 border-b border-base-200 pb-6 sm:pb-8">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="p-3 sm:p-4 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm shrink-0">
              <Lock size={28} className="sm:w-8 sm:h-8" />
            </div>
            <div>
              <h2 className="text-xl sm:text-3xl font-extrabold text-foreground tracking-tight leading-tight flex items-center gap-2">
                Card Validator <span className="text-primary text-lg sm:text-2xl">PRO</span>
              </h2>
              <p className="text-[10px] sm:text-xs md:text-sm text-foreground/60 font-medium mt-1">
                Instant Network Detection & Luhn Check for Developers
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button 
              onClick={() => setShowVault(!showVault)}
              className={`flex-1 sm:flex-none btn btn-sm border-none rounded-xl transition-colors font-bold ${showVault ? 'bg-primary text-white' : 'bg-primary/10 text-primary hover:bg-primary/20'}`}
            >
              <Database size={14} className="mr-1.5"/> Test Vault
            </button>
            <button 
              onClick={handleClear} 
              disabled={!rawCard}
              className="flex-1 sm:flex-none btn btn-sm bg-base-200 hover:bg-error/10 text-foreground hover:text-error border-none rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-bold"
            >
              <RefreshCw size={14} className="mr-1.5"/> Clear
            </button>
          </div>
        </div>

        {/* Developer Test Vault (Collapsible) */}
        {showVault && (
          <div className="mb-8 p-5 sm:p-6 bg-base-200/50 rounded-[1.5rem] border border-base-300 animate-in fade-in slide-in-from-top-4 shadow-inner">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-2">
                <Database size={16} className="text-primary"/> Developer Test Cards
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {TEST_CARDS.map((card, idx) => (
                <button 
                  key={idx} 
                  onClick={() => injectTestCard(card.number)}
                  className="flex flex-col text-left p-3 rounded-xl bg-base-100 border border-base-300 hover:border-primary/50 hover:bg-primary/5 transition-all group shadow-sm"
                >
                  <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/50 group-hover:text-primary transition-colors">{card.brand}</span>
                  <div className="flex items-center justify-between mt-1">
                    <span className="font-mono text-sm font-bold text-foreground">{formatCardNumber(card.number, detectBrand(card.number).format)}</span>
                    <Play size={14} className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* --- LEFT PANE: SECURE INPUT & VIRTUAL CARD --- */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Interactive Virtual Card */}
            <div className={`relative w-full max-w-md mx-auto aspect-[1.58/1] rounded-[1.5rem] p-6 sm:p-8 text-white overflow-hidden transition-all duration-700 shadow-2xl bg-gradient-to-br ${brandInfo.cardBg}`}>
              {/* Card Holographic Decals */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none transition-all duration-700"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-black/10 rounded-full blur-2xl -ml-10 -mb-10 pointer-events-none transition-all duration-700"></div>
              
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex justify-between items-start">
                  <CreditCard size={36} className="opacity-80 drop-shadow-md" />
                  <span className="font-black text-lg sm:text-xl tracking-widest opacity-90 drop-shadow-md">
                    {rawCard ? brandInfo.name : "CARD"}
                  </span>
                </div>
                
                <div className="flex flex-col gap-2">
                  <span className="text-2xl sm:text-3xl md:text-4xl font-mono tracking-widest drop-shadow-lg min-h-[40px]">
                    {formattedCard || getPlaceholder()}
                  </span>
                  <div className="flex items-center justify-between opacity-80 mt-2">
                    <div className="flex flex-col">
                      <span className="text-[8px] sm:text-[10px] uppercase tracking-widest font-bold">MII Identifier</span>
                      <span className="text-xs sm:text-sm font-semibold truncate max-w-[150px]">{rawCard ? miiInfo : "••••"}</span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-[8px] sm:text-[10px] uppercase tracking-widest font-bold">Valid Check</span>
                      <span className="text-xs sm:text-sm font-semibold">{overallValid ? "PASSED" : "••••"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Input Field */}
            <div className="flex flex-col gap-3 mt-2">
              <div className="flex items-center justify-between pl-1">
                <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/70 flex items-center gap-1.5">
                  <Hash size={14} className="text-primary"/> Enter Card Number
                </label>
                {rawCard && (
                  <button 
                    onClick={() => copyToClipboard(rawCard, "raw")}
                    className="text-[10px] font-bold text-foreground/40 hover:text-primary transition-colors flex items-center gap-1"
                  >
                    {copiedId === "raw" ? <CheckCircle2 size={12}/> : <Copy size={12}/>}
                    {copiedId === "raw" ? "Copied" : "Copy Raw"}
                  </button>
                )}
              </div>
              <div className="relative group">
                <input 
                  type="text" 
                  inputMode="numeric"
                  value={formattedCard}
                  onChange={handleInputChange}
                  className="w-full bg-base-100 border-2 border-base-300 rounded-[1.25rem] py-4 sm:py-5 px-5 sm:px-6 text-xl sm:text-2xl md:text-3xl font-black text-foreground outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all shadow-inner tracking-widest placeholder-foreground/20"
                  placeholder={getPlaceholder()}
                />
                {/* Visual Status Indicator right in the input */}
                <div className="absolute right-5 top-1/2 -translate-y-1/2 transition-all duration-300">
                  {rawCard.length > 0 && (
                    overallValid 
                      ? <CheckCircle2 size={28} className="text-success animate-in zoom-in" />
                      : <AlertCircle size={28} className="text-warning/50 animate-in zoom-in" />
                  )}
                </div>
              </div>
              <p className="text-[10px] sm:text-xs text-foreground/50 font-medium leading-relaxed pl-1">
                Spaces are added automatically. We do not support storing or processing full PANs outside of this local browser session.
              </p>
            </div>
          </div>

          {/* --- RIGHT PANE: LIVE DASHBOARD --- */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/50 mb-1 pl-1 flex items-center gap-2 border-b border-base-200 pb-3">
              <ScanFace size={16} /> Real-Time Diagnostic
            </h3>

            {/* 1. Network / Brand */}
            <div className="bg-base-100 p-5 rounded-2xl border border-base-200 shadow-sm flex items-center justify-between transition-all duration-300 hover:border-primary/30">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl transition-colors duration-500 shadow-sm ${brandInfo.bg} ${brandInfo.color}`}>
                  <CreditCard size={24} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-foreground/50 mb-0.5">Network Detected</span>
                  <span className={`text-lg sm:text-xl font-black transition-colors duration-500 ${brandInfo.color === 'text-foreground/50' && rawCard ? 'text-foreground' : brandInfo.color}`}>
                    {rawCard ? brandInfo.name : "Waiting..."}
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Length Validation */}
            <div className={`p-5 rounded-2xl transition-all duration-500 shadow-sm flex items-center justify-between ${lengthStatus.bg}`}>
              <div className="flex flex-col w-full">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-foreground/50">BIN Length Check</span>
                  <span className="text-[10px] font-bold text-foreground/40">{rawCard.length} digits</span>
                </div>
                <div className={`flex items-center justify-between w-full text-lg sm:text-xl font-black transition-colors duration-500 ${lengthStatus.color}`}>
                  <span>{lengthStatus.label}</span>
                  {lengthStatus.icon}
                </div>
              </div>
            </div>

            {/* 3. Luhn Mathematical Check (Expandable) */}
            <div className={`rounded-2xl transition-all duration-500 shadow-sm overflow-hidden border ${luhnStatus.bg.replace(' border', '')} ${showMath ? 'border-primary/30' : 'border-transparent'}`}>
              <div className="p-5 flex items-center justify-between">
                <div className="flex flex-col w-full">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-foreground/50">Luhn Checksum (Mod 10)</span>
                    {rawCard.length > 0 && (
                      <button 
                        onClick={() => setShowMath(!showMath)}
                        className="text-[10px] font-bold text-primary hover:text-primary/70 transition-colors flex items-center gap-1"
                      >
                        <CalcIcon size={12} /> {showMath ? "Hide Math" : "Show Math"}
                      </button>
                    )}
                  </div>
                  <div className={`flex items-center justify-between w-full text-lg sm:text-xl font-black transition-colors duration-500 ${luhnStatus.color}`}>
                    <span>{luhnStatus.label}</span>
                    {luhnStatus.icon}
                  </div>
                </div>
              </div>
              
              {/* The "God-Tier" Educational Math Visualizer */}
              {showMath && rawCard.length > 0 && (
                <div className="bg-base-100/80 p-4 border-t border-base-200/50 animate-in slide-in-from-top-4">
                  <p className="text-[9px] text-foreground/50 uppercase tracking-widest font-bold mb-3 text-center">Step-by-Step Breakdown</p>
                  
                  <div className="flex flex-wrap gap-2 justify-center mb-4 font-mono text-xs">
                    {luhnBreakdown.steps.map((step, idx) => (
                      <div key={idx} className={`flex flex-col items-center border rounded p-1.5 min-w-[28px] ${step.doubled ? 'bg-primary/5 border-primary/30' : 'bg-base-200 border-base-300'}`}>
                        <span className="font-bold text-foreground/70 border-b border-base-300 w-full text-center pb-0.5 mb-0.5">{step.original}</span>
                        {step.doubled ? (
                          <span className={`font-black ${step.subtracted ? 'text-warning' : 'text-primary'}`} title={step.subtracted ? `${step.original}*2 = ${step.original*2}, -9 = ${step.current}` : `${step.original}*2 = ${step.current}`}>
                            {step.current}
                          </span>
                        ) : (
                          <span className="font-medium text-foreground/50">{step.current}</span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between bg-base-200 p-3 rounded-xl border border-base-300">
                    <span className="text-xs font-bold text-foreground/70">Total Sum:</span>
                    <span className="font-mono text-sm font-black">{luhnBreakdown.sum}</span>
                  </div>
                  <div className="flex items-center justify-between bg-base-200 p-3 rounded-xl border border-base-300 mt-2">
                    <span className="text-xs font-bold text-foreground/70">Modulo 10:</span>
                    <span className={`font-mono text-sm font-black ${luhnBreakdown.isValid ? 'text-success' : 'text-error'}`}>
                      {luhnBreakdown.sum} % 10 = {luhnBreakdown.sum % 10}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* 4. MII (Industry Identifier) */}
            <div className="bg-base-100 p-5 rounded-2xl border border-base-200 shadow-sm flex items-center justify-between transition-all duration-300 hover:border-primary/30">
              <div className="flex items-center gap-4 w-full">
                <div className="p-3 rounded-xl bg-base-200 text-foreground/60 transition-colors duration-500">
                  <Building size={24} />
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-foreground/50 mb-0.5">Industry Identifier (MII)</span>
                  <span className="text-sm sm:text-base font-black text-foreground transition-colors duration-500 truncate">
                    {miiInfo}
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}