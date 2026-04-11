"use client";

import React, { useState, useMemo, useEffect } from "react";
import { 
  Calculator, DollarSign, Percent, Tags, Receipt, ShoppingBag, 
  TrendingDown, Trash2, CheckCircle2, Ticket, Copy, AlertOctagon, 
  Globe, ReceiptText, Plus, ShoppingCart, PackageSearch, Share2, 
  DownloadCloud, Zap, Type, Layers, AlertCircle
} from "lucide-react";

// --- Constants & Helpers ---
const CATEGORIES = ["Electronics", "Apparel", "Home", "Beauty", "Grocery", "Other"];
const PRESETS = [10, 15, 20, 25, 30, 40, 50, 75];

const formatCurrency = (amount, symbol) => {
  return `${symbol}${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  }).format(amount || 0)}`;
};

const formatPercent = (rate) => {
  return new Intl.NumberFormat("en-US", {
    style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1,
  }).format((rate || 0) / 100);
};

export default function DiscountCalculatorClient() {
  const [isMounted, setIsMounted] = useState(false);
  
  // --- Global State ---
  const [mode, setMode] = useState("quick"); // 'quick' | 'cart'
  const [currency, setCurrency] = useState("$");
  const [taxRate, setTaxRate] = useState("8.5");
  const [copiedId, setCopiedId] = useState(null);

  // --- Quick Mode State ---
  const [qItemName, setQItemName] = useState("");
  const [qQty, setQQty] = useState(1);
  const [qPrice, setQPrice] = useState("100");
  const [qD1, setQD1] = useState("20");
  const [qD2, setQD2] = useState("");
  const [qFixed, setQFixed] = useState("");

  // --- Cart Mode State ---
  const [items, setItems] = useState([]);
  const [promos, setPromos] = useState([]);
  const [newItem, setNewItem] = useState({ name: "", price: "", qty: "1", category: "Other" });
  const [newPromo, setNewPromo] = useState({ name: "", value: "", type: "percent", target: "All", minSpend: "", maxCap: "" });

  // Persistence
  useEffect(() => {
    const savedItems = localStorage.getItem("discount_calc_items");
    const savedPromos = localStorage.getItem("discount_calc_promos");
    if (savedItems) try { setItems(JSON.parse(savedItems)); } catch(e) {}
    if (savedPromos) try { setPromos(JSON.parse(savedPromos)); } catch(e) {}
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("discount_calc_items", JSON.stringify(items));
      localStorage.setItem("discount_calc_promos", JSON.stringify(promos));
    }
  }, [items, promos, isMounted]);

  // --- Math Engine: Quick Mode ---
  const quickResults = useMemo(() => {
    const origSingle = Math.max(0, parseFloat(qPrice) || 0);
    const qty = Math.max(1, parseInt(qQty) || 1);
    const origTotal = origSingle * qty;
    
    const d1 = Math.max(0, parseFloat(qD1) || 0) / 100;
    const d2 = Math.max(0, parseFloat(qD2) || 0) / 100;
    const fixed = Math.max(0, parseFloat(qFixed) || 0); 
    const tax = Math.max(0, parseFloat(taxRate) || 0) / 100;

    const d1Amount = origTotal * d1;
    const subtotal1 = Math.max(0, origTotal - d1Amount);
    const d2Amount = subtotal1 * d2;
    const subtotal2 = Math.max(0, subtotal1 - d2Amount);
    const subtotal3 = Math.max(0, subtotal2 - fixed);
    const taxAmount = subtotal3 * tax;
    const finalPrice = subtotal3 + taxAmount;
    
    const totalSaved = Math.max(0, origTotal - subtotal3);
    const effectiveDiscount = origTotal > 0 ? (totalSaved / origTotal) * 100 : 0;
    const perceivedDiscount = (d1 * 100) + (d2 * 100);
    const savedPct = origTotal > 0 ? Math.min(100, (totalSaved / origTotal) * 100) : 0;

    return {
      origTotal, qty, d1Amount, d2Amount, subtotal2, 
      fixedAmt: fixed > subtotal2 ? subtotal2 : fixed, 
      subtotal3, taxAmount, finalPrice, totalSaved, 
      effectiveDiscount, perceivedDiscount, savedPct, 
      paidPct: origTotal > 0 ? Math.max(0, 100 - savedPct) : 0,
      hasStacked: d2 > 0
    };
  }, [qPrice, qQty, qD1, qD2, qFixed, taxRate]);

  // --- Advanced Math Engine: Cart Mode ---
  const cartResults = useMemo(() => {
    let origTotal = 0;
    let itemBreakdown = items.map(item => {
      const base = item.price * item.qty;
      origTotal += base;
      return { ...item, currentPrice: base, savings: 0 };
    });

    let appliedPromosList = [];
    let skippedPromosList = [];

    // Process Promos Sequentially (Simulating Real POS)
    promos.forEach(promo => {
      const isPercent = promo.type === 'percent';
      const minSpend = parseFloat(promo.minSpend) || 0;
      const maxCap = parseFloat(promo.maxCap) || Infinity;

      // Filter qualifying items based on target
      let qualifyingItems = promo.target === "All" ? itemBreakdown : itemBreakdown.filter(i => i.category === promo.target);
      let qualifyingSubtotal = qualifyingItems.reduce((sum, i) => sum + i.currentPrice, 0);

      // Check Minimum Spend Condition
      if (qualifyingSubtotal < minSpend || qualifyingSubtotal <= 0) {
        skippedPromosList.push({ ...promo, reason: `Requires ${formatCurrency(minSpend, currency)} ${promo.target === 'All' ? 'cart' : promo.target} spend` });
        return; 
      }

      let totalPromoDiscount = 0;

      if (isPercent) {
        totalPromoDiscount = qualifyingSubtotal * (promo.value / 100);
        if (totalPromoDiscount > maxCap) totalPromoDiscount = maxCap; // Apply Maximum Cap
      } else {
        totalPromoDiscount = Math.min(qualifyingSubtotal, promo.value); // Prevent going below 0
      }

      // Proportional Distribution (Ensures no single item price drops below 0)
      if (totalPromoDiscount > 0) {
        qualifyingItems.forEach(item => {
          const proportion = item.currentPrice / qualifyingSubtotal;
          const itemDiscount = totalPromoDiscount * proportion;
          item.currentPrice -= itemDiscount;
          item.savings += itemDiscount;
        });
        appliedPromosList.push({ ...promo, actualDiscount: totalPromoDiscount });
      }
    });

    let cartSubtotal = itemBreakdown.reduce((sum, item) => sum + item.currentPrice, 0);
    const taxAmount = cartSubtotal * (Math.max(0, parseFloat(taxRate) || 0) / 100);
    const finalPrice = cartSubtotal + taxAmount;
    
    const totalSaved = origTotal - cartSubtotal;
    const effectiveDiscount = origTotal > 0 ? (totalSaved / origTotal) * 100 : 0;
    const savedPct = origTotal > 0 ? Math.min(100, (totalSaved / origTotal) * 100) : 0;

    const globalPcts = promos.filter(p => p.target === "All" && p.type === "percent");

    return {
      origTotal, cartSubtotal, 
      taxAmount, finalPrice, totalSaved, effectiveDiscount, savedPct,
      paidPct: origTotal > 0 ? Math.max(0, 100 - savedPct) : 0,
      hasStackedGlobal: globalPcts.length > 1,
      perceivedDiscount: globalPcts.reduce((sum, p) => sum + p.value, 0),
      appliedPromos: appliedPromosList,
      skippedPromos: skippedPromosList
    };
  }, [items, promos, taxRate, currency]);

  const activeRes = mode === 'quick' ? quickResults : cartResults;

  // --- Handlers ---
  const handleClearAll = () => {
    if(window.confirm("Clear all data?")) {
      if(mode === 'quick') { setQItemName(""); setQQty(1); setQPrice(""); setQD1(""); setQD2(""); setQFixed(""); setTaxRate("0"); }
      else { setItems([]); setPromos([]); }
    }
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItem.price || isNaN(newItem.price)) return;
    setItems([...items, { ...newItem, id: Date.now().toString(), price: parseFloat(newItem.price), qty: parseInt(newItem.qty) || 1 }]);
    setNewItem({ name: "", price: "", qty: "1", category: "Other" });
  };

  const handleAddPromo = (e) => {
    e.preventDefault();
    if (!newPromo.value || isNaN(newPromo.value)) return;
    setPromos([...promos, { ...newPromo, id: Date.now().toString(), value: parseFloat(newPromo.value) }]);
    setNewPromo({ name: "", value: "", type: "percent", target: "All", minSpend: "", maxCap: "" });
  };

  const removeItem = (id) => setItems(items.filter(i => i.id !== id));
  const removePromo = (id) => setPromos(promos.filter(p => p.id !== id));

  const copyToClipboard = async (text, id) => {
    if (!text) return;
    try { await navigator.clipboard.writeText(text); setCopiedId(id); setTimeout(() => setCopiedId(null), 2000); } catch (err) {}
  };

  const generateReceiptText = () => {
    let txt = `--- RETAIL RECEIPT ---\n`;
    if (mode === 'quick') {
      if (qItemName) txt += `Item: ${qItemName}\n`;
      txt += `Original Price: ${formatCurrency(activeRes.origTotal, currency)}\n`;
      if (activeRes.d1Amount > 0) txt += `Discount 1: -${formatCurrency(activeRes.d1Amount, currency)}\n`;
      if (activeRes.hasStacked) txt += `Stacked Discount: -${formatCurrency(activeRes.d2Amount, currency)}\n`;
      if (activeRes.fixedAmt > 0) txt += `Coupon: -${formatCurrency(activeRes.fixedAmt, currency)}\n`;
    } else {
      txt += `Cart Items (${items.length}):\n`;
      items.forEach(i => txt += ` - ${i.name || 'Item'} (x${i.qty}): ${formatCurrency(i.price * i.qty, currency)}\n`);
      txt += `Subtotal: ${formatCurrency(activeRes.origTotal, currency)}\n`;
      if (activeRes.appliedPromos.length > 0) {
        txt += `\nApplied Promos:\n`;
        activeRes.appliedPromos.forEach(p => txt += ` - ${p.name || 'Promo'}: -${formatCurrency(p.actualDiscount, currency)}\n`);
      }
    }
    txt += `----------------------\n`;
    txt += `Pre-Tax: ${formatCurrency(mode === 'quick' ? activeRes.subtotal3 : activeRes.cartSubtotal, currency)}\n`;
    txt += `Tax (${parseFloat(taxRate)}%): +${formatCurrency(activeRes.taxAmount, currency)}\n`;
    txt += `FINAL PRICE: ${formatCurrency(activeRes.finalPrice, currency)}\n`;
    txt += `TOTAL SAVED: ${formatCurrency(activeRes.totalSaved, currency)}\n`;
    return txt;
  };

  const downloadReceipt = () => {
    const text = generateReceiptText();
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Discount_Receipt_${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (!isMounted) return null;

  return (
    <div className="max-w-7xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 mb-6 border-b border-base-200 pb-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-3 sm:p-4 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm shrink-0">
            <Calculator size={28} className="sm:w-8 sm:h-8" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-foreground tracking-tight leading-tight">
              Discount Calculator
            </h2>
            <p className="text-[10px] sm:text-xs md:text-sm text-foreground/60 font-medium mt-1">
              Calculate single items or build a full shopping cart.
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto mt-2 md:mt-0">
          <div className="relative">
            <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none" />
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="bg-base-200 text-foreground border border-base-300 rounded-xl pl-9 pr-4 py-2 text-xs font-bold outline-none focus:border-primary shadow-sm cursor-pointer appearance-none">
              <option value="$">USD ($)</option><option value="£">GBP (£)</option><option value="€">EUR (€)</option><option value="₹">INR (₹)</option>
            </select>
          </div>
          <button onClick={handleClearAll} className="flex-1 md:flex-none text-xs font-bold bg-error/10 hover:bg-error hover:text-white text-error px-4 py-2 rounded-xl transition-colors flex items-center justify-center gap-1.5">
            <Trash2 size={14} /> Clear All
          </button>
        </div>
      </div>

      {/* Mode Toggle */}
      <div className="flex bg-base-200/50 p-1.5 rounded-[1.25rem] mb-8 w-full md:w-fit mx-auto md:mx-0 border border-base-300">
        <button onClick={() => setMode('quick')} className={`flex-1 md:w-48 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${mode === 'quick' ? 'bg-primary text-white shadow-md' : 'text-foreground/60 hover:text-foreground hover:bg-base-200'}`}>
          <Zap size={16}/> Quick Calc
        </button>
        <button onClick={() => setMode('cart')} className={`flex-1 md:w-48 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${mode === 'cart' ? 'bg-secondary text-white shadow-md' : 'text-foreground/60 hover:text-foreground hover:bg-base-200'}`}>
          <ShoppingCart size={16}/> Advanced Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        
        {/* --- LEFT PANE: INPUTS --- */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {mode === 'quick' ? (
            /* QUICK MODE UI */
            <div className="bg-base-200/40 p-4 sm:p-7 rounded-[1.5rem] border border-base-300 shadow-sm flex flex-col gap-6 animate-in fade-in">
              <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-2"><ShoppingBag size={16} className="text-primary"/> Single Item Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/70">Item Name <span className="text-foreground/40 font-normal">(Optional)</span></label>
                  <div className="relative">
                    <Type size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none" />
                    <input type="text" value={qItemName} onChange={e => setQItemName(e.target.value)} className="w-full bg-base-100 border border-base-300 rounded-xl py-2.5 pl-10 pr-4 text-sm font-bold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 shadow-inner" placeholder="e.g. Sony TV" />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/70">Qty</label>
                  <div className="relative">
                    <Layers size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none" />
                    <input type="number" min="1" value={qQty} onChange={e => setQQty(e.target.value)} className="w-full bg-base-100 border border-base-300 rounded-xl py-2.5 pl-10 pr-4 text-sm font-bold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 shadow-inner" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2 relative mt-1 border-t border-base-300/50 pt-3">
                <label className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-foreground/70">Original Price (Per Item)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40 font-bold text-xl sm:text-2xl">{currency}</span>
                  <input type="number" min="0" step="0.01" value={qPrice} onChange={e => setQPrice(e.target.value)} className="w-full h-16 sm:h-20 pl-10 pr-6 bg-base-100 border-2 border-base-300 rounded-[1rem] focus:border-primary focus:ring-4 focus:ring-primary/10 text-3xl font-black text-foreground shadow-inner outline-none" placeholder="0.00" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-base-300/50 mt-2">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/70 flex items-center gap-1.5"><Tags size={14} className="text-secondary"/> Discount 1 (%)</label>
                  <div className="relative">
                    <input type="number" min="0" max="100" value={qD1} onChange={e => setQD1(e.target.value)} className="w-full bg-base-100 border border-base-300 rounded-xl py-3 pl-4 pr-10 text-sm font-bold text-foreground outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 shadow-inner" placeholder="20" />
                    <Percent size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/40" />
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {PRESETS.slice(0, 5).map(pct => (
                      <button key={pct} onClick={() => setQD1(pct.toString())} className="text-[10px] font-bold bg-base-200 hover:bg-secondary hover:text-white px-2 py-1 rounded-md transition-colors text-foreground/70 flex-1">{pct}%</button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/70 flex items-center gap-1.5"><TrendingDown size={14} className="text-accent"/> Stacked Discount 2 (%)</label>
                  <div className="relative">
                    <input type="number" min="0" max="100" value={qD2} onChange={e => setQD2(e.target.value)} className="w-full bg-base-100 border border-base-300 rounded-xl py-3 pl-4 pr-10 text-sm font-bold text-foreground outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 shadow-inner" placeholder="Optional extra %" />
                    <Percent size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/40" />
                  </div>
                  <p className="text-[9px] text-foreground/50 mt-1 pl-1">Applied to the reduced subtotal.</p>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/70 flex items-center gap-1.5"><Ticket size={14} className="text-primary"/> Fixed Coupon</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40 font-bold">{currency}</span>
                    <input type="number" min="0" step="0.01" value={qFixed} onChange={e => setQFixed(e.target.value)} className="w-full bg-base-100 border border-base-300 rounded-xl py-3 pl-9 pr-4 text-sm font-bold text-foreground outline-none focus:border-primary shadow-inner" placeholder="e.g. 10.00" />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* CART MODE UI */
            <div className="flex flex-col gap-6 animate-in fade-in">
              {/* 1. Shopping Cart Section */}
              <div className="bg-base-200/30 p-5 rounded-[1.5rem] border border-base-300 shadow-sm flex flex-col gap-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/80 flex items-center justify-between">
                  <span className="flex items-center gap-2"><ShoppingBag size={16} className="text-primary"/> Items in Cart</span>
                  <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-xs">{items.length}</span>
                </h3>
                <form onSubmit={handleAddItem} className="grid grid-cols-12 gap-2 sm:gap-3 bg-base-100 p-3 rounded-xl border border-base-200 shadow-inner">
                  <input type="text" required placeholder="Item Name" value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} className="col-span-12 sm:col-span-4 bg-base-200 border-none rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20" />
                  <select value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})} className="col-span-6 sm:col-span-3 bg-base-200 border-none rounded-lg px-2 py-2 text-xs font-medium outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer">
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <div className="col-span-6 sm:col-span-2 relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-foreground/50 text-xs font-bold">{currency}</span>
                    <input type="number" required min="0" step="0.01" placeholder="Price" value={newItem.price} onChange={e => setNewItem({...newItem, price: e.target.value})} className="w-full bg-base-200 border-none rounded-lg pl-5 pr-1 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/20" />
                  </div>
                  <input type="number" required min="1" placeholder="Qty" value={newItem.qty} onChange={e => setNewItem({...newItem, qty: e.target.value})} className="col-span-4 sm:col-span-1 bg-base-200 border-none rounded-lg px-1 py-2 text-sm font-bold text-center outline-none focus:ring-2 focus:ring-primary/20" />
                  <button type="submit" className="col-span-8 sm:col-span-2 bg-primary hover:bg-primary/90 text-white rounded-lg flex items-center justify-center py-2 transition-colors shadow-sm"><Plus size={18}/></button>
                </form>
                {items.length > 0 && (
                  <div className="flex flex-col gap-2 max-h-[250px] overflow-y-auto custom-scrollbar pr-2 mt-2">
                    {items.map(item => (
                      <div key={item.id} className="flex items-center justify-between bg-base-100 p-3 rounded-xl border border-base-200 hover:border-primary/30 transition-colors">
                        <div className="flex flex-col"><span className="font-bold text-sm">{item.name} <span className="text-[10px] bg-base-200 px-1 rounded">x{item.qty}</span></span><span className="text-[9px] text-primary font-bold uppercase">{item.category}</span></div>
                        <div className="flex items-center gap-4"><span className="font-black text-sm">{formatCurrency(item.price * item.qty, currency)}</span><button onClick={() => removeItem(item.id)} className="text-error/50 hover:text-error"><Trash2 size={14}/></button></div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 2. Advanced Promos Section */}
              <div className="bg-base-200/30 p-5 rounded-[1.5rem] border border-base-300 shadow-sm flex flex-col gap-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/80 flex items-center justify-between">
                  <span className="flex items-center gap-2"><Tags size={16} className="text-secondary"/> Active Discounts</span>
                  <span className="bg-secondary/10 text-secondary px-2 py-0.5 rounded-full text-xs">{promos.length}</span>
                </h3>
                <form onSubmit={handleAddPromo} className="flex flex-col gap-3 bg-base-100 p-3.5 rounded-xl border border-base-200 shadow-inner">
                  
                  {/* Top Row: Basic Info */}
                  <div className="grid grid-cols-12 gap-2 sm:gap-3">
                    <input type="text" placeholder="Promo Code" value={newPromo.name} onChange={e => setNewPromo({...newPromo, name: e.target.value})} className="col-span-12 sm:col-span-3 bg-base-200 border-none rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-secondary/20" />
                    
                    <div className="col-span-6 sm:col-span-3 flex items-center bg-base-200 rounded-lg p-1">
                      <button type="button" onClick={() => setNewPromo({...newPromo, type: 'percent', maxCap: ''})} className={`flex-1 text-xs font-bold py-1.5 rounded-md ${newPromo.type === 'percent' ? 'bg-white shadow-sm text-secondary' : 'text-foreground/50'}`}>%</button>
                      <button type="button" onClick={() => setNewPromo({...newPromo, type: 'fixed', maxCap: ''})} className={`flex-1 text-xs font-bold py-1.5 rounded-md ${newPromo.type === 'fixed' ? 'bg-white shadow-sm text-secondary' : 'text-foreground/50'}`}>{currency}</button>
                    </div>

                    <input type="number" required min="0" step={newPromo.type === 'percent' ? "1" : "0.01"} placeholder="Val" value={newPromo.value} onChange={e => setNewPromo({...newPromo, value: e.target.value})} className="col-span-6 sm:col-span-2 bg-base-200 border-none rounded-lg px-3 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-secondary/20" />
                    
                    <select value={newPromo.target} onChange={e => setNewPromo({...newPromo, target: e.target.value})} disabled={newPromo.type === 'fixed'} className="col-span-12 sm:col-span-4 bg-base-200 border-none rounded-lg px-2 py-2 text-[11px] font-bold outline-none focus:ring-2 focus:ring-secondary/20 cursor-pointer disabled:opacity-50">
                      <option value="All">Target: Entire Cart</option>{CATEGORIES.map(c => <option key={`cat-${c}`} value={c}>Target: Only {c}</option>)}
                    </select>
                  </div>

                  {/* Bottom Row: Conditions (The Pro Feature) */}
                  <div className="grid grid-cols-12 gap-2 sm:gap-3 pt-2 border-t border-base-200/50 mt-1">
                    <div className="col-span-6 relative">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-foreground/40 text-[9px] font-bold uppercase tracking-widest">Min Spend {currency}</span>
                      <input type="number" min="0" step="0.01" value={newPromo.minSpend} onChange={e => setNewPromo({...newPromo, minSpend: e.target.value})} className="w-full bg-base-200 border-none rounded-lg pl-20 pr-2 py-2 text-xs font-bold outline-none focus:ring-2 focus:ring-secondary/20 placeholder-foreground/30" placeholder="Optional" />
                    </div>
                    <div className="col-span-6 sm:col-span-4 relative">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-foreground/40 text-[9px] font-bold uppercase tracking-widest">Max Cap {currency}</span>
                      <input type="number" min="0" step="0.01" value={newPromo.maxCap} onChange={e => setNewPromo({...newPromo, maxCap: e.target.value})} disabled={newPromo.type === 'fixed'} className="w-full bg-base-200 border-none rounded-lg pl-16 pr-2 py-2 text-xs font-bold outline-none focus:ring-2 focus:ring-secondary/20 placeholder-foreground/30 disabled:opacity-50" placeholder="Optional" />
                    </div>
                    <button type="submit" className="col-span-12 sm:col-span-2 bg-secondary hover:bg-secondary/90 text-white rounded-lg flex items-center justify-center py-2 transition-colors font-bold text-xs"><Plus size={14} className="mr-1"/> Add</button>
                  </div>
                </form>

                {promos.length > 0 && (
                  <div className="flex flex-col gap-2 max-h-[200px] overflow-y-auto custom-scrollbar pr-2 mt-2">
                    {promos.map(promo => (
                      <div key={promo.id} className="flex items-center justify-between bg-base-100 p-3 rounded-xl border border-dashed border-secondary/30">
                        <div className="flex flex-col">
                          <span className="font-bold text-sm flex items-center gap-2">
                            {promo.name || "Discount"} 
                            <span className="text-[10px] bg-secondary/10 text-secondary px-1.5 rounded font-black">
                              {promo.type === 'percent' ? `${promo.value}% OFF` : `-${formatCurrency(promo.value, currency)}`}
                            </span>
                          </span>
                          <span className="text-[9px] text-foreground/50 font-bold uppercase tracking-wider mt-1 flex flex-wrap gap-2">
                            <span className="flex items-center gap-0.5 text-primary"><PackageSearch size={10}/> {promo.target === 'All' ? 'Cart' : promo.target}</span>
                            {promo.minSpend && <span className="bg-base-200 px-1 rounded text-foreground/60">Min: {formatCurrency(promo.minSpend, currency)}</span>}
                            {promo.maxCap && promo.type === 'percent' && <span className="bg-base-200 px-1 rounded text-foreground/60">Cap: {formatCurrency(promo.maxCap, currency)}</span>}
                          </span>
                        </div>
                        <button onClick={() => removePromo(promo.id)} className="text-error/50 hover:text-error p-2"><Trash2 size={14}/></button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Shared Tax Setting */}
          <div className="bg-base-200/30 p-5 rounded-[1.5rem] border border-base-300 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-auto">
            <label className="text-xs font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-2"><Receipt size={16} className="text-accent"/> Sales Tax</label>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <input type="range" min="0" max="20" step="0.125" value={taxRate || 0} onChange={(e) => setTaxRate(e.target.value)} className="w-full sm:w-32 h-2 bg-base-300 rounded-lg appearance-none cursor-pointer accent-accent" />
              <div className="relative">
                <input type="number" min="0" step="0.1" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} className="w-16 bg-base-100 border border-base-300 rounded-lg py-2 pl-2 pr-6 text-xs font-bold text-right outline-none focus:border-accent" />
                <Percent size={10} className="absolute right-2 top-1/2 -translate-y-1/2 text-foreground/50"/>
              </div>
            </div>
          </div>

        </div>

        {/* --- RIGHT PANE: LIVE RESULTS --- */}
        <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6 lg:sticky lg:top-8 h-fit">
          
          <div className="bg-[#0F172A] rounded-[1.5rem] sm:rounded-[2rem] border border-gray-800 overflow-hidden shadow-2xl relative flex flex-col items-center justify-center text-center p-6 sm:p-10 group">
            <div className="absolute left-0 top-0 w-full h-1.5 bg-primary"></div>
            <div className="absolute right-0 bottom-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mb-10 pointer-events-none"></div>
            <span className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2"><ShoppingBag size={16} className="text-primary"/> Final Out-of-Pocket</span>
            <div className="flex items-center gap-3 relative">
              <span className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tighter break-all">{formatCurrency(activeRes.finalPrice, currency)}</span>
            </div>
            <div className="flex items-center gap-2 mt-5 bg-success/10 border border-success/20 px-5 py-2.5 rounded-full shadow-inner">
              <CheckCircle2 size={16} className="text-success" />
              <span className="text-xs sm:text-sm font-black text-success tracking-wide uppercase">Total Saved: {formatCurrency(activeRes.totalSaved, currency)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-base-200/30 p-4 sm:p-5 rounded-2xl border border-base-300 flex flex-col gap-1.5"><span className="text-[10px] sm:text-xs font-bold text-foreground/50 uppercase tracking-wider">Effective Discount</span><span className="text-2xl sm:text-3xl font-black text-success">{formatPercent(activeRes.effectiveDiscount)}</span></div>
            <div className="bg-base-200/30 p-4 sm:p-5 rounded-2xl border border-base-300 flex flex-col gap-1.5"><span className="text-[10px] sm:text-xs font-bold text-foreground/50 uppercase tracking-wider">Tax Paid</span><span className="text-2xl sm:text-3xl font-black text-foreground">{formatCurrency(activeRes.taxAmount, currency)}</span></div>
          </div>

          {/* Interactive Live Receipt */}
          {(mode === 'quick' ? activeRes.origTotal > 0 : items.length > 0) && (
            <div className="bg-base-100 border border-base-200 shadow-sm p-5 sm:p-6 rounded-2xl flex flex-col gap-2.5 font-mono text-xs sm:text-sm relative overflow-hidden group min-h-[250px]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 border-b border-base-200 pb-3 gap-2">
                <span className="text-foreground/50 font-sans uppercase tracking-widest text-[10px] font-bold flex items-center gap-2">
                  <ReceiptText size={14} /> Itemized Receipt
                </span>
                <div className="flex gap-2">
                  <button onClick={downloadReceipt} className="text-[10px] font-sans font-bold bg-base-200 hover:bg-base-300 text-foreground px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 opacity-100 lg:opacity-0 group-hover:opacity-100" title="Download Text Receipt">
                    <DownloadCloud size={12}/> Download
                  </button>
                  <button onClick={() => copyToClipboard(generateReceiptText(), "share")} className="text-[10px] font-sans font-bold bg-primary/10 hover:bg-primary hover:text-white text-primary px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 opacity-100 lg:opacity-0 group-hover:opacity-100">
                    {copiedId === "share" ? <CheckCircle2 size={12}/> : <Share2 size={12}/>}
                    {copiedId === "share" ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>

              {mode === 'quick' ? (
                <>
                  {qItemName && <div className="flex justify-between items-center text-foreground font-bold mb-1 font-sans"><span>Item</span><span className="truncate pl-4 max-w-[200px] text-right">{qItemName}</span></div>}
                  <div className="flex justify-between items-center text-foreground/70"><span>Original Price {activeRes.qty > 1 ? `(x${activeRes.qty})` : ''}</span><span>{formatCurrency(activeRes.origTotal, currency)}</span></div>
                  {activeRes.d1Amount > 0 && <div className="flex justify-between items-center text-secondary"><span>Discount 1 ({parseFloat(qD1)}%)</span><span>-{formatCurrency(activeRes.d1Amount, currency)}</span></div>}
                  {activeRes.hasStacked && <div className="flex justify-between items-center text-accent"><span>Stacked ({parseFloat(qD2)}%)</span><span>-{formatCurrency(activeRes.d2Amount, currency)}</span></div>}
                  {activeRes.fixedAmt > 0 && <div className="flex justify-between items-center text-primary"><span>Coupon</span><span>-{formatCurrency(activeRes.fixedAmt, currency)}</span></div>}
                </>
              ) : (
                <>
                  <div className="flex justify-between items-center text-foreground/70 font-bold mb-1"><span>Cart Subtotal ({items.length} items)</span><span>{formatCurrency(activeRes.origTotal, currency)}</span></div>
                  
                  {/* Applied Promos */}
                  {activeRes.appliedPromos && activeRes.appliedPromos.map((p, idx) => (
                    <div key={`app-${idx}`} className="flex justify-between items-center text-secondary pl-2 text-[11px] sm:text-xs">
                      <span className="truncate pr-4">↳ {p.name || 'Promo'}</span>
                      <span>-{formatCurrency(p.actualDiscount, currency)}</span>
                    </div>
                  ))}

                  {/* Skipped Promos Warning */}
                  {activeRes.skippedPromos && activeRes.skippedPromos.map((p, idx) => (
                    <div key={`skip-${idx}`} className="flex justify-between items-center text-error/60 pl-2 text-[10px] italic">
                      <span className="flex items-center gap-1"><AlertCircle size={10}/> {p.name || 'Promo'} Skipped</span>
                      <span className="text-right">{p.reason}</span>
                    </div>
                  ))}
                </>
              )}

              {activeRes.taxAmount > 0 && (
                <>
                  <div className="flex justify-between items-center text-foreground/70 border-t border-dashed border-base-300 pt-3 mt-1"><span>Pre-Tax Subtotal</span><span>{formatCurrency(mode === 'quick' ? activeRes.subtotal3 : activeRes.cartSubtotal, currency)}</span></div>
                  <div className="flex justify-between items-center text-foreground/70"><span>Tax ({parseFloat(taxRate)}%)</span><span>+{formatCurrency(activeRes.taxAmount, currency)}</span></div>
                </>
              )}

              <div className="flex justify-between items-center font-black text-base border-t border-base-300 pt-3 mt-1 text-foreground font-sans"><span>Total</span><span>{formatCurrency(activeRes.finalPrice, currency)}</span></div>
            </div>
          )}

          {/* Visual Bar Comparison */}
          {(mode === 'quick' ? activeRes.origTotal > 0 : items.length > 0) && (
            <div className="bg-base-200/40 p-5 sm:p-6 rounded-2xl border border-base-300 flex flex-col gap-4 mt-1">
              <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/60">You Pay vs. You Save</h4>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-[10px] font-bold mb-1">
                  <span className="text-primary flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm bg-primary"></div>Pay ({activeRes.paidPct.toFixed(0)}%)</span>
                  <span className="text-success flex items-center gap-1.5">Save ({activeRes.savedPct.toFixed(0)}%)<div className="w-2.5 h-2.5 rounded-sm bg-success"></div></span>
                </div>
                <div className="w-full h-4 sm:h-5 bg-base-300 rounded-full overflow-hidden flex">
                  <div style={{ width: `${activeRes.paidPct}%` }} className="h-full bg-primary transition-all duration-500 ease-out"></div>
                  <div style={{ width: `${activeRes.savedPct}%` }} className="h-full bg-success transition-all duration-500 ease-out"></div>
                </div>
              </div>
            </div>
          )}

          {/* The Retail Trap Warning */}
          {((mode === 'quick' && activeRes.hasStacked) || (mode === 'cart' && activeRes.hasStackedGlobal)) && activeRes.origTotal > 0 && (
            <div className="bg-warning/10 border border-warning/20 p-5 sm:p-6 rounded-2xl flex items-start gap-4 animate-in fade-in shadow-inner">
              <AlertOctagon size={24} className="text-warning shrink-0 mt-0.5" />
              <div className="flex flex-col gap-2">
                <h4 className="text-sm font-extrabold text-warning uppercase tracking-wide">The Retail Trap</h4>
                <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed pr-2">
                  Stores use stacked discounts to trick you. While it sounds like <strong>{activeRes.perceivedDiscount}% off</strong>, retail math applies them sequentially to shrinking subtotals. Your actual effective total discount is only <strong className="text-warning bg-warning/10 px-1.5 py-0.5 rounded">{formatPercent(activeRes.effectiveDiscount)}</strong>.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}