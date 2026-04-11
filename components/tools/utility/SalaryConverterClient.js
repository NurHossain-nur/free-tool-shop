"use client";

import React, { useState, useMemo } from "react";
import { 
  Calculator, 
  DollarSign, 
  Clock, 
  Briefcase, 
  Info,
  Zap,
  CheckCircle2,
  Copy,
  WalletCards,
  Trash2,
  Umbrella
} from "lucide-react";

// --- Formatting Helpers ---
const formatCurrency = (amount, symbol) => {
  if (amount === 0) return "";
  return `${symbol}${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)}`;
};

export default function SalaryConverterClient() {
  // --- Core State ---
  // Single Source of Truth: Base Hourly Rate
  const [baseHourly, setBaseHourly] = useState(48.076923);
  
  // Global Settings
  const [currency, setCurrency] = useState("$");
  const [taxRate, setTaxRate] = useState(22); // Default 22% effective tax rate

  // Schedule Tuner State
  const [schedule, setSchedule] = useState({
    hoursPerDay: 8,
    daysPerWeek: 5,
    weeksPerYear: 52,
  });

  // UI State
  const [focused, setFocused] = useState({ field: null, val: "" });
  const [copiedId, setCopiedId] = useState(null);

  // --- Derived Math ---
  const safeH = schedule.hoursPerDay || 1;
  const safeD = schedule.daysPerWeek || 1;
  const safeW = schedule.weeksPerYear || 1;
  
  const totalYearlyHours = safeH * safeD * safeW;

  const computedValues = useMemo(() => {
    const yearly = baseHourly * totalYearlyHours;
    return {
      hourly: baseHourly,
      daily: baseHourly * safeH,
      weekly: baseHourly * safeH * safeD,
      biweekly: yearly / 26,
      monthly: yearly / 12,
      yearly: yearly,
    };
  }, [baseHourly, totalYearlyHours, safeH, safeD]);

  // Tax & Take-Home Math
  const netYearly = computedValues.yearly * (1 - taxRate / 100);
  const netMonthly = netYearly / 12;
  const totalTaxes = computedValues.yearly - netYearly;
  const freelanceTakeHome = computedValues.yearly * (1 - 0.153); // Subtract 15.3% SE Tax

  // Visual Bar Percentages
  const netPct = 100 - taxRate;
  const taxPct = taxRate;

  // --- Handlers ---
  const handleScheduleChange = (field, value) => {
    const num = Math.max(0, parseFloat(value) || 0);
    setSchedule(prev => ({ ...prev, [field]: num }));
  };

  const applySchedulePreset = (h, d, w) => {
    setSchedule({ hoursPerDay: h, daysPerWeek: d, weeksPerYear: w });
  };

  const applySalaryPreset = (type, amount) => {
    if (type === "yearly") {
      setBaseHourly(amount / totalYearlyHours);
    } else if (type === "hourly") {
      setBaseHourly(amount);
    }
  };

  const handleClear = () => {
    setBaseHourly(0);
    setFocused({ field: null, val: "" });
  };

  const handleFocus = (field, numValue) => {
    const strVal = numValue === 0 ? "" : numValue.toFixed(2).replace(/\.00$/, "");
    setFocused({ field, val: strVal });
  };

  const handleBlur = () => {
    setFocused({ field: null, val: "" });
  };

  const handleMonetaryChange = (field, e) => {
    const rawVal = e.target.value;
    const cleaned = rawVal.replace(/[^0-9.]/g, "");
    
    // Prevent multiple decimals
    const parts = cleaned.split(".");
    const sanitized = parts[0] + (parts.length > 1 ? "." + parts[1] : "");

    setFocused({ field, val: sanitized });

    const num = parseFloat(sanitized) || 0;
    let newHourly = 0;

    // Reverse-calculate hourly from the edited field
    switch (field) {
      case "hourly": newHourly = num; break;
      case "daily": newHourly = num / safeH; break;
      case "weekly": newHourly = num / (safeH * safeD); break;
      case "biweekly": newHourly = (num * 26) / totalYearlyHours; break;
      case "monthly": newHourly = (num * 12) / totalYearlyHours; break;
      case "yearly": newHourly = num / totalYearlyHours; break;
      default: break;
    }
    setBaseHourly(newHourly);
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

  const getDisplayValue = (field) => {
    if (focused.field === field) return focused.val;
    return parseFloat(computedValues[field] || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  return (
    <div className="max-w-6xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-10 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 mb-8 sm:mb-10 border-b border-base-200 pb-6 sm:pb-8">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-3 sm:p-4 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm shrink-0">
            <Calculator size={28} className="sm:w-8 sm:h-8" />
          </div>
          <div>
            <h2 className="text-xl sm:text-3xl font-extrabold text-foreground tracking-tight leading-tight">
              Salary Converter
            </h2>
            <p className="text-[10px] sm:text-xs md:text-sm text-foreground/60 font-medium mt-1">
              Convert between hourly, monthly, and yearly wages instantly.
            </p>
          </div>
        </div>
        
        {/* Controls: Currency & Presets */}
        <div className="flex flex-col items-start md:items-end w-full md:w-auto mt-2 md:mt-0 gap-3">
          <div className="flex items-center justify-between md:justify-end gap-2 w-full md:w-auto">
            <select 
              value={currency} 
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-base-200 text-foreground border border-base-300 rounded-lg px-3 py-1.5 text-[10px] sm:text-xs font-bold outline-none focus:border-primary shadow-sm cursor-pointer"
            >
              <option value="$">USD ($)</option>
              <option value="£">GBP (£)</option>
              <option value="€">EUR (€)</option>
              <option value="₹">INR (₹)</option>
              <option value="A$">AUD (A$)</option>
              <option value="C$">CAD (C$)</option>
            </select>
            <button onClick={handleClear} className="text-[10px] sm:text-xs font-bold bg-error/10 hover:bg-error hover:text-white text-error px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5">
              <Trash2 size={14} /> Clear
            </button>
          </div>

          <div className="flex flex-col items-start md:items-end w-full md:w-auto">
            <span className="text-[10px] font-bold uppercase tracking-wider text-foreground/50 mb-1.5 flex items-center gap-1">
              <Zap size={12} className="text-warning"/> Quick Test
            </span>
            <div className="flex flex-wrap justify-end gap-1.5">
              <button onClick={() => applySalaryPreset("yearly", 50000)} className="text-[10px] sm:text-xs font-bold bg-base-200 hover:bg-primary hover:text-white px-2.5 py-1.5 rounded-lg transition-colors text-foreground/70">{currency}50k/yr</button>
              <button onClick={() => applySalaryPreset("yearly", 100000)} className="text-[10px] sm:text-xs font-bold bg-base-200 hover:bg-primary hover:text-white px-2.5 py-1.5 rounded-lg transition-colors text-foreground/70">{currency}100k/yr</button>
              <button onClick={() => applySalaryPreset("hourly", 30)} className="text-[10px] sm:text-xs font-bold bg-base-200 hover:bg-secondary hover:text-white px-2.5 py-1.5 rounded-lg transition-colors text-foreground/70">{currency}30/hr</button>
              <button onClick={() => applySalaryPreset("hourly", 50)} className="text-[10px] sm:text-xs font-bold bg-base-200 hover:bg-secondary hover:text-white px-2.5 py-1.5 rounded-lg transition-colors text-foreground/70">{currency}50/hr</button>
            </div>
          </div>
        </div>
      </div>

      {/* --- TOP SECTION: Schedule Tuner --- */}
      <div className="bg-base-200/40 p-5 sm:p-7 rounded-[1.5rem] border border-base-300 shadow-sm mb-8 sm:mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-primary" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/80">
              Work Schedule Tuner
            </h3>
          </div>
          {/* Schedule Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <button onClick={() => applySchedulePreset(8, 5, 52)} className="text-[10px] font-bold bg-base-100 border border-base-300 hover:border-primary px-3 py-1.5 rounded-md transition-all text-foreground/70 shadow-sm">Standard (40h)</button>
            <button onClick={() => applySchedulePreset(8, 4, 52)} className="text-[10px] font-bold bg-base-100 border border-base-300 hover:border-primary px-3 py-1.5 rounded-md transition-all text-foreground/70 shadow-sm">4-Day Week</button>
            <button onClick={() => applySchedulePreset(8, 5, 50)} className="text-[10px] font-bold bg-base-100 border border-base-300 hover:border-primary px-3 py-1.5 rounded-md transition-all text-foreground/70 shadow-sm">2 Wks Unpaid PTO</button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] sm:text-xs font-bold text-foreground/70 uppercase tracking-wider">Hours per Day</label>
            <input 
              type="number" min="1" max="24"
              value={schedule.hoursPerDay || ""}
              onChange={(e) => handleScheduleChange("hoursPerDay", e.target.value)}
              className="w-full bg-base-100 border border-base-300 rounded-xl py-3 px-4 text-sm sm:text-base font-bold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-inner"
            />
          </div>
          
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] sm:text-xs font-bold text-foreground/70 uppercase tracking-wider">Days per Week</label>
            <input 
              type="number" min="1" max="7"
              value={schedule.daysPerWeek || ""}
              onChange={(e) => handleScheduleChange("daysPerWeek", e.target.value)}
              className="w-full bg-base-100 border border-base-300 rounded-xl py-3 px-4 text-sm sm:text-base font-bold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-inner"
            />
          </div>
          
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] sm:text-xs font-bold text-foreground/70 uppercase tracking-wider flex items-center justify-between">
              Weeks per Year
              <div className="group relative cursor-help">
                <Info size={14} className="text-foreground/40 hover:text-primary transition-colors" />
                <div className="absolute bottom-full right-0 mb-2 w-56 bg-base-200 text-foreground text-[10px] p-2.5 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all shadow-xl border border-base-300 z-20 leading-relaxed">
                  Subtract weeks for unpaid vacation, holidays, or sick leave. A full year is 52 weeks.
                </div>
              </div>
            </label>
            <input 
              type="number" min="1" max="52"
              value={schedule.weeksPerYear || ""}
              onChange={(e) => handleScheduleChange("weeksPerYear", e.target.value)}
              className="w-full bg-base-100 border border-base-300 rounded-xl py-3 px-4 text-sm sm:text-base font-bold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-inner"
            />
          </div>
        </div>
      </div>

      {/* --- MIDDLE SECTION: 6-Way Dashboard --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-10">
        
        {/* PREMIUM CARD: Hourly */}
        <div className="flex flex-col gap-2 group lg:col-span-1 sm:col-span-2">
          <label className="text-xs font-bold uppercase tracking-wider text-secondary pl-1 flex items-center justify-between">
            <span>Hourly Rate</span>
            <button onClick={() => copyToClipboard(computedValues.hourly.toFixed(2), "hourly")} className="text-foreground/40 hover:text-secondary transition-colors opacity-100 sm:opacity-0 group-hover:opacity-100">
              {copiedId === "hourly" ? <CheckCircle2 size={14}/> : <Copy size={14}/>}
            </button>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary/60 font-bold text-xl">{currency}</span>
            <input 
              type="text" inputMode="decimal"
              value={getDisplayValue("hourly")}
              onFocus={() => handleFocus("hourly", computedValues.hourly)}
              onBlur={handleBlur}
              onChange={(e) => handleMonetaryChange("hourly", e)}
              className="w-full bg-secondary/5 border-2 border-secondary/30 rounded-[1.5rem] py-5 pl-10 pr-4 text-3xl sm:text-4xl font-black text-foreground outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/20 focus:bg-base-100 transition-all shadow-sm"
              placeholder="0.00"
            />
          </div>
        </div>

        {/* Daily */}
        <div className="flex flex-col gap-2 group">
          <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/60 pl-1 flex items-center justify-between">
            <span>Daily</span>
            <button onClick={() => copyToClipboard(computedValues.daily.toFixed(2), "daily")} className="text-foreground/40 hover:text-primary transition-colors opacity-100 sm:opacity-0 group-hover:opacity-100">
              {copiedId === "daily" ? <CheckCircle2 size={14}/> : <Copy size={14}/>}
            </button>
          </label>
          <div className="relative focus-within:shadow-md transition-shadow rounded-[1.25rem]">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40 font-bold text-lg">{currency}</span>
            <input 
              type="text" inputMode="decimal"
              value={getDisplayValue("daily")}
              onFocus={() => handleFocus("daily", computedValues.daily)}
              onBlur={handleBlur}
              onChange={(e) => handleMonetaryChange("daily", e)}
              className="w-full bg-base-100 border-2 border-base-300 rounded-[1.25rem] py-4 pl-9 pr-4 text-xl sm:text-2xl font-black text-foreground outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all shadow-inner"
              placeholder="0.00"
            />
          </div>
        </div>

        {/* Weekly */}
        <div className="flex flex-col gap-2 group">
          <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/60 pl-1 flex items-center justify-between">
            <span>Weekly</span>
            <button onClick={() => copyToClipboard(computedValues.weekly.toFixed(2), "weekly")} className="text-foreground/40 hover:text-primary transition-colors opacity-100 sm:opacity-0 group-hover:opacity-100">
              {copiedId === "weekly" ? <CheckCircle2 size={14}/> : <Copy size={14}/>}
            </button>
          </label>
          <div className="relative focus-within:shadow-md transition-shadow rounded-[1.25rem]">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40 font-bold text-lg">{currency}</span>
            <input 
              type="text" inputMode="decimal"
              value={getDisplayValue("weekly")}
              onFocus={() => handleFocus("weekly", computedValues.weekly)}
              onBlur={handleBlur}
              onChange={(e) => handleMonetaryChange("weekly", e)}
              className="w-full bg-base-100 border-2 border-base-300 rounded-[1.25rem] py-4 pl-9 pr-4 text-xl sm:text-2xl font-black text-foreground outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all shadow-inner"
              placeholder="0.00"
            />
          </div>
        </div>

        {/* Bi-Weekly */}
        <div className="flex flex-col gap-2 group">
          <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/60 pl-1 flex items-center justify-between">
            <span>Bi-Weekly <span className="lowercase font-normal opacity-70">(Every 2 wks)</span></span>
            <button onClick={() => copyToClipboard(computedValues.biweekly.toFixed(2), "biweekly")} className="text-foreground/40 hover:text-primary transition-colors opacity-100 sm:opacity-0 group-hover:opacity-100">
              {copiedId === "biweekly" ? <CheckCircle2 size={14}/> : <Copy size={14}/>}
            </button>
          </label>
          <div className="relative focus-within:shadow-md transition-shadow rounded-[1.25rem]">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40 font-bold text-lg">{currency}</span>
            <input 
              type="text" inputMode="decimal"
              value={getDisplayValue("biweekly")}
              onFocus={() => handleFocus("biweekly", computedValues.biweekly)}
              onBlur={handleBlur}
              onChange={(e) => handleMonetaryChange("biweekly", e)}
              className="w-full bg-base-100 border-2 border-base-300 rounded-[1.25rem] py-4 pl-9 pr-4 text-xl sm:text-2xl font-black text-foreground outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all shadow-inner"
              placeholder="0.00"
            />
          </div>
        </div>

        {/* Monthly */}
        <div className="flex flex-col gap-2 group">
          <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/60 pl-1 flex items-center justify-between">
            <span>Monthly</span>
            <button onClick={() => copyToClipboard(computedValues.monthly.toFixed(2), "monthly")} className="text-foreground/40 hover:text-primary transition-colors opacity-100 sm:opacity-0 group-hover:opacity-100">
              {copiedId === "monthly" ? <CheckCircle2 size={14}/> : <Copy size={14}/>}
            </button>
          </label>
          <div className="relative focus-within:shadow-md transition-shadow rounded-[1.25rem]">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40 font-bold text-lg">{currency}</span>
            <input 
              type="text" inputMode="decimal"
              value={getDisplayValue("monthly")}
              onFocus={() => handleFocus("monthly", computedValues.monthly)}
              onBlur={handleBlur}
              onChange={(e) => handleMonetaryChange("monthly", e)}
              className="w-full bg-base-100 border-2 border-base-300 rounded-[1.25rem] py-4 pl-9 pr-4 text-xl sm:text-2xl font-black text-foreground outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all shadow-inner"
              placeholder="0.00"
            />
          </div>
        </div>

        {/* PREMIUM CARD: Yearly (Dark Mode) */}
        <div className="flex flex-col gap-2 group lg:col-span-1 sm:col-span-2">
          <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary pl-1 flex items-center justify-between">
            <span>Total Gross Salary</span>
            <button onClick={() => copyToClipboard(computedValues.yearly.toFixed(2), "yearly")} className="text-primary/50 hover:text-primary transition-colors opacity-100 sm:opacity-0 group-hover:opacity-100">
              {copiedId === "yearly" ? <CheckCircle2 size={14}/> : <Copy size={14}/>}
            </button>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 font-bold text-2xl">{currency}</span>
            <input 
              type="text" inputMode="decimal"
              value={getDisplayValue("yearly")}
              onFocus={() => handleFocus("yearly", computedValues.yearly)}
              onBlur={handleBlur}
              onChange={(e) => handleMonetaryChange("yearly", e)}
              className="w-full bg-[#0F172A] border-2 border-primary/50 rounded-[1.5rem] py-5 pl-10 pr-4 text-3xl sm:text-4xl font-black text-white outline-none focus:border-primary focus:ring-4 focus:ring-primary/30 transition-all shadow-2xl"
              placeholder="0.00"
            />
            <div className="absolute right-0 top-0 w-16 h-16 bg-primary/20 rounded-full blur-2xl -mr-4 -mt-4 pointer-events-none"></div>
          </div>
        </div>

      </div>

      {/* --- BOTTOM SECTION: Take-Home & Taxes --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Net Pay Estimator with Visual Breakdown */}
        <div className="bg-base-200/50 border border-base-300 p-5 sm:p-7 rounded-2xl sm:rounded-[2rem] flex flex-col gap-5 shadow-inner">
          <div className="flex items-center gap-3 border-b border-base-300 pb-4">
            <div className="bg-success/10 p-2.5 rounded-xl text-success shrink-0">
              <WalletCards size={22} />
            </div>
            <div className="flex flex-col">
              <h4 className="text-sm font-extrabold text-foreground uppercase tracking-wide">Net Pay Estimator</h4>
              <p className="text-[10px] text-foreground/50 font-medium">Visual paycheck breakdown</p>
            </div>
          </div>
          
          <div className="flex flex-col gap-2.5">
            <label className="text-[10px] sm:text-xs font-bold text-foreground/70 uppercase flex items-center justify-between">
              Effective Tax Rate
              <span className="text-foreground font-black bg-base-100 border border-base-300 px-2 py-0.5 rounded-md">{taxRate}%</span>
            </label>
            <input 
              type="range" min="0" max="50" step="1"
              value={taxRate}
              onChange={(e) => setTaxRate(Number(e.target.value))}
              className="w-full h-2.5 bg-base-300 rounded-lg appearance-none cursor-pointer accent-error"
            />
          </div>

          {/* Visual Paycheck Bar */}
          <div className="flex flex-col gap-2 mt-2">
            <div className="flex justify-between text-[10px] font-bold mb-0.5">
              <span className="text-success flex items-center gap-1.5">Take-Home: {formatCurrency(netYearly, currency)}</span>
              <span className="text-error flex items-center gap-1.5">Taxes: {formatCurrency(totalTaxes, currency)}</span>
            </div>
            <div className="w-full h-3 sm:h-4 bg-base-300 rounded-full overflow-hidden flex">
              <div 
                style={{ width: `${netPct}%` }} 
                className="h-full bg-success transition-all duration-300 ease-out"
                title={`Net Pay: ${formatCurrency(netYearly, currency)}`}
              ></div>
              <div 
                style={{ width: `${taxPct}%` }} 
                className="h-full bg-error transition-all duration-300 ease-out opacity-80"
                title={`Taxes: ${formatCurrency(totalTaxes, currency)}`}
              ></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-1">
            <div className="bg-success/5 border border-success/20 p-3.5 rounded-xl flex flex-col">
              <span className="text-[10px] font-bold text-success/70 uppercase tracking-widest mb-1">Net Monthly</span>
              <span className="text-xl sm:text-2xl font-black text-success break-all">{formatCurrency(netMonthly, currency)}</span>
            </div>
            <div className="bg-success/5 border border-success/20 p-3.5 rounded-xl flex flex-col">
              <span className="text-[10px] font-bold text-success/70 uppercase tracking-widest mb-1">Net Yearly</span>
              <span className="text-xl sm:text-2xl font-black text-success break-all">{formatCurrency(netYearly, currency)}</span>
            </div>
          </div>
        </div>

        {/* Freelance & Benefits Reality Check */}
        <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 p-5 sm:p-7 rounded-2xl sm:rounded-[2rem] flex flex-col gap-5 shadow-inner relative overflow-hidden">
          <div className="flex items-center gap-3 border-b border-primary/10 pb-4 z-10">
            <div className="bg-primary/20 p-2.5 rounded-xl text-primary shrink-0">
              <Briefcase size={22} />
            </div>
            <div className="flex flex-col">
              <h4 className="text-sm font-extrabold text-primary uppercase tracking-wide">Freelance & Benefits Check</h4>
              <p className="text-[10px] text-foreground/50 font-medium">Compare W-2 vs 1099</p>
            </div>
          </div>
          
          <div className="flex flex-col gap-3 z-10">
            <p className="text-[10px] sm:text-xs text-foreground/80 leading-relaxed pr-0 sm:pr-8">
              A <strong>{formatCurrency(computedValues.hourly, currency)}/hr</strong> freelance rate yields roughly the same pre-tax income as a <strong>{formatCurrency(freelanceTakeHome, currency)}/yr</strong> W-2 salary because you must pay the full ~15.3% Self-Employment (SE) tax yourself.
            </p>
            
            <div className="bg-base-100/60 border border-primary/10 p-3.5 rounded-xl flex items-center justify-between">
              <span className="text-[10px] font-bold text-foreground/60 uppercase tracking-widest">W-2 Equivalent</span>
              <span className="text-xl sm:text-2xl font-black text-foreground">{formatCurrency(freelanceTakeHome, currency)}</span>
            </div>
          </div>

          {/* Hidden PTO Value (The Missing World-Class Feature) */}
          <div className="mt-auto border-t border-primary/10 pt-4 z-10">
            <div className="flex items-center gap-2 mb-2">
              <Umbrella size={14} className="text-primary"/>
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Value of Paid Time Off (PTO)</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col">
                <span className="text-[10px] text-foreground/60 font-medium">1 Paid Day Off</span>
                <span className="text-sm font-black text-foreground">{formatCurrency(computedValues.daily, currency)}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-foreground/60 font-medium">1 Paid Week Off</span>
                <span className="text-sm font-black text-foreground">{formatCurrency(computedValues.weekly, currency)}</span>
              </div>
            </div>
          </div>
          
          {/* Decorative Background Icon */}
          <Briefcase size={140} className="absolute -right-10 -bottom-10 text-primary/5 pointer-events-none -rotate-12" />
        </div>

      </div>

    </div>
  );
}