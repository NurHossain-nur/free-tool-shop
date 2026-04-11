"use client";

import React, { useState, useMemo } from "react";
import { 
  Calculator, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  AlertOctagon,
  Scale,
  Package,
  Layers,
  Sparkles,
  RefreshCw,
  TrendingDown,
  DollarSign,
  Globe,
  ArrowRight,
  Tags,
  Share2
} from "lucide-react";

// --- Configuration & Constants ---
const BASE_UNITS = { WEIGHT: "g", VOLUME: "ml", COUNT: "count" };

const CONVERSIONS = {
  "g": { category: "WEIGHT", multiplier: 1, label: "Grams" },
  "kg": { category: "WEIGHT", multiplier: 1000, label: "Kilograms" },
  "oz": { category: "WEIGHT", multiplier: 28.3495, label: "Ounces" },
  "lb": { category: "WEIGHT", multiplier: 453.592, label: "Pounds" },
  "ml": { category: "VOLUME", multiplier: 1, label: "Milliliters" },
  "l": { category: "VOLUME", multiplier: 1000, label: "Liters" },
  "fl_oz": { category: "VOLUME", multiplier: 29.5735, label: "Fluid Ounces" },
  "gal": { category: "VOLUME", multiplier: 3785.41, label: "Gallons" },
  "count": { category: "COUNT", multiplier: 1, label: "Count / Pieces" },
  "rolls": { category: "COUNT", multiplier: 1, label: "Rolls" },
  "sheets": { category: "COUNT", multiplier: 1, label: "Sheets" },
};

const DEAL_TYPES = [
  { id: "none", label: "Standard Price", multPrice: 1, multQty: 1 },
  { id: "bogo_free", label: "BOGO Free", multPrice: 1, multQty: 2 },
  { id: "bogo_50", label: "BOGO 50% Off", multPrice: 1.5, multQty: 2 },
  { id: "b2g1", label: "Buy 2 Get 1 Free", multPrice: 2, multQty: 3 },
];

// --- Formatting Helpers ---
const formatCurrency = (amount, symbol) => {
  return `${symbol}${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2, maximumFractionDigits: 4,
  }).format(amount || 0)}`;
};

const formatPercent = (rate) => {
  return new Intl.NumberFormat("en-US", {
    style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1,
  }).format((rate || 0) / 100);
};

const createNewItem = (index) => ({
  id: Date.now().toString() + Math.random().toString(36).substring(7),
  name: `Option ${index + 1}`,
  price: "",
  size: "",
  unit: "oz",
  isMultiPack: false,
  packQty: "1",
  dealType: "none"
});

