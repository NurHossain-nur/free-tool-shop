"use client";

import React, { useState, useMemo } from "react";
import { 
  Calculator, 
  DollarSign, 
  Globe, 
  RefreshCcw, 
  Wallet, 
  Receipt, 
  Settings2,
  ArrowRightLeft,
  Percent,
  Info,
  Sparkles,
  Copy,
  CheckCircle2,
  Trash2
} from "lucide-react";

// --- Helpers ---
const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount || 0);
};

// --- Transaction Types ---
const TRANSACTION_TYPES = {
  standard: { label: "Standard Commercial / Invoicing", rate: 3.49, fixed: 0.49 },
  legacy: { label: "Legacy / Merchant", rate: 2.9, fixed: 0.30 },
  micro: { label: "Micropayments", rate: 5.0, fixed: 0.05 },
  charity: { label: "Non-Profit / Charity", rate: 1.99, fixed: 0.49 },
  custom: { label: "Custom Rate", rate: 0, fixed: 0 },
};

export default function PaypalCalculatorClient() {
  // --- State: Core ---
  const [mode, setMode] = useState("forward"); // 'forward' = Deductions, 'reverse' = Invoice
  const [amountStr, setAmountStr] = useState("1000");

  // --- State: Settings ---
  const [transactionType, setTransactionType] = useState("standard");
  const [isCrossBorder, setIsCrossBorder] = useState(false);
  const [isCurrencyConv, setIsCurrencyConv] = useState(false);

  // --- State: Custom Rates ---
  const [customRateStr, setCustomRateStr] = useState("2.9");
  const [customFixedStr, setCustomFixedStr] = useState("0.30");

  const [copiedId, setCopiedId] = useState(null);

  // --- Math Logic (Instant onChange) ---
  const results = useMemo(() => {
    const amount = Math.max(0, parseFloat(amountStr) || 0);
    
    // Determine Base Rates
    const isCustom = transactionType === "custom";
    const baseRate = isCustom ? (parseFloat(customRateStr) || 0) : TRANSACTION_TYPES[transactionType].rate;
    const fixedFee = isCustom ? (parseFloat(customFixedStr) || 0) : TRANSACTION_TYPES[transactionType].fixed;

    // Determine Add-ons
    const crossBorderFee = isCrossBorder ? 1.50 : 0;
    const currencyConvFee = isCurrencyConv ? 4.00 : 0;

    const totalRate = baseRate + crossBorderFee + currencyConvFee;
    const decimalRate = totalRate / 100;

    let gross = 0;
    let net = 0;
    let fee = 0;

    if (amount > 0) {
      if (mode === "forward") {
        // Mode 1: Given Gross, calculate Net & Fee
        gross = amount;
        fee = (gross * decimalRate) + fixedFee;
        net = Math.max(0, gross - fee);
      } else {
        // Mode 2: Given desired Net, reverse calculate Gross & Fee
        net = amount;
        
        // Prevent division by zero or negative if rate >= 100%
        if (decimalRate < 1) {
          gross = (net + fixedFee) / (1 - decimalRate);
          fee = gross - net;
        } else {
          gross = 0;
          fee = 0;
        }
      }
    }

    // Visual Bar Percentages
    const safeGross = Math.max(1, gross); // Prevent div by 0
    const feePctBar = Math.min(100, (fee / safeGross) * 100);
    const netPctBar = Math.max(0, 100 - feePctBar);

    // Breakdown String
    let breakdownArr = [`${baseRate.toFixed(2)}% + $${fixedFee.toFixed(2)}`];
    if (isCrossBorder) breakdownArr.push("1.5% Int'l");
    if (isCurrencyConv) breakdownArr.push("4.0% Conv.");
    const breakdownStr = breakdownArr.join(" + ");

    return {
      gross,
      net,
      fee,
      totalRate,
      decimalRate,
      fixedFee,
      feePctBar,
      netPctBar,
      breakdownStr,
      rawAmount: amount
    };
  }, [mode, amountStr, transactionType, isCrossBorder, isCurrencyConv, customRateStr, customFixedStr]);

  // --- Quick Actions ---
  const clearAll = () => setAmountStr("");
  
  const addQuickAmount = (amt) => {
    const current = parseFloat(amountStr) || 0;
    setAmountStr((current + amt).toString());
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

  // --- Live Formula String Generator ---
  const renderFormula = () => {
    if (results.rawAmount === 0) return "Enter an amount to see the live math.";
    
    if (mode === "forward") {
      return `Fee = (${formatCurrency(results.gross)} × ${results.decimalRate.toFixed(4)}) + $${results.fixedFee.toFixed(2)}`;
    } else {
      return `Gross = (${formatCurrency(results.net)} + $${results.fixedFee.toFixed(2)}) ÷ (1 - ${results.decimalRate.toFixed(4)})`;
    }
  };

  // --- Reusable Toggle Switch Component ---
  const ToggleSwitch = ({ enabled, setEnabled, label, description, icon: Icon, rateAddon }) => (
    <div 
      onClick={() => setEnabled(!enabled)}
      className={`flex flex-col p-3 sm:p-4 rounded-xl border cursor-pointer transition-all ${
        enabled ? "bg-primary/5 border-primary/30 shadow-sm" : "bg-base-100 border-base-300 hover:border-base-300/80 hover:bg-base-200/50"
      }`}
    >
      <div className="flex items-center justify-between mb-1.5 sm:mb-2">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className={`p-1.5 sm:p-2 rounded-lg ${enabled ? "bg-primary/10 text-primary" : "bg-base-200 text-foreground/50"}`}>
            <Icon size={16} className="sm:w-[18px] sm:h-[18px]" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs sm:text-sm font-bold text-foreground leading-tight">{label}</span>
            <span className="text-[9px] sm:text-[10px] uppercase font-bold text-foreground/50">+{rateAddon}% fee</span>
          </div>
        </div>
        <div className={`relative inline-flex h-5 sm:h-6 w-9 sm:w-11 items-center rounded-full transition-colors ${enabled ? 'bg-primary' : 'bg-base-300 shrink-0'}`}>
          <span className={`inline-block h-3 sm:h-4 w-3 sm:w-4 transform rounded-full bg-white transition-transform ${enabled ? 'translate-x-5 sm:translate-x-6' : 'translate-x-1'}`} />
        </div>
      </div>
      <p className="text-[10px] sm:text-xs text-foreground/60 leading-relaxed pl-9 sm:pl-12">
        {description}
      </p>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-10 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8 border-b border-base-200 pb-5 sm:pb-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm shrink-0">
            <Calculator size={24} className="sm:w-8 sm:h-8" />
          </div>
          <div>
            <h2 className="text-lg sm:text-2xl md:text-3xl font-extrabold text-foreground tracking-tight leading-tight">PayPal Fee Calculator</h2>
            <p className="text-[10px] sm:text-xs md:text-sm text-foreground/60 font-medium mt-1">Calculate deductions and reverse-engineer your invoices instantly.</p>
          </div>
        </div>
        <button onClick={clearAll} className="btn btn-sm bg-error/10 hover:bg-error text-error hover:text-white border-none rounded-lg w-full sm:w-auto mt-2 sm:mt-0">
          <Trash2 size={14} className="mr-1.5"/> Clear All
        </button>
      </div>

      {/* Mode Toggle (Segmented Control) */}
      <div className="bg-base-200/50 p-1.5 rounded-2xl flex flex-col sm:flex-row mb-8 sm:mb-10 border border-base-300 relative">
        <button
          onClick={() => setMode("forward")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 sm:py-4 px-2 sm:px-4 rounded-xl text-sm sm:text-base font-bold transition-all ${
            mode === "forward" ? "bg-base-100 text-foreground shadow-md border border-base-300/50 z-10" : "text-foreground/60 hover:text-foreground"
          }`}
        >
          <Receipt size={18} className={mode === "forward" ? "text-primary shrink-0" : "shrink-0"} />
          <span className="truncate">Calculate Fees <span className="hidden md:inline">(I am receiving)</span></span>
        </button>
        <button
          onClick={() => setMode("reverse")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 sm:py-4 px-2 sm:px-4 rounded-xl text-sm sm:text-base font-bold transition-all ${
            mode === "reverse" ? "bg-base-100 text-foreground shadow-md border border-base-300/50 z-10" : "text-foreground/60 hover:text-foreground"
          }`}
        >
          <Wallet size={18} className={mode === "reverse" ? "text-secondary shrink-0" : "shrink-0"} />
          <span className="truncate">Calculate Invoice <span className="hidden md:inline">(I want to net)</span></span>
        </button>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* --- LEFT PANE: INPUTS --- */}
        <div className="lg:col-span-6 flex flex-col gap-6 sm:gap-8">
          
          {/* Quick Add Chips */}
          <div className="flex flex-wrap items-center gap-2 mb-[-16px] z-10 pl-1">
            <span className="text-[10px] font-bold text-foreground/50 uppercase mr-1">Quick Test:</span>
            {[10, 100, 1000].map(amt => (
              <button key={amt} onClick={() => addQuickAmount(amt)} className="text-[10px] sm:text-xs font-bold bg-base-200 hover:bg-primary hover:text-white px-2 sm:px-3 py-1 rounded-md transition-colors text-foreground/70">
                +${amt}
              </button>
            ))}
          </div>

          {/* Primary Amount Input */}
          <div className="flex flex-col gap-2 sm:gap-3 relative group">
            <label className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-foreground/80 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-0">
              <span>{mode === "forward" ? "Invoice / Gross Amount" : "Desired Net Payout"}</span>
              <span className="text-[10px] font-normal lowercase bg-base-200 px-2 py-1 rounded text-foreground/60 w-fit">
                {mode === "forward" ? "What the buyer sends" : "What you want in your balance"}
              </span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 sm:pl-6 flex items-center pointer-events-none">
                <DollarSign size={24} className="text-foreground/40 sm:w-[28px] sm:h-[28px]" />
              </div>
              <input 
                type="number" min="0" step="0.01"
                value={amountStr}
                onChange={(e) => setAmountStr(e.target.value)}
                className={`w-full h-20 sm:h-24 pl-10 sm:pl-14 pr-6 bg-base-200/40 border-2 ${mode === 'forward' ? 'focus:border-primary focus:ring-primary/10' : 'focus:border-secondary focus:ring-secondary/10'} border-base-300 rounded-2xl sm:rounded-[1.5rem] focus:bg-base-100 focus:ring-4 text-3xl sm:text-4xl md:text-5xl font-black text-foreground transition-all outline-none shadow-inner`}
                placeholder="0.00"
              />
            </div>
          </div>

          {/* Transaction Type Dropdown */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/80 pl-1">Transaction Type</label>
            <div className="relative">
              <select 
                value={transactionType}
                onChange={(e) => setTransactionType(e.target.value)}
                className="w-full h-12 sm:h-14 pl-4 pr-10 bg-base-100 border border-base-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm sm:text-base font-bold text-foreground transition-all outline-none shadow-inner appearance-none cursor-pointer"
              >
                {Object.entries(TRANSACTION_TYPES).map(([key, data]) => (
                  <option key={key} value={key}>
                    {data.label} {key !== 'custom' && `(${data.rate.toFixed(2)}% + $${data.fixed.toFixed(2)})`}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                <ArrowRightLeft size={16} className="text-foreground/40 rotate-90" />
              </div>
            </div>
          </div>

          {/* Custom Rate Override */}
          {transactionType === "custom" && (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 animate-in fade-in slide-in-from-top-2 p-3 sm:p-4 bg-base-200/50 rounded-xl border border-base-300">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-foreground/60">Custom Percentage</label>
                <div className="relative">
                  <input 
                    type="number" min="0" step="0.01"
                    value={customRateStr}
                    onChange={(e) => setCustomRateStr(e.target.value)}
                    className="w-full bg-base-100 border border-base-300 rounded-xl p-2.5 sm:p-3 pr-8 text-sm font-bold text-foreground outline-none focus:border-primary shadow-inner"
                  />
                  <Percent size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-foreground/60">Fixed Fee</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40 font-bold text-sm">$</span>
                  <input 
                    type="number" min="0" step="0.01"
                    value={customFixedStr}
                    onChange={(e) => setCustomFixedStr(e.target.value)}
                    className="w-full bg-base-100 border border-base-300 rounded-xl p-2.5 sm:p-3 pl-7 text-sm font-bold text-foreground outline-none focus:border-primary shadow-inner"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Advanced Fee Toggles */}
          <div className="flex flex-col gap-3 sm:gap-4 bg-base-200/30 p-3 sm:p-5 rounded-2xl border border-base-200">
            <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/60 flex items-center gap-2 pl-1">
              <Settings2 size={14}/> Advanced International Fees
            </h3>
            <div className="flex flex-col gap-2 sm:gap-3">
              <ToggleSwitch 
                enabled={isCrossBorder} setEnabled={setIsCrossBorder} 
                label="Cross-Border Transaction" icon={Globe} rateAddon="1.50" 
                description="PayPal charges an extra 1.5% for receiving funds from a buyer outside your country."
              />
              <ToggleSwitch 
                enabled={isCurrencyConv} setEnabled={setIsCurrencyConv} 
                label="Currency Conversion" icon={RefreshCcw} rateAddon="4.00" 
                description="If PayPal has to convert the currency before depositing it into your account, they charge a 4.0% spread."
              />
            </div>
          </div>

        </div>

        {/* --- RIGHT PANE: LIVE RESULTS --- */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="bg-[#0F172A] rounded-[1.5rem] sm:rounded-[2rem] border border-gray-800 overflow-hidden shadow-2xl relative h-full flex flex-col">
            
            {/* Visual Breakdown Bar */}
            <div className="p-5 sm:p-8 pb-0">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider">Gross Breakdown</span>
                <span className="text-[10px] sm:text-xs font-bold bg-gray-800 text-gray-300 px-2 py-1 rounded-md">
                  Total Rate: {results.totalRate.toFixed(2)}% + ${results.fixedFee.toFixed(2)}
                </span>
              </div>
              <div className="w-full h-3 sm:h-4 rounded-full overflow-hidden flex bg-gray-800">
                <div style={{ width: `${results.netPctBar}%` }} className="bg-emerald-500 transition-all duration-500" title="Your Money"></div>
                <div style={{ width: `${results.feePctBar}%` }} className="bg-rose-500 transition-all duration-500" title="PayPal Fees"></div>
              </div>
              <div className="flex justify-between mt-2 px-1">
                <span className="text-[9px] sm:text-[10px] font-bold text-emerald-500 flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> Net Keep ({results.netPctBar.toFixed(1)}%)</span>
                <span className="text-[9px] sm:text-[10px] font-bold text-rose-500 flex items-center gap-1.5">Fees ({results.feePctBar.toFixed(1)}%) <div className="w-2 h-2 rounded-full bg-rose-500"></div></span>
              </div>
            </div>

            {/* Metrics Dashboard */}
            <div className="p-5 sm:p-8 flex flex-col gap-4 sm:gap-6 flex-1 justify-center">
              
              <div className="flex items-center justify-between py-3 sm:py-4 border-b border-gray-800/80 group">
                <span className="text-sm sm:text-base font-medium text-gray-400">Total Invoice / Gross</span>
                <div className="flex items-center gap-3">
                  <span className="text-lg sm:text-xl font-bold font-mono text-white">{formatCurrency(results.gross)}</span>
                  <button 
                    onClick={() => copyToClipboard(results.gross.toFixed(2), "gross")}
                    className="text-gray-500 hover:text-white transition-colors"
                    title="Copy Gross Amount"
                  >
                    {copiedId === "gross" ? <CheckCircle2 size={16} className="text-emerald-400"/> : <Copy size={16}/>}
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-between py-3 sm:py-4 border-b border-gray-800/80">
                <div className="flex flex-col">
                  <span className="text-sm sm:text-base font-medium text-gray-400 flex items-center gap-2">
                    PayPal Fees
                    <Info size={12} className="opacity-50" />
                  </span>
                  {results.gross > 0 && (
                    <span className="text-[9px] sm:text-[10px] text-rose-500/80 font-medium mt-0.5 max-w-[150px] sm:max-w-full">
                      ({results.breakdownStr})
                    </span>
                  )}
                </div>
                <span className="text-lg sm:text-xl font-bold font-mono text-rose-500">-{formatCurrency(results.fee)}</span>
              </div>

              {/* Live Algebraic Formula Box */}
              <div className="bg-blue-500/10 border border-blue-500/20 p-3 sm:p-4 rounded-xl flex items-start sm:items-center gap-3 text-blue-400 mt-2">
                <Sparkles size={16} className="shrink-0 mt-0.5 sm:mt-0" />
                <div className="text-xs sm:text-sm font-medium">
                  <span className="font-bold uppercase tracking-wider text-[9px] sm:text-[10px] block mb-1 opacity-70">Live Algebraic Formula:</span>
                  <span className="font-mono bg-black/30 px-2 py-1 rounded text-blue-300 text-[10px] sm:text-xs break-all leading-relaxed inline-block">
                    {renderFormula()}
                  </span>
                </div>
              </div>

            </div>

            {/* Massive Net Payout Banner */}
            <div className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] p-5 sm:p-10 border-t border-gray-800 mt-auto">
              <div className="flex flex-col text-center sm:text-left relative group">
                <span className="text-[10px] sm:text-xs font-bold text-emerald-400 uppercase tracking-widest mb-1 sm:mb-2 flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2">
                  <Wallet size={14} className="sm:w-4 sm:h-4"/> Net You Keep
                </span>
                
                <div className="flex flex-col sm:flex-row items-center sm:items-baseline justify-center sm:justify-start gap-2 sm:gap-4">
                  <span className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tighter break-all">
                    {formatCurrency(results.net)}
                  </span>
                  <button 
                    onClick={() => copyToClipboard(results.net.toFixed(2), "net")}
                    className="text-gray-500 hover:text-emerald-400 transition-colors bg-gray-800/50 p-2 rounded-lg opacity-100 sm:opacity-0 group-hover:opacity-100"
                    title="Copy Net Amount"
                  >
                    {copiedId === "net" ? <CheckCircle2 size={20} /> : <Copy size={20}/>}
                  </button>
                </div>

                {mode === "reverse" && results.gross > 0 && (
                  <p className="text-[10px] sm:text-xs text-gray-500 mt-3 sm:mt-4 max-w-xs sm:max-w-sm mx-auto sm:mx-0 leading-relaxed">
                    To receive exactly {formatCurrency(results.net)} from PayPal, you must charge the buyer <strong className="text-gray-300 bg-gray-800 px-1 py-0.5 rounded">{formatCurrency(results.gross)}</strong> upfront.
                  </p>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}