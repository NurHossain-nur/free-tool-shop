"use client";

import React, { useState, useMemo } from "react";
import { 
  TrendingUp, 
  DollarSign, 
  CalendarDays, 
  Briefcase, 
  AlertCircle, 
  BarChart3, 
  ArrowRight,
  Info,
  Sparkles,
  Copy,
  CheckCircle2,
  Trash2,
  Mail,
  Calculator
} from "lucide-react";

// --- Historical US CPI Data (1990 - 2026) ---
const CPI_DATA = {
  1990: 130.700, 1991: 136.200, 1992: 140.300, 1993: 144.500, 1994: 148.200,
  1995: 152.400, 1996: 156.900, 1997: 160.500, 1998: 163.000, 1999: 166.600,
  2000: 172.200, 2001: 177.100, 2002: 179.900, 2003: 184.000, 2004: 188.900,
  2005: 195.300, 2006: 201.600, 2007: 207.342, 2008: 215.303, 2009: 214.537,
  2010: 218.056, 2011: 224.939, 2012: 229.594, 2013: 232.957, 2014: 236.736,
  2015: 237.017, 2016: 240.007, 2017: 245.120, 2018: 251.107, 2019: 255.657,
  2020: 258.811, 2021: 270.970, 2022: 292.655, 2023: 304.702, 2024: 314.175,
  2025: 321.400, 2026: 328.790,
};

const YEARS = Object.keys(CPI_DATA).sort((a, b) => b - a); // Descending

// --- Formatting Helpers ---
const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount || 0);
};

