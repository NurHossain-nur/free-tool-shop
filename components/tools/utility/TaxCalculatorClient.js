"use client";

import React, { useState, useMemo } from "react";
import { 
  Calculator, 
  DollarSign, 
  Briefcase, 
  Receipt, 
  PieChart, 
  CalendarDays, 
  Info,
  ArrowRight,
  Landmark,
  ShieldCheck,
  Settings2,
  PiggyBank
} from "lucide-react";

// --- IRS 2024/2025 Tax Constants ---
const WAGE_BASE_LIMIT = 168600;

const STANDARD_DEDUCTIONS = {
  single: 14600,
  married: 29200,
  hoh: 21900,
};

// Marginal Tax Brackets (2024 approximate limits for 2024/2025 filing)
const TAX_BRACKETS = {
  single: [
    { rate: 0.10, limit: 11600 },
    { rate: 0.12, limit: 47150 },
    { rate: 0.22, limit: 100525 },
    { rate: 0.24, limit: 191950 },
    { rate: 0.32, limit: 243725 },
    { rate: 0.35, limit: 609350 },
    { rate: 0.37, limit: Infinity },
  ],
  married: [
    { rate: 0.10, limit: 23200 },
    { rate: 0.12, limit: 94300 },
    { rate: 0.22, limit: 201050 },
    { rate: 0.24, limit: 383900 },
    { rate: 0.32, limit: 487450 },
    { rate: 0.35, limit: 731200 },
    { rate: 0.37, limit: Infinity },
  ],
  hoh: [
    { rate: 0.10, limit: 16550 },
    { rate: 0.12, limit: 63100 },
    { rate: 0.22, limit: 100500 },
    { rate: 0.24, limit: 191950 },
    { rate: 0.32, limit: 243700 },
    { rate: 0.35, limit: 609350 },
    { rate: 0.37, limit: Infinity },
  ],
};

// --- Helper Functions ---
const formatCurrency = (num) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num || 0);
};

const calculateFedTax = (taxableIncome, status) => {
  if (taxableIncome <= 0) return 0;
  const brackets = TAX_BRACKETS[status];
  let tax = 0;
  let previousLimit = 0;

  for (const bracket of brackets) {
    if (taxableIncome > previousLimit) {
      const taxableAmountInBracket = Math.min(taxableIncome, bracket.limit) - previousLimit;
      tax += taxableAmountInBracket * bracket.rate;
      previousLimit = bracket.limit;
    } else {
      break;
    }
  }
  return tax;
};

