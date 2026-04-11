"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import {
  CreditCard,
  Plus,
  Trash2,
  Edit2,
  Download,
  AlertOctagon,
  TrendingDown,
  Activity,
  CheckCircle2,
  Calendar,
  Tag,
  Zap,
  Flame,
  Settings2
} from "lucide-react";

// --- Constants & Config ---
const CYCLES = ["Weekly", "Monthly", "Quarterly", "Yearly"];
const CATEGORIES = [
  "Entertainment",
  "Software/SaaS",
  "Utilities",
  "Fitness",
  "Education",
  "Other"
];

const PRESETS = [
  { name: "Netflix", cost: 15.49, cycle: "Monthly", category: "Entertainment" },
  { name: "Spotify", cost: 10.99, cycle: "Monthly", category: "Entertainment" },
  { name: "Amazon Prime", cost: 139.00, cycle: "Yearly", category: "Utilities" },
  { name: "Gym Membership", cost: 49.99, cycle: "Monthly", category: "Fitness" }
];

const CATEGORY_COLORS = {
  "Entertainment": "#8B5CF6", // Violet
  "Software/SaaS": "#3B82F6", // Blue
  "Utilities": "#F59E0B",     // Amber
  "Fitness": "#10B981",       // Emerald
  "Education": "#EC4899",     // Pink
  "Other": "#6B7280"          // Gray
};