const formatPercent = (rate) => {
  return new Intl.NumberFormat("en-US", {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(rate / 100);
};

export default function InflationCalculatorClient() {
  // --- State ---
  const [salaryStr, setSalaryStr] = useState("75000");
  const [startYear, setStartYear] = useState("2020");
  const [targetYear, setTargetYear] = useState("2026");
  const [copiedId, setCopiedId] = useState(null);

  // --- Instant Math Logic ---
  const results = useMemo(() => {
    const salary = Math.max(0, parseFloat(salaryStr) || 0);
    const startCpi = CPI_DATA[startYear];
    const targetCpi = CPI_DATA[targetYear];

    const adjustedSalary = salary * (targetCpi / startCpi);
    const rawInflation = ((targetCpi - startCpi) / startCpi) * 100;
    const powerLoss = adjustedSalary - salary;
    const monthlyShortfall = powerLoss / 12;

    // Determine bar widths for visual comparison
    const maxSalary = Math.max(salary, adjustedSalary);
    const originalBarWidth = maxSalary > 0 ? (salary / maxSalary) * 100 : 0;
    const adjustedBarWidth = maxSalary > 0 ? (adjustedSalary / maxSalary) * 100 : 0;

    const isForward = parseInt(targetYear) >= parseInt(startYear);

    return {
      originalSalary: salary,
      adjustedSalary,
      inflationRate: rawInflation,
      powerLoss: Math.abs(powerLoss),
      monthlyShortfall: Math.abs(monthlyShortfall),
      originalBarWidth,
      adjustedBarWidth,
      isForward,
      startCpi,
      targetCpi,
      rawAmount: salary
    };
  }, [salaryStr, startYear, targetYear]);

  // --- Quick Actions ---
  const clearAll = () => setSalaryStr("");
  
  const addQuickAmount = (amt) => {
    const current = parseFloat(salaryStr) || 0;
    setSalaryStr((current + amt).toString());
  };

  const copyToClipboard = async (text, id) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2500);
    } catch (err) {
      console.error("Failed to copy");
    }
  };

  const generateEmailScript = () => {
    const script = `Hi [Manager Name],\n\nIn preparation for our upcoming review, I wanted to share some quick data regarding my compensation. According to US Consumer Price Index (CPI) data, the ${formatCurrency(results.originalSalary)} salary I started at in ${startYear} now requires exactly ${formatCurrency(results.adjustedSalary)} in ${targetYear} to maintain the exact same purchasing power.\n\nI'd love to discuss how we can align my current compensation with this market data, alongside the new responsibilities and value I've brought to the team this year.\n\nBest,\n[Your Name]`;
    copyToClipboard(script, "script");
  };

  // --- Live Formula String Generator ---
  const renderFormula = () => {
    if (results.rawAmount === 0) return "Enter a salary to see the live math.";
    return `Adjusted = ${formatCurrency(results.originalSalary)} × (${results.targetCpi.toFixed(2)} ÷ ${results.startCpi.toFixed(2)})`;
  };

  return (
    <div className="max-w-6xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-10 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 border-b border-base-200 pb-5 sm:pb-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm shrink-0">
            <TrendingUp size={24} className="sm:w-8 sm:h-8" />
          </div>
          <div>
            <h2 className="text-lg sm:text-2xl md:text-3xl font-extrabold text-foreground tracking-tight leading-tight">
              Inflation Salary Calculator
            </h2>
            <p className="text-[10px] sm:text-xs md:text-sm text-foreground/60 font-medium mt-1">
              Find out how much your paycheck is really worth today.
            </p>
          </div>
        </div>
        <button onClick={clearAll} className="btn btn-sm bg-error/10 hover:bg-error text-error hover:text-white border-none rounded-lg w-full sm:w-auto mt-2 sm:mt-0">
          <Trash2 size={14} className="mr-1.5"/> Clear All
        </button>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* --- LEFT PANE: INPUTS --- */}
        <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8">
          
          <div className="bg-base-200/40 p-4 sm:p-7 rounded-[1.5rem] border border-base-300 shadow-sm flex flex-col gap-5 sm:gap-6">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-2">
              <Briefcase size={16} className="text-primary"/> Starting Compensation
            </h3>

            {/* Salary Input */}
            <div className="flex flex-col gap-2 sm:gap-3 relative group">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-0">
                <label className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-foreground/70">Original Salary</label>
                {/* Quick Add Chips */}
                <div className="flex items-center gap-1.5 z-10">
                  {[1000, 5000, 10000].map(amt => (
                    <button key={amt} onClick={() => addQuickAmount(amt)} className="text-[9px] sm:text-[10px] font-bold bg-base-200 hover:bg-primary hover:text-white px-2 py-1 rounded-md transition-colors text-foreground/70">
                      +${amt / 1000}k
                    </button>
                  ))}
                </div>
              </div>
              <div className="relative mt-1">
                <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
                  <DollarSign size={24} className="text-foreground/40 sm:w-[28px] sm:h-[28px]" />
                </div>
                <input 
                  type="number" min="0" step="1000"
                  value={salaryStr}
                  onChange={(e) => setSalaryStr(e.target.value)}
                  className="w-full h-16 sm:h-20 pl-12 sm:pl-16 pr-6 bg-base-100 border-2 border-base-300 rounded-[1rem] sm:rounded-[1.25rem] focus:border-primary focus:ring-4 focus:ring-primary/10 text-3xl sm:text-4xl font-black text-foreground transition-all outline-none shadow-inner"
                  placeholder="0"
                />
              </div>
            </div>

            {/* Year Dropdowns */}
            <div className="flex flex-col gap-4 pt-4 sm:pt-2 border-t border-base-300">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/70 flex items-center gap-1.5">
                  <CalendarDays size={14} className="text-foreground/50"/> Original Year
                </label>
                <div className="relative">
                  <select 
                    value={startYear}
                    onChange={(e) => setStartYear(e.target.value)}
                    className="w-full h-12 sm:h-14 pl-4 pr-10 bg-base-100 border border-base-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm sm:text-base font-bold text-foreground transition-all outline-none shadow-inner appearance-none cursor-pointer"
                  >
                    {YEARS.map(year => (
                      <option key={`start-${year}`} value={year}>{year}</option>
                    ))}
                  </select>
                  <ArrowRight size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/40 rotate-90 pointer-events-none" />
                </div>
              </div>

              <div className="flex justify-center -my-3 z-10">
                <div className="bg-base-200 p-2 rounded-full border border-base-300 shadow-sm text-foreground/40 bg-opacity-80 backdrop-blur-sm">
                  <ArrowRight size={16} className="rotate-90 sm:rotate-0" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/70 flex items-center gap-1.5">
                  <CalendarDays size={14} className="text-primary"/> Target Year
                </label>
                <div className="relative">
                  <select 
                    value={targetYear}
                    onChange={(e) => setTargetYear(e.target.value)}
                    className="w-full h-12 sm:h-14 pl-4 pr-10 bg-base-100 border-2 border-primary/30 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm sm:text-base font-bold text-foreground transition-all outline-none shadow-inner appearance-none cursor-pointer"
                  >
                    {YEARS.map(year => (
                      <option key={`target-${year}`} value={year}>{year}</option>
                    ))}
                  </select>
                  <ArrowRight size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-primary/60 rotate-90 pointer-events-none" />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* --- RIGHT PANE: LIVE RESULTS --- */}
        <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
          
          {/* Main Result Card */}
          <div className="bg-[#0F172A] rounded-[1.5rem] sm:rounded-[2rem] border border-gray-800 overflow-hidden shadow-2xl relative flex flex-col items-center justify-center text-center p-6 sm:p-10">
            <div className="absolute top-0 w-full h-1.5 bg-primary"></div>
            
            <span className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <TrendingUp size={16} className="text-primary"/> 
              Equivalent Salary in {targetYear}
            </span>
            
            <div className="flex items-center gap-3 group relative">
              <span className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tighter break-all">
                {formatCurrency(results.adjustedSalary)}
              </span>
              <button 
                onClick={() => copyToClipboard(results.adjustedSalary.toString(), "adjusted")}
                className="text-gray-500 hover:text-emerald-400 transition-colors bg-gray-800/50 p-2 rounded-lg opacity-100 sm:opacity-0 group-hover:opacity-100 absolute -right-12"
                title="Copy Adjusted Amount"
              >
                {copiedId === "adjusted" ? <CheckCircle2 size={20} /> : <Copy size={20}/>}
              </button>
            </div>
            
            <p className="text-[10px] sm:text-xs text-gray-400 mt-4 max-w-md mx-auto leading-relaxed">
              Due to inflation, <strong className="text-gray-200">{formatCurrency(results.originalSalary)}</strong> in {startYear} has the exact same purchasing power as <strong className="text-white">{formatCurrency(results.adjustedSalary)}</strong> in {targetYear}.
            </p>

            {/* Live Algebraic Formula Box */}
            <div className="bg-blue-500/10 border border-blue-500/20 p-2.5 sm:p-3 rounded-xl flex items-center justify-center gap-2 text-blue-400 mt-6 w-full max-w-sm">
              <Calculator size={14} className="shrink-0" />
              <div className="text-xs font-medium">
                <span className="font-mono bg-black/30 px-2 py-1 rounded text-blue-300 text-[9px] sm:text-[10px] break-all inline-block">
                  {renderFormula()}
                </span>
              </div>
            </div>
          </div>

          {/* Secondary Metrics (Including new Monthly Shortfall) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            <div className="bg-base-200/30 p-4 sm:p-5 rounded-2xl border border-base-300 flex flex-col gap-1.5 col-span-2 sm:col-span-1">
              <span className="text-[10px] sm:text-xs font-bold text-foreground/50 uppercase tracking-wider">Inflation Rate</span>
              <span className={`text-xl sm:text-2xl font-black ${results.inflationRate >= 0 ? 'text-error' : 'text-success'}`}>
                {results.inflationRate > 0 && '+'}{formatPercent(results.inflationRate)}
              </span>
            </div>
            
            {/* The New Monthly Deficit Feature */}
            <div className="bg-base-200/30 p-4 sm:p-5 rounded-2xl border border-base-300 flex flex-col gap-1.5">
              <span className="text-[10px] sm:text-xs font-bold text-foreground/50 uppercase tracking-wider flex items-center gap-1.5">
                Monthly Shortfall
                <Info size={12} className="opacity-50" title="How much less your paycheck buys per month."/>
              </span>
              <span className={`text-xl sm:text-2xl font-black ${results.isForward ? 'text-error' : 'text-foreground'}`}>
                {results.isForward ? '-' : '+'}{formatCurrency(results.monthlyShortfall)}<span className="text-xs font-bold text-foreground/40 lowercase">/mo</span>
              </span>
            </div>

            <div className="bg-base-200/30 p-4 sm:p-5 rounded-2xl border border-base-300 flex flex-col gap-1.5">
              <span className="text-[10px] sm:text-xs font-bold text-foreground/50 uppercase tracking-wider flex items-center gap-1.5">
                Annual Loss
              </span>
              <span className="text-xl sm:text-2xl font-black text-foreground">
                {formatCurrency(results.powerLoss)}
              </span>
            </div>
          </div>

          {/* Visual Bar Comparison */}
          <div className="bg-base-200/40 p-5 sm:p-6 rounded-2xl border border-base-300 flex flex-col gap-5 mt-1">
            <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/60 flex items-center gap-2">
              <BarChart3 size={14}/> Visual Value Comparison
            </h4>
            
            <div className="flex flex-col gap-4">
              {/* Original Bar */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-[10px] sm:text-xs font-bold">
                  <span className="text-foreground/70">{startYear} Salary</span>
                  <span className="text-foreground">{formatCurrency(results.originalSalary)}</span>
                </div>
                <div className="w-full h-3 sm:h-4 bg-base-300 rounded-full overflow-hidden">
                  <div 
                    style={{ width: `${results.originalBarWidth}%` }} 
                    className="h-full bg-secondary transition-all duration-700 ease-out rounded-full"
                  ></div>
                </div>
              </div>

              {/* Adjusted Bar */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-[10px] sm:text-xs font-bold">
                  <span className="text-primary">{targetYear} Needed</span>
                  <span className="text-primary">{formatCurrency(results.adjustedSalary)}</span>
                </div>
                <div className="w-full h-3 sm:h-4 bg-base-300 rounded-full overflow-hidden">
                  <div 
                    style={{ width: `${results.adjustedBarWidth}%` }} 
                    className="h-full bg-primary transition-all duration-700 ease-out rounded-full"
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* The "Raise Negotiator" Callout Box (Pro Feature) */}
          <div className="bg-primary/10 border border-primary/20 p-5 sm:p-6 rounded-2xl flex flex-col gap-4 relative overflow-hidden">
            <div className="flex items-start gap-3 sm:gap-4">
              <AlertCircle size={24} className="text-primary shrink-0 mt-0.5" />
              <div className="flex flex-col gap-2">
                <h4 className="text-sm sm:text-base font-bold text-primary">The Raise Negotiator</h4>
                <p className="text-[10px] sm:text-xs text-foreground/80 leading-relaxed pr-0 sm:pr-24">
                  {results.isForward ? (
                    <>
                      If you earned <strong>{formatCurrency(results.originalSalary)}</strong> in {startYear}, you need to earn <strong>{formatCurrency(results.adjustedSalary)}</strong> in {targetYear} just to maintain the exact same standard of living. That requires a <strong>{formatPercent(results.inflationRate)} raise</strong>.
                    </>
                  ) : (
                    <>
                      To have the exact same purchasing power as <strong>{formatCurrency(results.originalSalary)}</strong> does in {startYear}, you only needed to earn <strong>{formatCurrency(results.adjustedSalary)}</strong> back in {targetYear}.
                    </>
                  )}
                </p>
                
                {/* Advanced Tax Bracket Warning */}
                {results.isForward && results.inflationRate > 0 && (
                  <div className="mt-2 bg-base-100/50 p-3 rounded-xl border border-primary/10">
                    <p className="text-[9px] sm:text-[10px] text-foreground/70 font-medium">
                      <strong className="text-error uppercase tracking-wider">⚠️ Beware of Bracket Creep:</strong> A {formatPercent(results.inflationRate)} raise only matches gross inflation. As your nominal salary increases, a larger percentage of your income may be pushed into a higher tax bracket, meaning your <em>take-home</em> pay might still fall short. You may need to negotiate even higher to truly break even.
                    </p>
                  </div>
                )}
              </div>
            </div>
            
            {/* Action Button: Copy Script */}
            {results.isForward && results.inflationRate > 0 && (
              <div className="pt-3 border-t border-primary/10 flex justify-end">
                <button 
                  onClick={generateEmailScript}
                  className={`btn btn-sm sm:btn-md border-none w-full sm:w-auto font-bold flex items-center gap-2 transition-all ${copiedId === "script" ? "bg-success text-white hover:bg-success" : "bg-primary text-white hover:bg-primary/90"}`}
                >
                  {copiedId === "script" ? <CheckCircle2 size={16}/> : <Mail size={16} />}
                  {copiedId === "script" ? "Script Copied!" : "Copy Email Script"}
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}