export default function UnitPriceClient() {
  const [items, setItems] = useState([createNewItem(0), createNewItem(1)]);
  const [globalCategoryError, setGlobalCategoryError] = useState(false);
  const [currency, setCurrency] = useState("$");
  const [copiedId, setCopiedId] = useState(null);

  // --- Handlers ---
  const updateItem = (id, field, value) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handlePriceChange = (id, e) => {
    const cleaned = e.target.value.replace(/[^0-9.]/g, "");
    const parts = cleaned.split(".");
    const sanitized = parts[0] + (parts.length > 1 ? "." + parts[1] : "");
    updateItem(id, "price", sanitized);
  };

  const handleNumberChange = (id, field, e) => {
    const cleaned = e.target.value.replace(/[^0-9.]/g, "");
    const parts = cleaned.split(".");
    const sanitized = parts[0] + (parts.length > 1 ? "." + parts[1] : "");
    updateItem(id, field, sanitized);
  };

  const toggleMultiPack = (id, currentVal) => {
    updateItem(id, "isMultiPack", !currentVal);
    if (currentVal) updateItem(id, "packQty", "1");
  };

  const addNewItem = () => setItems([...items, createNewItem(items.length)]);

  const removeItem = (id) => {
    if (items.length <= 2) return;
    setItems(items.filter(item => item.id !== id));
  };

  const handleClearAll = () => {
    setItems([createNewItem(0), createNewItem(1)]);
    setGlobalCategoryError(false);
  };

  const copyToClipboard = async (text, id) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {}
  };

  // --- Core Math Engine ---
  const calculatedItems = useMemo(() => {
    let hasError = false;
    const activeCategory = items[0]?.unit ? CONVERSIONS[items[0].unit].category : null;

    const processed = items.map(item => {
      const stickerPrice = parseFloat(item.price) || 0;
      const size = parseFloat(item.size) || 0;
      const packQty = item.isMultiPack ? (parseFloat(item.packQty) || 1) : 1;
      
      const isComplete = stickerPrice > 0 && size > 0 && packQty > 0;
      const itemCategory = CONVERSIONS[item.unit].category;

      if (isComplete && itemCategory !== activeCategory) hasError = true;
      if (!isComplete || hasError) return { ...item, isComplete: false, pricePerBase: Infinity };

      // Apply BOGO / Deal Logic
      const deal = DEAL_TYPES.find(d => d.id === item.dealType);
      const effectivePrice = stickerPrice * deal.multPrice;
      const effectiveTotalItems = packQty * deal.multQty; // How many physical units they get

      // Mathematical Normalization
      const multiplier = CONVERSIONS[item.unit].multiplier;
      const totalUnitsInBase = (size * effectiveTotalItems) * multiplier;
      const pricePerBaseUnit = effectivePrice / totalUnitsInBase;

      // Display Metric Calculation (e.g., "per 100g" or "per oz")
      let displayMultiplier = 1;
      let displayLabel = "unit";

      if (itemCategory === "WEIGHT") {
        if (["oz", "lb"].includes(item.unit)) {
           displayMultiplier = CONVERSIONS["oz"].multiplier; displayLabel = "oz";
        } else {
           displayMultiplier = 100; displayLabel = "100g";
        }
      } else if (itemCategory === "VOLUME") {
        if (["fl_oz", "gal"].includes(item.unit)) {
          displayMultiplier = CONVERSIONS["fl_oz"].multiplier; displayLabel = "fl oz";
        } else {
          displayMultiplier = 100; displayLabel = "100ml";
        }
      } else {
        displayMultiplier = 1; displayLabel = "item";
      }

      const pricePerDisplayUnit = pricePerBaseUnit * displayMultiplier;

      return {
        ...item,
        isComplete: true,
        effectivePrice,
        totalBaseUnits: totalUnitsInBase,
        pricePerBase: pricePerBaseUnit,
        displayPrice: pricePerDisplayUnit,
        displayLabel: displayLabel
      };
    });

    setGlobalCategoryError(hasError);
    if (hasError) return processed;

    const completeItems = processed.filter(i => i.isComplete);
    if (completeItems.length === 0) return processed;

    const lowestBasePrice = Math.min(...completeItems.map(i => i.pricePerBase));

    return processed.map(item => {
      if (!item.isComplete) return item;
      
      const isWinner = item.pricePerBase === lowestBasePrice;
      let percentDiff = 0;
      let overpayAmount = 0;
      
      if (!isWinner && lowestBasePrice > 0) {
        percentDiff = ((item.pricePerBase - lowestBasePrice) / lowestBasePrice) * 100;
        const fairPrice = item.totalBaseUnits * lowestBasePrice;
        overpayAmount = item.effectivePrice - fairPrice;
      }

      return { ...item, isWinner, percentDiff, overpayAmount };
    });

  }, [items]);

  // Sort items: Winners -> Completes -> Incompletes
  const sortedRenderItems = [...calculatedItems].sort((a, b) => {
    if (globalCategoryError) return 0;
    if (a.isWinner) return -1;
    if (b.isWinner) return 1;
    if (a.isComplete && !b.isComplete) return -1;
    if (!a.isComplete && b.isComplete) return 1;
    if (a.isComplete && b.isComplete) return a.pricePerBase - b.pricePerBase;
    return 0;
  });

  const generateShareText = (winner) => {
    if (!winner) return "";
    const loser = sortedRenderItems.find(i => i.isComplete && !i.isWinner);
    let text = `🏆 Best Deal Alert: Buy ${winner.name}!\nIt's only ${formatCurrency(winner.displayPrice, currency)} / ${winner.displayLabel}.`;
    if (loser && loser.overpayAmount > 0) {
      text += `\n(You save ${formatCurrency(loser.overpayAmount, currency)} compared to ${loser.name}).`;
    }
    return text;
  };

  return (
    <div className="max-w-5xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 border-b border-base-200 pb-5 sm:pb-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm shrink-0">
            <Scale size={28} className="sm:w-8 sm:h-8" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-foreground tracking-tight leading-tight">
              Unit Price Compare
            </h2>
            <p className="text-[10px] sm:text-xs md:text-sm text-foreground/60 font-medium mt-1">
              Find the true best value, regardless of packaging or BOGO sales.
            </p>
          </div>
        </div>
        
        <div className="flex items-center justify-between w-full sm:w-auto gap-3">
          <div className="relative">
            <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none" />
            <select 
              value={currency} 
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-base-200 text-foreground border border-base-300 rounded-xl pl-9 pr-4 py-2 text-xs font-bold outline-none focus:border-primary shadow-sm cursor-pointer appearance-none"
            >
              <option value="$">USD ($)</option><option value="£">GBP (£)</option>
              <option value="€">EUR (€)</option><option value="₹">INR (₹)</option>
              <option value="A$">AUD (A$)</option><option value="C$">CAD (C$)</option>
            </select>
          </div>
          <button onClick={handleClearAll} className="btn btn-sm bg-error/10 hover:bg-error hover:text-white text-error border-none rounded-lg flex items-center justify-center gap-1.5 font-bold transition-colors">
            <RefreshCw size={14}/> <span className="hidden sm:inline">Reset Aisle</span><span className="sm:hidden">Reset</span>
          </button>
        </div>
      </div>

      {/* Global Category Error Warning */}
      {globalCategoryError && (
        <div className="bg-error/10 border border-error/20 p-4 sm:p-5 rounded-2xl flex items-start gap-3 mb-6 animate-in fade-in slide-in-from-top-4 shadow-inner">
          <AlertOctagon size={24} className="text-error shrink-0 mt-0.5" />
          <div className="flex flex-col gap-1">
            <h4 className="text-sm font-extrabold text-error uppercase tracking-wide">Category Mismatch</h4>
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed pr-4">
              You are trying to compare items from different categories (e.g., Weight vs. Volume). Please ensure all items use the same measurement type to compare them accurately.
            </p>
          </div>
        </div>
      )}

      {/* Main Cards Grid */}
      <div className="flex flex-col gap-5 sm:gap-6 mb-8">
        {sortedRenderItems.map((item, index) => (
          <div 
            key={item.id} 
            className={`
              relative flex flex-col md:flex-row gap-0 md:gap-5 p-0 sm:p-2 md:p-6 rounded-[1.5rem] sm:rounded-[2rem] transition-all duration-500 overflow-hidden
              ${item.isWinner 
                ? "bg-success/5 border-2 border-success shadow-xl shadow-success/10 scale-[1.02] md:scale-100 z-10" 
                : "bg-base-200/40 border-2 border-base-300 shadow-sm hover:border-primary/30"
              }
            `}
          >
            {/* Left Side: Inputs */}
            <div className={`flex flex-col w-full md:w-[55%] gap-4 p-5 md:p-0 ${item.isWinner ? "pt-6 sm:pt-4" : ""}`}>
              
              <div className="flex items-center justify-between">
                <div className="relative w-full max-w-[200px] sm:max-w-[240px]">
                  <Package size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none" />
                  <input 
                    type="text" value={item.name} onChange={(e) => updateItem(item.id, "name", e.target.value)}
                    className="w-full bg-base-100 border border-base-300 rounded-lg py-2 pl-10 pr-3 text-sm font-bold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-inner placeholder-foreground/30"
                    placeholder={`Option ${index + 1}`}
                  />
                </div>
                {items.length > 2 && (
                  <button onClick={() => removeItem(item.id)} className="text-foreground/30 hover:text-error transition-colors p-2.5 bg-base-100 rounded-xl shadow-sm border border-base-200">
                    <Trash2 size={16}/>
                  </button>
                )}
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-1">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/70 pl-1">Sticker Price</label>
                  <div className="relative focus-within:shadow-md transition-shadow rounded-[1.25rem]">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40 font-bold text-lg">{currency}</span>
                    <input 
                      type="text" inputMode="decimal" value={item.price} onChange={(e) => handlePriceChange(item.id, e)}
                      className={`w-full bg-base-100 border-2 rounded-xl py-3.5 sm:py-4 pl-9 pr-3 text-base sm:text-xl font-black text-foreground outline-none transition-all shadow-inner ${item.isWinner ? "border-success/40 focus:border-success focus:ring-success/20" : "border-base-300 focus:border-primary focus:ring-primary/20"}`}
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/70 pl-1 flex items-center justify-between">
                    <span>Size</span><Scale size={12} className="text-foreground/40" />
                  </label>
                  <div className="flex bg-base-100 border-2 border-base-300 rounded-xl overflow-hidden focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all shadow-inner focus-within:shadow-md">
                    <input 
                      type="text" inputMode="decimal" value={item.size} onChange={(e) => handleNumberChange(item.id, "size", e)}
                      className="w-1/2 bg-transparent border-none py-3.5 sm:py-4 px-3 text-sm sm:text-base font-bold text-foreground outline-none text-center"
                      placeholder="e.g. 16"
                    />
                    <div className="w-[1px] bg-base-300 my-2"></div>
                    <select 
                      value={item.unit} onChange={(e) => updateItem(item.id, "unit", e.target.value)}
                      className="w-1/2 bg-base-200/30 hover:bg-base-200 border-none py-3.5 sm:py-4 px-2 text-[11px] sm:text-sm font-bold text-foreground outline-none cursor-pointer text-center appearance-none"
                    >
                      {Object.entries(CONVERSIONS).map(([key, val]) => (
                        <option key={key} value={key}>{key} ({val.category.charAt(0)})</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Toggles Area: Deal Type & Multi-Pack */}
              <div className="mt-1 bg-base-100/50 p-3 sm:p-4 rounded-xl border border-base-300 flex flex-col gap-3">
                
                {/* Sale / Promo Dropdown (NEW) */}
                <div className="flex items-center justify-between gap-3">
                  <label className="text-[10px] sm:text-xs font-bold text-foreground flex items-center gap-1.5 whitespace-nowrap">
                    <Tags size={14} className={item.dealType !== 'none' ? 'text-accent' : 'text-foreground/40'}/> Store Deal
                  </label>
                  <select 
                    value={item.dealType} onChange={(e) => updateItem(item.id, "dealType", e.target.value)}
                    className="w-full sm:w-[60%] bg-base-100 border border-primary/30 rounded-lg py-2 px-2 text-[11px] sm:text-xs font-bold text-foreground outline-none focus:ring-2 focus:ring-primary/20 shadow-inner cursor-pointer"
                  >
                    {DEAL_TYPES.map(deal => (
                      <option key={deal.id} value={deal.id}>{deal.label}</option>
                    ))}
                  </select>
                </div>

                <div className="w-full h-[1px] bg-base-200"></div>

                {/* Multi-Pack Toggle */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <button onClick={() => toggleMultiPack(item.id, item.isMultiPack)} className={`w-12 h-7 rounded-full transition-colors relative flex items-center px-1 shrink-0 ${item.isMultiPack ? 'bg-primary' : 'bg-base-300'}`}>
                      <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-300 ${item.isMultiPack ? 'translate-x-5' : 'translate-x-0'}`}></div>
                    </button>
                    <span className="text-[10px] sm:text-xs font-bold text-foreground flex items-center gap-1.5"><Layers size={14} className={item.isMultiPack ? 'text-primary' : 'text-foreground/40'}/> Is this a multi-pack?</span>
                  </div>
                  
                  {item.isMultiPack && (
                    <div className="flex items-center gap-2 animate-in fade-in slide-in-from-left-4 w-full sm:w-auto">
                      <span className="text-[10px] font-bold text-foreground/60 uppercase tracking-widest whitespace-nowrap">Pack Qty:</span>
                      <input 
                        type="text" inputMode="decimal" value={item.packQty} onChange={(e) => handleNumberChange(item.id, "packQty", e)}
                        className="w-full sm:w-20 bg-base-100 border border-primary/30 rounded-lg py-1.5 px-3 text-sm font-bold text-center text-foreground outline-none focus:ring-2 focus:ring-primary/20 shadow-inner"
                        placeholder="1"
                      />
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Right Side: Live Results Dashboard */}
            <div className={`flex flex-col w-full md:w-[45%] justify-center p-6 sm:p-8 rounded-b-[1.5rem] md:rounded-[1.5rem] transition-all duration-500 relative overflow-hidden ${item.isWinner ? "bg-[#0F172A] border-t-2 md:border-2 border-success shadow-2xl" : "bg-base-100 border-t md:border border-base-200"}`}>
              
              {/* Winner Glow */}
              {item.isWinner && <div className="absolute top-0 right-0 w-48 h-48 bg-success/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>}

              {/* Winner Copy Deal Button */}
              {item.isWinner && item.isComplete && !globalCategoryError && (
                <button 
                  onClick={() => copyToClipboard(generateShareText(item), item.id)}
                  className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors z-20 backdrop-blur-sm"
                >
                  {copiedId === item.id ? <CheckCircle2 size={12}/> : <Share2 size={12}/>}
                  {copiedId === item.id ? "Copied" : "Share Deal"}
                </button>
              )}

              {!item.isComplete ? (
                <div className="flex flex-col items-center justify-center h-full text-center opacity-40 py-6">
                  <Calculator size={32} className="mb-3" />
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest">Enter Details to Compare</span>
                </div>
              ) : globalCategoryError ? (
                <div className="flex flex-col items-center justify-center h-full text-center text-error/80 py-6">
                  <AlertOctagon size={28} className="mb-3" />
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest">Unit Mismatch</span>
                </div>
              ) : (
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left z-10 w-full h-full justify-center">
                  
                  <div className="flex items-center justify-between w-full mb-2">
                    <span className={`text-[10px] sm:text-xs font-bold uppercase tracking-widest ${item.isWinner ? "text-success" : "text-foreground/50"}`}>
                      Unit Price
                    </span>
                    {item.isWinner && (
                      <span className="bg-success text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                        <Sparkles size={12} /> Best Value
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-baseline gap-1.5">
                    <span className={`text-4xl sm:text-5xl font-black tracking-tighter break-all ${item.isWinner ? "text-white" : "text-foreground"}`}>
                      {formatCurrency(item.displayPrice, currency)}
                    </span>
                    <span className={`text-xs sm:text-sm font-bold ${item.isWinner ? "text-gray-400" : "text-foreground/50"}`}>
                      / {item.displayLabel}
                    </span>
                  </div>

                  {/* BOGO Display Helper */}
                  {item.dealType !== 'none' && (
                    <div className={`mt-2 text-[10px] font-bold px-2 py-1 rounded-md inline-block ${item.isWinner ? 'bg-accent/20 text-accent-content' : 'bg-accent/10 text-accent'}`}>
                      {DEAL_TYPES.find(d => d.id === item.dealType)?.label} Applied
                    </div>
                  )}

                  {/* Loser Warning Tag & Real Dollar Math */}
                  {!item.isWinner && item.percentDiff > 0 && (
                    <div className="mt-5 w-full flex flex-col gap-2">
                      <div className="bg-error/5 border border-error/20 p-3 rounded-xl flex items-center justify-between">
                        <span className="text-[10px] font-bold text-error/80 uppercase tracking-widest">You Overpay</span>
                        <span className="text-base font-black text-error">{formatCurrency(item.overpayAmount, currency)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-foreground/50 font-medium pl-1">
                        <ArrowRight size={12}/> <span>Costs <strong className="text-foreground/80">{formatPercent(item.percentDiff)} more</strong> than winner</span>
                      </div>
                    </div>
                  )}

                  {/* Winner Savings Text */}
                  {item.isWinner && (
                    <div className="mt-6 border-t border-gray-800/50 pt-4 w-full">
                      <p className="text-[10px] sm:text-xs font-bold text-gray-400 leading-relaxed pr-4">
                        This is the most cost-effective option. Buying any other package listed here results in paying a higher retail margin.
                      </p>
                    </div>
                  )}

                </div>
              )}
            </div>

          </div>
        ))}
      </div>

      {/* Add Another Item Button */}
      <button 
        onClick={addNewItem} 
        className="w-full sm:w-auto mx-auto flex items-center justify-center gap-2 btn btn-md sm:btn-lg bg-base-200 hover:bg-primary hover:text-white text-foreground border-2 border-dashed border-base-300 rounded-[1.25rem] sm:rounded-[1.5rem] transition-all font-bold text-sm sm:text-base px-10 shadow-sm"
      >
        <Plus size={20} /> Add Item to Compare
      </button>

    </div>
  );
}