// --- Helper Functions ---
const formatCurrency = (amount, symbol) => {
  return `${symbol}${parseFloat(amount || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const getYearlyCost = (cost, cycle) => {
  const numCost = parseFloat(cost) || 0;
  switch (cycle) {
    case "Weekly": return numCost * 52;
    case "Monthly": return numCost * 12;
    case "Quarterly": return numCost * 4;
    case "Yearly": return numCost;
    default: return 0;
  }
};

const getMonthlyCost = (cost, cycle) => {
  const yearly = getYearlyCost(cost, cycle);
  return yearly / 12;
};

export default function SubscriptionTrackerClient() {
  const [isMounted, setIsMounted] = useState(false);
  const [subs, setSubs] = useState([]);
  
  // Global Settings
  const [currency, setCurrency] = useState("$");

  // Form State
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [cost, setCost] = useState("");
  const [cycle, setCycle] = useState("Monthly");
  const [category, setCategory] = useState("Software/SaaS");

  // Reality Check Settings
  const [oppYears, setOppYears] = useState(10);
  const [oppRate, setOppRate] = useState(0.08); // 8% default

  // Load from LocalStorage
  useEffect(() => {
    const savedSubs = localStorage.getItem("subscription_tracker_data");
    const savedCurrency = localStorage.getItem("subscription_tracker_currency");
    if (savedSubs) {
      try { setSubs(JSON.parse(savedSubs)); } catch (e) { console.error(e); }
    }
    if (savedCurrency) setCurrency(savedCurrency);
    setIsMounted(true);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("subscription_tracker_data", JSON.stringify(subs));
      localStorage.setItem("subscription_tracker_currency", currency);
    }
  }, [subs, currency, isMounted]);

  // --- Handlers ---
  const handleApplyPreset = (preset) => {
    setName(preset.name);
    setCost(preset.cost.toString());
    setCycle(preset.cycle);
    setCategory(preset.category);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !cost || isNaN(cost) || parseFloat(cost) <= 0) return;

    if (editingId) {
      setSubs(subs.map(s => s.id === editingId ? { id: editingId, name, cost: parseFloat(cost), cycle, category } : s));
      setEditingId(null);
    } else {
      setSubs([{ id: Date.now().toString(), name, cost: parseFloat(cost), cycle, category }, ...subs]);
    }
    
    setName(""); setCost(""); setCycle("Monthly"); setCategory("Software/SaaS");
  };

  const handleEdit = (sub) => {
    setEditingId(sub.id);
    setName(sub.name); setCost(sub.cost.toString()); setCycle(sub.cycle); setCategory(sub.category);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => setSubs(subs.filter(s => s.id !== id));
  
  const handleClearAll = () => {
    if (window.confirm("Delete all subscriptions? This cannot be undone.")) setSubs([]);
  };

  const handleExportCSV = () => {
    const headers = ["Service Name", `Cost (${currency})`, "Billing Cycle", "Category", `Monthly Equivalent (${currency})`, `Yearly Equivalent (${currency})`];
    const rows = subs.map(s => [
      `"${s.name}"`, s.cost, s.cycle, s.category, 
      getMonthlyCost(s.cost, s.cycle).toFixed(2), getYearlyCost(s.cost, s.cycle).toFixed(2)
    ]);
    const csvContent = [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "subscriptions_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- Calculations & Auto-Sorting ---
  const { totalMonthly, totalYearly, opportunityCost, chartData, biggestDrain, sortedSubs } = useMemo(() => {
    let monthly = 0; let yearly = 0; const catMap = {};

    subs.forEach(s => {
      const y = getYearlyCost(s.cost, s.cycle);
      const m = getMonthlyCost(s.cost, s.cycle);
      yearly += y; monthly += m;
      catMap[s.category] = (catMap[s.category] || 0) + y;
    });

    // Auto-sort subscriptions by highest yearly cost
    const sorted = [...subs].sort((a, b) => getYearlyCost(b.cost, b.cycle) - getYearlyCost(a.cost, a.cycle));
    const topExpense = sorted.length > 0 ? sorted[0] : null;

    // FV of Annuity formula
    const oppCost = yearly > 0 ? yearly * ((Math.pow(1 + oppRate, oppYears) - 1) / oppRate) : 0;

    const chart = Object.keys(catMap).map(key => ({ name: key, value: catMap[key] })).sort((a, b) => b.value - a.value);

    return { 
      totalMonthly: monthly, 
      totalYearly: yearly, 
      opportunityCost: oppCost, 
      chartData: chart,
      biggestDrain: topExpense,
      sortedSubs: sorted
    };
  }, [subs, oppYears, oppRate]);

  if (!isMounted) return null;

  return (
    <div className="max-w-7xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-10 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 mb-8 sm:mb-10 border-b border-base-200 pb-6 sm:pb-8">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-3 sm:p-4 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm shrink-0">
            <Activity size={28} className="sm:w-8 sm:h-8"/>
          </div>
          <div>
            <h2 className="text-xl sm:text-3xl font-extrabold text-foreground tracking-tight leading-tight">Subscription Burn Tracker</h2>
            <p className="text-[10px] sm:text-xs text-foreground/60 font-medium mt-1">Audit recurring expenses and reveal your true cash flow.</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Currency Selector */}
          <select 
            value={currency} 
            onChange={(e) => setCurrency(e.target.value)}
            className="bg-base-200 text-foreground border border-base-300 rounded-xl px-3 py-2 text-sm font-bold outline-none focus:border-primary shadow-sm cursor-pointer"
          >
            <option value="$">USD ($)</option>
            <option value="£">GBP (£)</option>
            <option value="€">EUR (€)</option>
            <option value="₹">INR (₹)</option>
            <option value="A$">AUD (A$)</option>
            <option value="C$">CAD (C$)</option>
          </select>

          <button onClick={handleExportCSV} disabled={subs.length === 0} className="flex-1 md:flex-none btn btn-sm sm:btn-md bg-base-200 hover:bg-base-300 text-foreground border-none rounded-xl disabled:opacity-50 flex items-center justify-center gap-2">
            <Download size={16} /> <span className="hidden sm:inline">Export CSV</span><span className="sm:hidden">Export</span>
          </button>
          <button onClick={handleClearAll} disabled={subs.length === 0} className="flex-1 md:flex-none btn btn-sm sm:btn-md bg-error/10 hover:bg-error hover:text-white text-error border-none rounded-xl disabled:opacity-50 flex items-center justify-center gap-2 transition-colors">
            <Trash2 size={16} /> <span className="hidden sm:inline">Clear All</span><span className="sm:hidden">Clear</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* --- LEFT PANE: INPUT FORM & LIST --- */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          
          {/* Input Form Area */}
          <div className="bg-base-200/40 p-4 sm:p-7 rounded-[1.5rem] border border-base-300 shadow-sm flex flex-col gap-6">
            
            {/* Quick Add Presets */}
            <div className="flex flex-col gap-2.5">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/50 flex items-center gap-1.5">
                <Zap size={14} className="text-warning"/> Quick Add Presets
              </span>
              <div className="flex flex-wrap gap-2">
                {PRESETS.map(p => (
                  <button 
                    key={p.name} 
                    onClick={() => handleApplyPreset(p)}
                    className="text-[10px] sm:text-xs font-bold bg-base-100 border border-base-300 hover:border-primary hover:bg-primary/5 px-3 py-1.5 rounded-lg transition-all text-foreground/80 hover:text-primary shadow-sm"
                  >
                    + {p.name}
                  </button>
                ))}
              </div>
            </div>

            {/* The Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 pt-4 border-t border-base-300/50">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/70">Service Name</label>
                  <div className="relative">
                    <CreditCard size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/40" />
                    <input 
                      type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Netflix, Adobe"
                      className="w-full bg-base-100 border border-base-300 rounded-xl py-3.5 pl-11 pr-4 text-sm font-bold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-inner"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/70">Cost</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/50 font-bold">{currency}</span>
                    <input 
                      type="number" min="0.01" step="0.01" required value={cost} onChange={(e) => setCost(e.target.value)} placeholder="15.99"
                      className="w-full bg-base-100 border border-base-300 rounded-xl py-3.5 pl-8 pr-4 text-sm font-bold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-inner"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/70">Billing Cycle</label>
                  <div className="relative">
                    <Calendar size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/40" />
                    <select 
                      value={cycle} onChange={(e) => setCycle(e.target.value)}
                      className="w-full bg-base-100 border border-base-300 rounded-xl py-3.5 pl-10 pr-4 text-sm font-bold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer shadow-inner"
                    >
                      {CYCLES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/70">Category</label>
                  <div className="relative">
                    <Tag size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/40" />
                    <select 
                      value={category} onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-base-100 border border-base-300 rounded-xl py-3.5 pl-10 pr-4 text-sm font-bold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer shadow-inner"
                    >
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <button type="submit" className={`btn w-full font-bold text-sm sm:text-base py-3 sm:py-4 h-auto rounded-xl transition-all border-none ${editingId ? 'bg-secondary text-white hover:bg-secondary/90 shadow-secondary/20' : 'bg-primary text-white hover:bg-primary/90 shadow-primary/20'} shadow-xl flex items-center justify-center gap-2 mt-2`}>
                {editingId ? <CheckCircle2 size={20} /> : <Plus size={20} />}
                {editingId ? "Update Subscription" : "Add Subscription"}
              </button>
            </form>
          </div>

          {/* Active Subscriptions List (Auto-Sorted) */}
          <div className="flex flex-col gap-4">
            <h3 className="text-base sm:text-lg font-extrabold text-foreground flex items-center gap-2 pl-1">
              Active Subscriptions 
              <span className="bg-base-200 text-primary text-xs px-2.5 py-1 rounded-full">{subs.length}</span>
              {subs.length > 1 && <span className="text-[10px] font-normal text-foreground/50 ml-auto hidden sm:block">Sorted by highest yearly cost</span>}
            </h3>
            
            {subs.length === 0 ? (
              <div className="bg-base-200/30 border-2 border-dashed border-base-300 rounded-[1.5rem] py-16 flex flex-col items-center justify-center text-foreground/50 text-center px-4">
                <CreditCard size={40} className="mb-4 opacity-40 text-primary" />
                <p className="font-bold text-sm sm:text-base text-foreground/70">No subscriptions added yet.</p>
                <p className="text-xs mt-1.5 max-w-xs leading-relaxed">Add your first subscription above or click a preset to start tracking your burn rate.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3 lg:max-h-[600px] overflow-y-auto pr-1 custom-scrollbar">
                {sortedSubs.map((sub, index) => (
                  <div key={sub.id} className="group bg-base-100 border border-base-200 shadow-sm p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300 hover:border-primary/30 hover:shadow-md transition-all relative overflow-hidden">
                    
                    {/* Rank Number Badge */}
                    <div className="absolute top-0 left-0 bg-base-200 text-foreground/40 text-[9px] font-black px-2 py-0.5 rounded-br-lg z-10">
                      #{index + 1}
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto overflow-hidden mt-2 sm:mt-0">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white shrink-0 shadow-inner" style={{ backgroundColor: CATEGORY_COLORS[sub.category] || CATEGORY_COLORS["Other"] }}>
                        <span className="font-bold text-sm sm:text-base">{sub.name.charAt(0).toUpperCase()}</span>
                      </div>
                      <div className="flex flex-col min-w-0 flex-1">
                        <span className="font-bold text-foreground text-sm sm:text-base leading-tight truncate pr-2">{sub.name}</span>
                        <span className="text-[10px] sm:text-xs text-foreground/60 font-medium flex items-center gap-1.5 mt-1">
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: CATEGORY_COLORS[sub.category] || CATEGORY_COLORS["Other"] }}></span>
                          <span className="truncate">{sub.category}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6 w-full sm:w-auto border-t sm:border-none border-base-200 pt-3 sm:pt-0 shrink-0">
                      <div className="flex flex-col items-start sm:items-end">
                        <span className="font-black text-foreground text-base sm:text-lg leading-tight">{formatCurrency(sub.cost, currency)}</span>
                        <span className="text-[9px] sm:text-[10px] uppercase font-bold text-foreground/50 bg-base-200 px-2 py-0.5 rounded-md mt-1">
                          per {sub.cycle.replace('ly', '').toLowerCase()}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => handleEdit(sub)} className="p-2 sm:p-2.5 text-foreground/40 hover:text-primary hover:bg-primary/10 rounded-xl transition-colors" title="Edit">
                          <Edit2 size={16} />
                        </button>
                        <button onClick={() => handleDelete(sub.id)} className="p-2 sm:p-2.5 text-foreground/40 hover:text-error hover:bg-error/10 rounded-xl transition-colors" title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* --- RIGHT PANE: LIVE DASHBOARD --- */}
        <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-8 h-fit">
          
          <div className="bg-[#0F172A] rounded-[1.5rem] sm:rounded-[2rem] border border-gray-800 shadow-2xl p-6 sm:p-8 flex flex-col relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute right-0 top-0 w-32 h-32 bg-error/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
            
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2 mb-2 sm:mb-3">
              <TrendingDown size={16} className="text-error" /> Total Monthly Burn
            </span>
            <span className="text-5xl sm:text-6xl font-black text-white tracking-tighter break-all">
              {formatCurrency(totalMonthly, currency)}
            </span>
            
            <div className="mt-6 pt-6 border-t border-gray-800 flex justify-between items-end">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-1">Annual Run-Rate</span>
                <span className="text-2xl font-bold text-gray-200">{formatCurrency(totalYearly, currency)}</span>
              </div>
              <Activity size={24} className="text-gray-700 mb-1"/>
            </div>

            {/* Biggest Drain Insight */}
            {biggestDrain && (
              <div className="mt-5 bg-gray-800/50 border border-gray-700 p-3 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="bg-rose-500/20 p-1.5 rounded-lg text-rose-400 shrink-0">
                    <Flame size={14} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold uppercase text-gray-400 tracking-wider">Biggest Drain</span>
                    <span className="text-xs font-bold text-gray-200 truncate max-w-[120px]">{biggestDrain.name}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-xs font-black text-rose-400">{formatCurrency(getYearlyCost(biggestDrain.cost, biggestDrain.cycle), currency)}<span className="text-[9px] font-medium text-gray-500">/yr</span></span>
                  <span className="text-[9px] font-bold text-gray-500 mt-0.5">{((getYearlyCost(biggestDrain.cost, biggestDrain.cycle) / totalYearly) * 100).toFixed(0)}% of total burn</span>
                </div>
              </div>
            )}
          </div>

          {/* Recharts Visual Breakdown */}
          {subs.length > 0 && (
            <div className="bg-base-200/40 p-5 sm:p-6 rounded-[1.5rem] sm:rounded-[2rem] border border-base-300 shadow-sm flex flex-col">
              <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/70 mb-4 text-center">
                Yearly Spending by Category
              </h3>
              <div className="h-[250px] sm:h-[280px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={95}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.name] || CATEGORY_COLORS["Other"]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => formatCurrency(value, currency)}
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', fontWeight: 'bold' }}
                      itemStyle={{ color: '#1f2937' }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: '600' }}/>
                  </PieChart>
                </ResponsiveContainer>
                {/* Center text overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-6">
                  <span className="text-[9px] uppercase font-bold text-foreground/50 tracking-widest mb-0.5">Total</span>
                  <span className="text-lg sm:text-xl font-black text-foreground leading-none">{formatCurrency(totalYearly, currency)}</span>
                </div>
              </div>
            </div>
          )}

          {/* The Reality Check Engine (Interactive Pro Feature) */}
          <div className="bg-primary/10 border border-primary/20 p-5 sm:p-7 rounded-[1.5rem] sm:rounded-[2rem] flex flex-col gap-4 shadow-inner relative overflow-hidden">
            <div className="flex items-center justify-between z-10">
              <h4 className="text-xs sm:text-sm font-bold text-primary flex items-center gap-2 uppercase tracking-wider">
                <AlertOctagon size={16} /> Reality Check
              </h4>
              <Settings2 size={16} className="text-primary/40"/>
            </div>
            
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed z-10">
              If you invested this yearly cost into the stock market instead, here is what you would have:
            </p>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mt-2 z-10">
              <div className="flex flex-col w-full sm:w-auto">
                <label className="text-[9px] font-bold uppercase text-foreground/50 mb-1 ml-1">Timeframe</label>
                <select 
                  value={oppYears} onChange={(e) => setOppYears(Number(e.target.value))}
                  className="bg-base-100 border border-primary/20 rounded-xl py-2 px-3 text-xs font-bold text-primary outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer shadow-sm w-full"
                >
                  <option value={5}>5 Years</option>
                  <option value={10}>10 Years</option>
                  <option value={20}>20 Years</option>
                  <option value={30}>30 Years</option>
                </select>
              </div>
              <div className="flex flex-col w-full sm:w-auto">
                <label className="text-[9px] font-bold uppercase text-foreground/50 mb-1 ml-1">Est. Return</label>
                <select 
                  value={oppRate} onChange={(e) => setOppRate(Number(e.target.value))}
                  className="bg-base-100 border border-primary/20 rounded-xl py-2 px-3 text-xs font-bold text-primary outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer shadow-sm w-full"
                >
                  <option value={0.05}>5% (Conservative)</option>
                  <option value={0.08}>8% (S&P 500 Avg)</option>
                  <option value={0.10}>10% (Aggressive)</option>
                </select>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-primary/10 z-10">
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary/70 block mb-1">Opportunity Cost</span>
              <span className="text-3xl sm:text-4xl font-black text-primary break-all tracking-tighter">
                {formatCurrency(opportunityCost, currency)}
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}