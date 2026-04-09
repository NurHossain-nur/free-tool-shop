"use client";

import React, { useState, useMemo } from "react";
import { 
  Calculator, 
  DollarSign, 
  Percent, 
  Settings2, 
  TrendingUp, 
  Target, 
  Tag, 
  ChevronDown, 
  ChevronUp,
  PieChart,
  Info,
  Zap,
  Copy,
  CheckCircle2,
  AlertCircle,
  Download,
  Gift,
  BarChart3
} from "lucide-react";

export default function MarginCalculatorClient() {
  // UI State
  const [mode, setMode] = useState("profit"); // 'profit', 'price', 'cost'
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Core Inputs
  const [inputCost, setInputCost] = useState("25");
  const [inputPrice, setInputPrice] = useState("79.99");
  const [inputMargin, setInputMargin] = useState("30");

  // Discount / Promo State
  const [applyDiscount, setApplyDiscount] = useState(false);
  const [discountType, setDiscountType] = useState("percent"); // 'percent', 'fixed'
  const [discountValue, setDiscountValue] = useState("15");

  // Advanced Inputs
  const [shipping, setShipping] = useState("4.50");
  const [procFee, setProcFee] = useState("2.9");
  const [fixedFee, setFixedFee] = useState("0.30");
  const [cpa, setCpa] = useState("15");
  
  // Volume Simulator
  const [volume, setVolume] = useState("100");

  // --- Quick Presets ---
  const applyPreset = (preset) => {
    setShowAdvanced(true);
    if (preset === 'stripe') {
      setProcFee("2.9"); setFixedFee("0.30");
    } else if (preset === 'paypal') {
      setProcFee("3.49"); setFixedFee("0.49");
    } else if (preset === 'amazon') {
      setProcFee("15.0"); setFixedFee("3.00");
    }
  };

  // --- Core Calculations ---
  const results = useMemo(() => {
    const cVal = Math.max(0, parseFloat(inputCost) || 0);
    const basePrice = Math.max(0, parseFloat(inputPrice) || 0);
    const mVal = parseFloat(inputMargin) || 0;
    const volVal = Math.max(1, parseInt(volume) || 1);
    
    // Calculate effective price if a discount is applied (Only applicable in Profit mode)
    let pVal = basePrice;
    let discountAmount = 0;
    if (mode === "profit" && applyDiscount) {
      const dVal = Math.max(0, parseFloat(discountValue) || 0);
      if (discountType === "percent") {
        discountAmount = basePrice * (dVal / 100);
      } else {
        discountAmount = dVal;
      }
      pVal = Math.max(0, basePrice - discountAmount);
    }

    const shipVal = showAdvanced ? Math.max(0, parseFloat(shipping) || 0) : 0;
    const pFeeVal = showAdvanced ? Math.max(0, parseFloat(procFee) || 0) / 100 : 0;
    const fFeeVal = showAdvanced ? Math.max(0, parseFloat(fixedFee) || 0) : 0;
    const cpaVal = showAdvanced ? Math.max(0, parseFloat(cpa) || 0) : 0;

    let finalCost = cVal;
    let finalPrice = pVal;
    let targetMarginDecimal = mVal / 100;
    let hasError = false;

    if (mode === "price") {
      const denominator = 1 - pFeeVal - targetMarginDecimal;
      if (denominator > 0) {
        finalPrice = (cVal + shipVal + cpaVal + fFeeVal) / denominator;
      } else {
        finalPrice = 0; hasError = true; 
      }
    } else if (mode === "cost") {
      finalCost = (finalPrice * (1 - pFeeVal - targetMarginDecimal)) - shipVal - cpaVal - fFeeVal;
      if (finalCost < 0) {
        finalCost = 0; hasError = true;
      }
    }

    // Processing Cost is based on the charged Final Price
    const processingCost = finalPrice * pFeeVal;
    const totalFees = shipVal + processingCost + fFeeVal + cpaVal;
    const totalCost = finalCost + totalFees;

    const grossProfit = finalPrice - finalCost;
    const grossMargin = finalPrice > 0 ? (grossProfit / finalPrice) * 100 : 0;
    const markup = finalCost > 0 ? (grossProfit / finalCost) * 100 : 0;

    const netProfit = finalPrice - totalCost;
    const netMargin = finalPrice > 0 ? (netProfit / finalPrice) * 100 : 0;
    const roi = totalCost > 0 ? (netProfit / totalCost) * 100 : 0;

    const breakEvenCpa = finalPrice - finalCost - shipVal - processingCost - fFeeVal;
    const breakEvenRoas = breakEvenCpa > 0 ? (finalPrice / breakEvenCpa) : 0;

    // Visual Bar Breakdown
    const visualTotal = Math.max(finalPrice, totalCost);
    const barCost = visualTotal > 0 ? (finalCost / visualTotal) * 100 : 0;
    const barFees = visualTotal > 0 ? (totalFees / visualTotal) * 100 : 0;
    const barProfit = (netProfit > 0 && visualTotal > 0) ? (netProfit / visualTotal) * 100 : 0;
    const barLoss = (netProfit < 0 && visualTotal > 0) ? (Math.abs(netProfit) / visualTotal) * 100 : 0;

    return {
      basePrice, discountAmount, finalCost, finalPrice, processingCost, shipVal, fFeeVal, cpaVal,
      totalFees, totalCost, grossProfit, grossMargin, netProfit, netMargin, markup, roi,
      breakEvenCpa, breakEvenRoas, hasError, barCost, barFees, barProfit, barLoss,
      volVal, monthlyRevenue: finalPrice * volVal, monthlyProfit: netProfit * volVal
    };
  }, [inputCost, inputPrice, inputMargin, shipping, procFee, fixedFee, cpa, mode, showAdvanced, applyDiscount, discountType, discountValue, volume]);

  // --- Formatters ---
  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  const formatPercent = (val) => `${val.toFixed(2)}%`;

  // --- Report Generators ---
  const generateReportText = () => {
    return `📊 E-COMMERCE PROFIT & MARGIN REPORT
----------------------------------------
Base Selling Price: ${formatCurrency(results.basePrice)}
${applyDiscount && mode === 'profit' ? `Discount Applied: -${formatCurrency(results.discountAmount)}\nEffective Selling Price: ${formatCurrency(results.finalPrice)}\n` : ''}Product Cost (COGS): ${formatCurrency(results.finalCost)}
----------------------------------------
Deductions & Fees:
- Shipping Cost: ${formatCurrency(results.shipVal)}
- Payment Processing: ${formatCurrency(results.processingCost + results.fFeeVal)}
- Ad Spend (CPA): ${formatCurrency(results.cpaVal)}
----------------------------------------
Performance Metrics:
- Gross Margin: ${formatPercent(results.grossMargin)}
- Net Margin: ${formatPercent(results.netMargin)}
- Return on Investment (ROI): ${formatPercent(results.roi)}
- Break-Even Ad Spend (CPA): ${formatCurrency(results.breakEvenCpa)}
- Break-Even ROAS: ${results.breakEvenRoas.toFixed(2)}x
----------------------------------------
💰 NET PROFIT PER UNIT: ${formatCurrency(results.netProfit)}
🚀 MONTHLY PROJECTION (${results.volVal} units):
   Projected Revenue: ${formatCurrency(results.monthlyRevenue)}
   Projected Profit: ${formatCurrency(results.monthlyProfit)}
----------------------------------------
Generated by Margin & Profit Calculator
`;
  };

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(generateReportText());
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      alert("Failed to copy report.");
    }
  };

  const handleDownloadReport = () => {
    const blob = new Blob([generateReportText()], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "profit-margin-report.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // --- Reusable Components ---
  const TooltipLabel = ({ label, tooltip }) => (
    <div className="flex items-center gap-1.5 relative group cursor-help">
      <label className="text-xs font-bold text-foreground/70 uppercase tracking-wider cursor-help">{label}</label>
      {tooltip && (
        <>
          <Info size={14} className="text-foreground/40 group-hover:text-primary transition-colors" />
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-gray-900 text-white text-[11px] font-medium leading-relaxed rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 text-center shadow-xl pointer-events-none">
            {tooltip}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
          </div>
        </>
      )}
    </div>
  );

  const CurrencyInput = ({ label, value, onChange, tooltip }) => (
    <div className="flex flex-col gap-1.5 w-full">
      <TooltipLabel label={label} tooltip={tooltip} />
      <div className="relative group">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50 font-bold group-focus-within:text-primary transition-colors"><DollarSign size={16}/></span>
        <input 
          type="number" min="0" value={value} onChange={(e) => onChange(e.target.value)}
          className="input input-bordered w-full pl-9 bg-base-100 border-base-300 focus:border-primary focus:ring-2 focus:ring-primary/20 text-foreground font-mono font-bold transition-all"
        />
      </div>
    </div>
  );

  const PercentInput = ({ label, value, onChange, tooltip }) => (
    <div className="flex flex-col gap-1.5 w-full">
      <TooltipLabel label={label} tooltip={tooltip} />
      <div className="relative group">
        <input 
          type="number" value={value} onChange={(e) => onChange(e.target.value)}
          className="input input-bordered w-full pr-8 bg-base-100 border-base-300 focus:border-primary focus:ring-2 focus:ring-primary/20 text-foreground font-mono font-bold transition-all"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/50 font-bold group-focus-within:text-primary transition-colors"><Percent size={16}/></span>
      </div>
    </div>
  );

  return (
    <div className="glow-border bg-base-100 p-4 sm:p-6 lg:p-8 rounded-[2rem] shadow-2xl border border-base-200/60">
      
      {/* Header & Mode Selector */}
      <div className="flex flex-col mb-8 gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/10 text-primary rounded-xl">
              <Calculator size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-foreground tracking-tight">Profit & Margin Engine</h2>
              <p className="text-sm text-foreground/60 font-medium mt-0.5">Advanced E-commerce Analytics</p>
            </div>
          </div>
        </div>

        <div className="flex bg-base-200 rounded-xl p-1.5 shadow-inner w-full md:w-auto self-start">
          <button 
            onClick={() => setMode("profit")}
            className={`flex-1 md:px-6 flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-lg transition-all duration-300 ${mode === "profit" ? "bg-base-100 text-primary shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
          >
            <TrendingUp size={16} /> Net Profit
          </button>
          <button 
            onClick={() => setMode("price")}
            className={`flex-1 md:px-6 flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-lg transition-all duration-300 ${mode === "price" ? "bg-base-100 text-primary shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
          >
            <Tag size={16} /> Target Price
          </button>
          <button 
            onClick={() => setMode("cost")}
            className={`flex-1 md:px-6 flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-lg transition-all duration-300 ${mode === "cost" ? "bg-base-100 text-primary shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
          >
            <Target size={16} /> Target Cost
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Inputs */}
        <div className="xl:col-span-7 flex flex-col gap-6">
          
          {/* Primary Inputs Area */}
          <div className="bg-base-200/50 rounded-2xl p-6 border border-base-300/50 shadow-sm">
            <h3 className="text-sm font-bold text-foreground mb-5 flex items-center gap-2">
              <Calculator size={16} className="text-primary"/> Core Variables
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {(mode === "profit" || mode === "price") && (
                <CurrencyInput label="Product Cost" value={inputCost} onChange={setInputCost} tooltip="Cost of Goods Sold (COGS). The price you pay the supplier." />
              )}
              
              {(mode === "profit" || mode === "cost") && (
                <CurrencyInput label="Selling Price" value={inputPrice} onChange={setInputPrice} tooltip="The base retail price the customer pays." />
              )}
              
              {(mode === "price" || mode === "cost") && (
                <PercentInput label="Target Margin" value={inputMargin} onChange={setInputMargin} tooltip="The exact Net Profit Margin percentage you want to achieve." />
              )}
            </div>

            {/* Promo & Discount Simulator (Only in Profit Mode) */}
            {mode === "profit" && (
              <div className="mt-6 pt-5 border-t border-base-300/50">
                <div className="flex items-center justify-between mb-3">
                  <TooltipLabel label="Active Promotions & Discounts" tooltip="See how running a sale impacts your final profit margin." />
                  <input type="checkbox" className="toggle toggle-primary toggle-sm" checked={applyDiscount} onChange={() => setApplyDiscount(!applyDiscount)} />
                </div>
                
                {applyDiscount && (
                  <div className="flex gap-3 items-end animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="flex flex-col gap-1.5 flex-[2]">
                      <div className="flex bg-base-100 rounded-lg border border-base-300 p-1">
                        <button onClick={() => setDiscountType("percent")} className={`flex-1 py-1.5 text-xs font-bold rounded-md ${discountType === "percent" ? "bg-base-200 text-foreground" : "text-foreground/50"}`}>% Off</button>
                        <button onClick={() => setDiscountType("fixed")} className={`flex-1 py-1.5 text-xs font-bold rounded-md ${discountType === "fixed" ? "bg-base-200 text-foreground" : "text-foreground/50"}`}>$ Off</button>
                      </div>
                    </div>
                    <div className="relative flex-[3]">
                      {discountType === "fixed" && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50 font-bold"><DollarSign size={14}/></span>}
                      <input 
                        type="number" value={discountValue} onChange={(e) => setDiscountValue(e.target.value)}
                        className={`input input-bordered input-sm w-full font-mono font-bold ${discountType === "fixed" ? "pl-8" : "pr-8"}`}
                      />
                      {discountType === "percent" && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/50 font-bold"><Percent size={14}/></span>}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Advanced Mode Toggle & Inputs */}
          <div className={`rounded-2xl border transition-all duration-300 overflow-hidden ${showAdvanced ? "bg-base-100 border-base-300 shadow-lg" : "bg-base-200/30 border-base-300/50 hover:bg-base-200"}`}>
            <button 
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="w-full flex items-center justify-between p-5 focus:outline-none group"
            >
              <div className="flex items-center gap-2 font-bold text-foreground text-sm">
                <Settings2 size={18} className={`transition-colors ${showAdvanced ? "text-primary" : "text-foreground/50 group-hover:text-primary"}`} /> 
                Operating Expenses & Fees
              </div>
              {showAdvanced ? <ChevronUp size={18} className="text-foreground/50" /> : <ChevronDown size={18} className="text-foreground/50" />}
            </button>

            {showAdvanced && (
              <div className="p-6 pt-2 border-t border-base-200">
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span className="text-[10px] font-bold text-foreground/50 uppercase flex items-center gap-1"><Zap size={12}/> Auto-Fill:</span>
                  <button onClick={() => applyPreset('stripe')} className="badge badge-outline badge-sm font-bold hover:bg-primary hover:text-white hover:border-primary cursor-pointer">Shopify / Stripe</button>
                  <button onClick={() => applyPreset('paypal')} className="badge badge-outline badge-sm font-bold hover:bg-primary hover:text-white hover:border-primary cursor-pointer">PayPal</button>
                  <button onClick={() => applyPreset('amazon')} className="badge badge-outline badge-sm font-bold hover:bg-primary hover:text-white hover:border-primary cursor-pointer">Amazon FBA (~15%)</button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <CurrencyInput label="Shipping Cost" value={shipping} onChange={setShipping} tooltip="Cost to pick, pack, and ship the product to the customer." />
                  <CurrencyInput label="Ad Spend / CPA" value={cpa} onChange={setCpa} tooltip="Cost Per Acquisition. How much marketing money you spend to acquire 1 single sale." />
                  <PercentInput label="Processing Fee (%)" value={procFee} onChange={setProcFee} tooltip="Percentage fee charged by your payment gateway (e.g. Stripe is 2.9%)." />
                  <CurrencyInput label="Fixed Gateway Fee" value={fixedFee} onChange={setFixedFee} tooltip="Fixed transaction fee charged by your payment gateway (e.g. Stripe is $0.30)." />
                </div>
              </div>
            )}
          </div>

          {/* Volume Simulator */}
          <div className="bg-primary/5 rounded-2xl p-6 border border-primary/20 shadow-sm">
            <h3 className="text-sm font-bold text-primary mb-4 flex items-center gap-2">
              <BarChart3 size={16} /> Volume & Scaling Predictor
            </h3>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="w-full sm:w-1/3">
                <TooltipLabel label="Monthly Sales" tooltip="Enter the number of units you expect to sell this month." />
                <input 
                  type="number" min="1" value={volume} onChange={(e) => setVolume(e.target.value)}
                  className="input input-bordered w-full mt-1.5 font-mono font-bold border-primary/30 focus:border-primary bg-white text-foreground"
                />
              </div>
              <div className="w-full sm:w-2/3 grid grid-cols-2 gap-3 mt-2 sm:mt-0">
                <div className="bg-white p-3 rounded-xl border border-primary/20">
                  <span className="text-[10px] font-bold text-foreground/50 uppercase block mb-0.5">Est. Revenue</span>
                  <span className="text-lg font-black text-foreground font-mono">{formatCurrency(results.monthlyRevenue)}</span>
                </div>
                <div className="bg-primary p-3 rounded-xl border border-primary shadow-md">
                  <span className="text-[10px] font-bold text-primary-content/80 uppercase block mb-0.5">Est. Profit</span>
                  <span className="text-lg font-black text-primary-content font-mono">{formatCurrency(results.monthlyProfit)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Results Dashboard */}
        <div className="xl:col-span-5 flex flex-col gap-6 xl:sticky xl:top-6">
          
          {/* Main Result Card */}
          <div className="bg-[#0F172A] rounded-3xl p-6 border border-gray-800 shadow-2xl relative overflow-hidden group">
            
            <div className="flex justify-between items-start mb-2 relative z-10">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                {mode === "profit" ? "Net Profit per Sale" : mode === "price" ? "Required Selling Price" : "Max Allowable Cost"}
                <TooltipLabel tooltip="This is your final true profit after deducting the item cost, shipping, ad spend, and all transaction fees."/>
              </h3>
              
              {/* Export Buttons */}
              <div className="flex gap-1 bg-gray-900 rounded-lg p-1 border border-gray-800">
                <button onClick={handleCopyReport} className="btn btn-xs btn-ghost text-gray-400 hover:text-white hover:bg-gray-800" title="Copy Text Report">
                  {isCopied ? <CheckCircle2 size={14} className="text-emerald-400" /> : <Copy size={14} />}
                </button>
                <button onClick={handleDownloadReport} className="btn btn-xs btn-ghost text-gray-400 hover:text-white hover:bg-gray-800" title="Download .txt Report">
                  <Download size={14} />
                </button>
              </div>
            </div>
            
            <div className={`text-5xl font-extrabold tracking-tight relative z-10 ${results.hasError || results.netProfit < 0 && mode === 'profit' ? 'text-rose-500' : 'text-emerald-400'}`}>
              {mode === "profit" && formatCurrency(results.netProfit)}
              {mode === "price" && (results.hasError ? "Invalid" : formatCurrency(results.finalPrice))}
              {mode === "cost" && (results.hasError ? "Invalid" : formatCurrency(results.finalCost))}
            </div>

            {results.hasError && (
              <div className="mt-3 flex items-center gap-2 text-rose-400 text-xs font-bold bg-rose-500/10 p-2 rounded-lg border border-rose-500/20">
                <AlertCircle size={14} /> Impossible to hit target margin with these fees.
              </div>
            )}

            {/* Visual Breakdown Bar */}
            <div className="mt-8 relative z-10">
              <div className="flex justify-between items-end mb-2">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Revenue Breakdown</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{formatCurrency(results.finalPrice)} {applyDiscount && mode === 'profit' ? 'Discount Price' : 'Total'}</span>
              </div>
              <div className="h-3 w-full bg-gray-800 rounded-full overflow-hidden flex">
                <div style={{ width: `${results.barCost}%` }} className="bg-[#3B82F6]" title={`Cost: ${formatCurrency(results.finalCost)}`} />
                <div style={{ width: `${results.barFees}%` }} className="bg-[#F59E0B]" title={`Fees: ${formatCurrency(results.totalFees)}`} />
                <div style={{ width: `${results.barProfit}%` }} className="bg-[#10B981]" title={`Profit: ${formatCurrency(results.netProfit)}`} />
                <div style={{ width: `${results.barLoss}%` }} className="bg-[#F43F5E]" title={`Loss: ${formatCurrency(Math.abs(results.netProfit))}`} />
              </div>
              
              {/* Financial Receipt Lines */}
              <div className="mt-4 space-y-2 text-[11px] font-mono">
                {applyDiscount && mode === 'profit' && (
                  <div className="flex justify-between text-gray-400 border-b border-gray-800 pb-1.5">
                    <span>Base Price:</span>
                    <span className="text-gray-500 line-through">{formatCurrency(results.basePrice)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-400">
                  <span>Product Cost:</span>
                  <span className="text-gray-300">{formatCurrency(results.finalCost)}</span>
                </div>
                {showAdvanced && (
                  <>
                    <div className="flex justify-between text-gray-400">
                      <span>Shipping Cost:</span>
                      <span className="text-gray-300">{formatCurrency(results.shipVal)}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Payment Fees:</span>
                      <span className="text-gray-300">{formatCurrency(results.processingCost + results.fFeeVal)}</span>
                    </div>
                    <div className="flex justify-between text-gray-400 border-b border-gray-800 pb-2">
                      <span>Ad Spend (CPA):</span>
                      <span className="text-gray-300">{formatCurrency(results.cpaVal)}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Secondary Metrics Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-base-100 p-4 rounded-2xl border border-base-200 shadow-sm flex flex-col justify-center relative group">
              <span className="text-[11px] font-bold text-foreground/50 uppercase mb-1 flex items-center justify-between">
                Gross Margin <Info size={12} className="text-foreground/30 group-hover:text-primary transition-colors cursor-help" title="Profit percentage BEFORE shipping, ads, and processing fees."/>
              </span>
              <span className="text-lg font-bold text-foreground font-mono">{formatPercent(results.grossMargin)}</span>
            </div>
            <div className="bg-base-100 p-4 rounded-2xl border border-base-200 shadow-sm flex flex-col justify-center relative group">
              <span className="text-[11px] font-bold text-foreground/50 uppercase mb-1 flex items-center justify-between">
                Net Margin <Info size={12} className="text-foreground/30 group-hover:text-primary transition-colors cursor-help" title="True profit percentage AFTER all fees and expenses are deducted."/>
              </span>
              <span className={`text-lg font-bold font-mono ${results.netMargin < 0 ? 'text-error' : 'text-foreground'}`}>
                {formatPercent(results.netMargin)}
              </span>
            </div>
            
            {/* Break Even Metrics */}
            <div className="bg-primary/5 p-4 rounded-2xl border border-primary/20 shadow-sm flex flex-col justify-center relative group">
              <span className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1 flex items-center justify-between">
                Break-Even CPA <Info size={12} className="opacity-50 group-hover:opacity-100 transition-opacity cursor-help" title="The absolute maximum you can spend on advertising to acquire a customer before you start losing money."/>
              </span>
              <span className={`text-lg font-bold font-mono ${results.breakEvenCpa < 0 ? 'text-error' : 'text-primary'}`}>
                {formatCurrency(results.breakEvenCpa)}
              </span>
            </div>
            <div className="bg-primary/5 p-4 rounded-2xl border border-primary/20 shadow-sm flex flex-col justify-center relative group">
              <span className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1 flex items-center justify-between">
                Break-Even ROAS <Info size={12} className="opacity-50 group-hover:opacity-100 transition-opacity cursor-help" title="Return on Ad Spend. Your ads must perform at least this well to not lose money."/>
              </span>
              <span className="text-lg font-bold font-mono text-primary">
                {results.breakEvenRoas.toFixed(2)}x
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}