export default function TaxCalculatorClient() {
  // --- State ---
  const [grossIncomeStr, setGrossIncomeStr] = useState("75000");
  const [expensesStr, setExpensesStr] = useState("5000");
  const [filingStatus, setFilingStatus] = useState("single"); 
  const [stateTaxRateStr, setStateTaxRateStr] = useState("4.5");
  
  // Advanced State
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [retirementStr, setRetirementStr] = useState("");

  // Parse inputs safely
  const grossIncome = Math.max(0, parseFloat(grossIncomeStr) || 0);
  const expenses = Math.max(0, parseFloat(expensesStr) || 0);
  const stateTaxRate = Math.max(0, parseFloat(stateTaxRateStr) || 0);
  const retirement = Math.max(0, parseFloat(retirementStr) || 0);

  // --- Instant Math (Memoized for performance) ---
  const results = useMemo(() => {
    // 1. Net Profit
    const netProfit = Math.max(0, grossIncome - expenses);

    // 2. Self-Employment Tax
    const taxableNetProfit = netProfit * 0.9235;
    const ssTax = Math.min(taxableNetProfit, WAGE_BASE_LIMIT) * 0.124;
    const medicareTax = taxableNetProfit * 0.029;
    const seTax = ssTax + medicareTax;

    // 3. Adjusted Gross Income (AGI)
    const halfSeTax = seTax * 0.5;
    const agi = Math.max(0, netProfit - halfSeTax - retirement);

    // 4. QBI Deduction (Qualified Business Income) - Massive feature for 1099s
    // Generally 20% of (Net Profit - Half SE Tax - Pre-tax Retirement)
    const qbiEligibleIncome = Math.max(0, netProfit - halfSeTax - retirement);
    const qbiDeduction = qbiEligibleIncome * 0.20;

    // 5. Taxable Income
    const standardDeduction = STANDARD_DEDUCTIONS[filingStatus];
    const totalDeductions = standardDeduction + qbiDeduction;
    const taxableIncome = Math.max(0, agi - totalDeductions);

    // 6. Federal & State Income Tax
    const fedTax = calculateFedTax(taxableIncome, filingStatus);
    const stateTax = netProfit * (stateTaxRate / 100);

    // 7. Totals
    const totalTaxOwed = seTax + fedTax + stateTax;
    const takeHomePay = Math.max(0, netProfit - totalTaxOwed);
    const quarterlyPayment = totalTaxOwed / 4;
    
    // Effective Tax Rate
    const effectiveRate = grossIncome > 0 ? (totalTaxOwed / grossIncome) * 100 : 0;

    // 8. Visual Breakdown Percentages
    const safeGross = Math.max(1, grossIncome); 
    const expensesPct = Math.min(100, (expenses / safeGross) * 100);
    const seTaxPct = Math.min(100, (seTax / safeGross) * 100);
    const incomeTaxPct = Math.min(100, ((fedTax + stateTax) / safeGross) * 100);
    const takeHomePct = Math.max(0, 100 - expensesPct - seTaxPct - incomeTaxPct);

    return {
      netProfit,
      seTax,
      fedTax,
      stateTax,
      totalTaxOwed,
      takeHomePay,
      quarterlyPayment,
      qbiDeduction,
      effectiveRate,
      percentages: {
        expenses: expensesPct,
        seTax: seTaxPct,
        incomeTax: incomeTaxPct,
        takeHome: takeHomePct,
      }
    };
  }, [grossIncome, expenses, filingStatus, stateTaxRate, retirement]);

  return (
    <div className="max-w-7xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-10 rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 border-b border-base-200 pb-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm shrink-0">
            <Calculator size={28} className="sm:w-8 sm:h-8" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-foreground tracking-tight leading-tight">1099 Tax Calculator Pro</h2>
            <p className="text-xs sm:text-sm text-foreground/60 font-medium mt-1">Includes QBI Deduction & SE Tax Estimates</p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-success/10 border border-success/20 rounded-xl text-success shadow-sm w-full md:w-auto justify-center">
          <ShieldCheck size={18} />
          <span className="text-xs font-bold uppercase tracking-wider">2024/2025 IRS Rules</span>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
        
        {/* --- LEFT PANE: INPUTS --- */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Income & Expenses */}
          <div className="bg-base-200/50 p-5 sm:p-6 rounded-3xl border border-base-300 shadow-sm flex flex-col gap-5">
            <h3 className="text-lg font-extrabold text-foreground flex items-center gap-2 mb-1">
              <Briefcase size={20} className="text-primary"/> Income & Expenses
            </h3>

            {/* Gross Income Input */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-foreground/70">Gross 1099 Income</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <DollarSign size={18} className="text-foreground/40" />
                </div>
                <input 
                  type="number" min="0" step="1000"
                  value={grossIncomeStr}
                  onChange={(e) => setGrossIncomeStr(e.target.value)}
                  className="w-full h-14 pl-10 pr-4 bg-base-100 border border-base-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 text-lg sm:text-xl font-black text-foreground transition-all outline-none shadow-inner"
                  placeholder="0"
                />
              </div>
            </div>

            {/* Business Expenses Input */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-foreground/70 flex items-center justify-between">
                <span>Business Deductions</span>
                <span className="text-[10px] text-foreground/50 lowercase font-normal">(Write-offs)</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <DollarSign size={18} className="text-error/60" />
                </div>
                <input 
                  type="number" min="0" step="100"
                  value={expensesStr}
                  onChange={(e) => setExpensesStr(e.target.value)}
                  className="w-full h-14 pl-10 pr-4 bg-base-100 border border-base-300 rounded-xl focus:border-error focus:ring-2 focus:ring-error/20 text-lg sm:text-xl font-black text-foreground transition-all outline-none shadow-inner"
                  placeholder="0"
                />
              </div>
            </div>
          </div>

          {/* Tax Details */}
          <div className="bg-base-200/50 p-5 sm:p-6 rounded-3xl border border-base-300 shadow-sm flex flex-col gap-5">
            <h3 className="text-lg font-extrabold text-foreground flex items-center gap-2 mb-1">
              <Landmark size={20} className="text-secondary"/> Tax Details
            </h3>

            {/* Filing Status Dropdown */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-foreground/70">Filing Status</label>
              <div className="relative">
                <select 
                  value={filingStatus}
                  onChange={(e) => setFilingStatus(e.target.value)}
                  className="w-full h-14 pl-4 pr-10 bg-base-100 border border-base-300 rounded-xl focus:border-secondary focus:ring-2 focus:ring-secondary/20 text-sm sm:text-base font-bold text-foreground transition-all outline-none shadow-inner appearance-none cursor-pointer"
                >
                  <option value="single">Single</option>
                  <option value="married">Married Filing Jointly</option>
                  <option value="hoh">Head of Household</option>
                </select>
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                  <ArrowRight size={16} className="text-foreground/40 rotate-90" />
                </div>
              </div>
            </div>

            {/* State Tax Slider */}
            <div className="flex flex-col gap-3 mt-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-foreground/70">Est. State Tax Rate</label>
                <div className="relative w-24 sm:w-28">
                  <input 
                    type="number" min="0" max="15" step="0.1"
                    value={stateTaxRateStr}
                    onChange={(e) => setStateTaxRateStr(e.target.value)}
                    className="w-full h-10 pr-6 text-right bg-base-100 border border-base-300 rounded-lg focus:border-secondary focus:ring-2 focus:ring-secondary/20 text-sm font-bold text-foreground outline-none shadow-inner"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/50 font-bold text-sm">%</span>
                </div>
              </div>
              <input 
                type="range" min="0" max="15" step="0.1" 
                value={stateTaxRateStr || 0} onChange={(e) => setStateTaxRateStr(e.target.value)}
                className="range range-xs range-secondary w-full" 
              />
            </div>
            
            {/* Advanced Toggle */}
            <div className="pt-3 border-t border-base-300">
              <button 
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="text-xs font-bold uppercase tracking-wider text-secondary flex items-center gap-1.5 hover:opacity-80 transition-opacity"
              >
                <Settings2 size={14}/> {showAdvanced ? "Hide Advanced Options" : "Show Advanced Options"}
              </button>
              
              {showAdvanced && (
                <div className="mt-4 animate-in fade-in slide-in-from-top-2">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-foreground/70 flex items-center justify-between">
                      <span className="flex items-center gap-1.5"><PiggyBank size={14}/> Solo 401(k) / SEP IRA</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <DollarSign size={16} className="text-success/60" />
                      </div>
                      <input 
                        type="number" min="0" step="1000"
                        value={retirementStr}
                        onChange={(e) => setRetirementStr(e.target.value)}
                        className="w-full h-12 pl-10 pr-4 bg-base-100 border border-base-300 rounded-xl focus:border-success focus:ring-2 focus:ring-success/20 text-base font-bold text-foreground transition-all outline-none shadow-inner"
                        placeholder="0"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* --- RIGHT PANE: LIVE RESULTS (Sticky) --- */}
        <div className="lg:col-span-7 relative">
          <div className="sticky top-8 flex flex-col gap-6">
            
            {/* Visual Breakdown Bar */}
            <div className="bg-base-200/30 p-5 sm:p-6 rounded-3xl border border-base-300 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-foreground/80 flex items-center gap-2">
                  <PieChart size={16} className="text-primary" /> Income Breakdown
                </h3>
                <span className="text-[10px] sm:text-xs font-bold bg-primary/10 text-primary px-2 py-1 rounded-md">
                  Effective Rate: {results.effectiveRate.toFixed(1)}%
                </span>
              </div>
              
              {/* The Flexbox Bar */}
              <div className="w-full h-8 sm:h-10 rounded-full overflow-hidden flex shadow-inner border border-base-300 bg-base-100">
                <div style={{ width: `${results.percentages.expenses}%` }} className="bg-error/80 hover:brightness-110 transition-all" title="Expenses"></div>
                <div style={{ width: `${results.percentages.seTax}%` }} className="bg-warning hover:brightness-110 transition-all" title="SE Tax"></div>
                <div style={{ width: `${results.percentages.incomeTax}%` }} className="bg-secondary hover:brightness-110 transition-all" title="Income Tax"></div>
                <div style={{ width: `${results.percentages.takeHome}%` }} className="bg-success hover:brightness-110 transition-all" title="Take Home Pay"></div>
              </div>

              {/* Legend */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 sm:gap-4 text-[10px] sm:text-xs font-bold mt-2">
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-error/80"></div>Expenses</div>
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-warning"></div>SE Tax</div>
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-secondary"></div>Fed/State Tax</div>
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-success"></div>Take-Home</div>
              </div>
            </div>

            {/* Results Dashboard */}
            <div className="bg-[#0F172A] rounded-[2rem] border border-gray-800 overflow-hidden shadow-2xl relative">
              
              {/* Detailed Breakdown List */}
              <div className="p-5 sm:p-8 flex flex-col gap-4 border-b border-gray-800">
                
                <div className="flex items-center justify-between pb-3 border-b border-gray-800/50">
                  <span className="text-sm font-medium text-gray-400">Net Profit (Gross - Expenses)</span>
                  <span className="text-base font-bold text-white">{formatCurrency(results.netProfit)}</span>
                </div>

                <div className="flex items-center justify-between group">
                  <span className="text-sm font-bold text-yellow-400 flex items-center gap-1.5">
                    Self-Employment Tax <Info size={12} className="opacity-50 cursor-help" title="15.3% covering Social Security & Medicare"/>
                  </span>
                  <span className="text-base font-mono font-bold text-yellow-400">-{formatCurrency(results.seTax)}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-400 flex items-center gap-1.5">
                    Federal Income Tax 
                    {results.qbiDeduction > 0 && (
                      <span className="bg-emerald-500/20 text-emerald-400 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider hidden sm:block">
                        QBI Applied
                      </span>
                    )}
                  </span>
                  <span className="text-base font-mono text-gray-300">-{formatCurrency(results.fedTax)}</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-gray-800/50">
                  <span className="text-sm font-medium text-gray-400">Estimated State Tax</span>
                  <span className="text-base font-mono text-gray-300">-{formatCurrency(results.stateTax)}</span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm font-bold text-red-400 uppercase tracking-wider">Total Tax Owed</span>
                  <span className="text-lg font-black text-red-400">-{formatCurrency(results.totalTaxOwed)}</span>
                </div>
              </div>

              {/* Massive Take Home Banner */}
              <div className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-gray-800">
                <div className="text-center sm:text-left">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-1">Net Take-Home Pay</span>
                  <span className="text-4xl sm:text-5xl font-black text-white tracking-tight break-all">{formatCurrency(results.takeHomePay)}</span>
                </div>
                <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 shrink-0 hidden sm:flex">
                  <Receipt size={24} className="text-emerald-400" />
                </div>
              </div>

              {/* Quarterly Estimated Payments Callout */}
              <div className="p-5 sm:p-6 bg-blue-900/10">
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400 mt-1 shrink-0 hidden sm:block">
                    <CalendarDays size={20} />
                  </div>
                  <div className="flex-1 w-full">
                    <h4 className="text-sm font-bold text-blue-100 mb-1 flex items-center gap-2">
                      <CalendarDays size={16} className="sm:hidden text-blue-400"/> Quarterly Payments
                    </h4>
                    <p className="text-xs text-blue-200/60 mb-4 leading-relaxed">
                      Based on this estimate, you should save and send this amount to the IRS each quarter to avoid underpayment penalties:
                    </p>
                    
                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                      {['Q1 (Apr 15)', 'Q2 (Jun 15)', 'Q3 (Sep 15)', 'Q4 (Jan 15)'].map((quarter, idx) => (
                        <div key={idx} className="bg-[#0F172A] border border-blue-500/20 rounded-xl p-3 flex flex-col items-center sm:items-start">
                          <span className="text-[9px] sm:text-[10px] font-bold text-blue-400/70 uppercase tracking-wider mb-1">{quarter}</span>
                          <span className="text-sm sm:text-base font-black text-white">{formatCurrency(results.quarterlyPayment)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}