"use client";

import React, { useState } from "react";
import { 
  Calculator, 
  Copy, 
  CheckCircle2, 
  RotateCcw, 
  TrendingUp, 
  TrendingDown,
  Info,
  Percent,
  PieChart,
  Tag,
  Receipt
} from "lucide-react";

// --- Shared Premium Input Component ---
// Defined OUTSIDE to prevent focus loss. Uses soft inset shadows and glowing focus states.
const InlineInput = ({ value, onChange, placeholder, themeClass = "focus:border-primary focus:ring-primary/20 text-primary" }) => (
  <input
    type="number"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className={`w-[4.5rem] sm:w-24 md:w-32 h-12 sm:h-14 px-2 text-center bg-base-200/50 border-2 border-transparent rounded-2xl shadow-inner focus:ring-4 focus:bg-base-100 text-xl sm:text-2xl md:text-3xl font-black transition-all outline-none hide-arrows mx-2 ${themeClass}`}
  />
);

export default function PercentageCalculatorClient() {
  // --- State ---
  const [m1, setM1] = useState({ a: "", b: "" });
  const [m2, setM2] = useState({ a: "", b: "" });
  const [m3, setM3] = useState({ a: "", b: "" });
  const [m4, setM4] = useState({ a: "", b: "" }); // Increase (Tax/Tip)
  const [m5, setM5] = useState({ a: "", b: "" }); // Decrease (Discount)
  
  const [copied, setCopied] = useState({ 1: false, 2: false, 3: false, 4: false, 5: false });

  // --- Math Logic & Formatting ---
  const parse = (val) => {
    if (val === "" || val === "-") return null;
    const parsed = parseFloat(val);
    return isNaN(parsed) ? null : parsed;
  };

  const formatOutput = (num) => {
    if (num === null || !isFinite(num)) return "-";
    return parseFloat(num.toFixed(4)).toString();
  };

  // Mode 1: What is A % of B?
  const calcM1 = () => {
    const a = parse(m1.a);
    const b = parse(m1.b);
    if (a === null || b === null) return { result: "-", formula: "-", visual: 0 };
    const res = (a / 100) * b;
    return { 
      result: formatOutput(res), 
      formula: `(${a} / 100) × ${b} = ${formatOutput(res)}`,
      visual: Math.min(Math.max(a, 0), 100)
    };
  };

  // Mode 2: A is what % of B?
  const calcM2 = () => {
    const a = parse(m2.a);
    const b = parse(m2.b);
    if (a === null || b === null || b === 0) return { result: "-", formula: "-", visual: 0 };
    const res = (a / b) * 100;
    return { 
      result: formatOutput(res), 
      formula: `(${a} / ${b}) × 100 = ${formatOutput(res)}%`,
      visual: Math.min(Math.max(res, 0), 100)
    };
  };

  // Mode 3: Percentage change from A to B?
  const calcM3 = () => {
    const a = parse(m3.a);
    const b = parse(m3.b);
    if (a === null || b === null || a === 0) return { result: "-", diff: null, formula: "-" };
    const diff = b - a;
    const res = (diff / Math.abs(a)) * 100;
    return { 
      result: formatOutput(Math.abs(res)), 
      diff: diff,
      formula: `((${b} - ${a}) / |${a}|) × 100 = ${formatOutput(res)}%`
    };
  };

  // Mode 4: Increase A by B % (Tax/Tip)
  const calcM4 = () => {
    const a = parse(m4.a);
    const b = parse(m4.b);
    if (a === null || b === null) return { result: "-", increase: "-", formula: "-" };
    const increase = a * (b / 100);
    const res = a + increase;
    return {
      result: formatOutput(res),
      increase: formatOutput(increase),
      formula: `${a} + (${a} × ${b}/100) = ${formatOutput(res)}`
    };
  };

  // Mode 5: Decrease A by B % (Discount)
  const calcM5 = () => {
    const a = parse(m5.a);
    const b = parse(m5.b);
    if (a === null || b === null) return { result: "-", decrease: "-", formula: "-" };
    const decrease = a * (b / 100);
    const res = a - decrease;
    return {
      result: formatOutput(res),
      decrease: formatOutput(decrease),
      formula: `${a} - (${a} × ${b}/100) = ${formatOutput(res)}`
    };
  };

  const res1 = calcM1();
  const res2 = calcM2();
  const res3 = calcM3();
  const res4 = calcM4();
  const res5 = calcM5();

  // --- Handlers ---
  const handleClearAll = () => {
    setM1({ a: "", b: "" }); setM2({ a: "", b: "" }); setM3({ a: "", b: "" });
    setM4({ a: "", b: "" }); setM5({ a: "", b: "" });
  };

  const handleCopy = async (text, id) => {
    if (text === "-") return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied({ ...copied, [id]: true });
      setTimeout(() => setCopied({ ...copied, [id]: false }), 2000);
    } catch (err) {
      console.error("Failed to copy");
    }
  };

  return (
    <div className="max-w-5xl mx-auto glow-border bg-base-100 p-5 sm:p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-arrows::-webkit-outer-spin-button,
        .hide-arrows::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
        .hide-arrows { -moz-appearance: textfield; }
      `}} />

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12 border-b border-base-200 pb-8">
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="p-4 bg-primary/10 text-primary rounded-[1.25rem] shadow-sm shrink-0">
            <Calculator size={32} strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-foreground tracking-tight leading-tight">Percentage Calculator</h2>
            <p className="text-sm sm:text-base text-foreground/60 font-semibold mt-1">Interactive math & visual formulas</p>
          </div>
        </div>
        <button 
          onClick={handleClearAll}
          className="btn btn-sm sm:btn-md w-full sm:w-auto bg-base-200/50 text-foreground border-base-300 hover:border-error hover:text-error hover:bg-error/10 transition-colors rounded-xl font-bold shadow-sm"
        >
          <RotateCcw size={16} className="mr-1 sm:mr-2" /> Clear All
        </button>
      </div>

      <div className="space-y-8 sm:space-y-10">
        
        {/* MODE 1: Basic Percentage */}
        <div className="bg-base-100 p-6 sm:p-8 md:p-10 rounded-[2rem] border border-base-200 shadow-lg hover:shadow-xl relative overflow-hidden group transition-all duration-500">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-primary opacity-80 group-hover:opacity-100 transition-opacity"></div>
          
          <div className="flex items-center gap-3 mb-6 text-primary">
            <Percent size={20} strokeWidth={2.5} />
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/60">Basic Percentage</h3>
          </div>

          <div className="flex flex-wrap items-baseline gap-y-4 text-xl sm:text-3xl md:text-4xl font-extrabold text-foreground/80 leading-tight">
            <span>What is</span>
            <InlineInput value={m1.a} onChange={(val) => setM1({ ...m1, a: val })} placeholder="15" themeClass="focus:border-primary focus:ring-primary/20 text-primary" />
            <span>% of</span>
            <InlineInput value={m1.b} onChange={(val) => setM1({ ...m1, b: val })} placeholder="850" themeClass="focus:border-primary focus:ring-primary/20 text-primary" />
            <span>?</span>
          </div>

          <hr className="my-8 border-base-200" />

          <div className="flex flex-col md:flex-row justify-between gap-8 items-end">
            <div className="w-full md:w-1/2">
              <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block mb-2">Math Formula</span>
              <p className="font-mono text-sm sm:text-base text-foreground/70 bg-base-200/50 p-3 rounded-xl border border-base-300 shadow-inner">{res1.formula}</p>
              {/* Visual Data Bar */}
              <div className="w-full h-2 bg-base-200 rounded-full mt-4 overflow-hidden shadow-inner">
                <div className="h-full bg-primary transition-all duration-500 ease-out rounded-full" style={{ width: `${res1.visual}%` }}/>
              </div>
            </div>

            <div className="flex items-end gap-5 w-full md:w-auto justify-end">
              <div className="text-right">
                <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block mb-1">Result</span>
                <span className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tighter">{res1.result}</span>
              </div>
              <button 
                onClick={() => handleCopy(res1.result, 1)} disabled={res1.result === "-"}
                className={`p-4 rounded-2xl transition-all shadow-md disabled:opacity-30 ${copied[1] ? "bg-success text-white shadow-success/20" : "bg-base-200 text-foreground hover:bg-primary hover:text-white hover:-translate-y-1"}`}
              >
                {copied[1] ? <CheckCircle2 size={24} /> : <Copy size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* MODE 2: Proportion */}
        <div className="bg-base-100 p-6 sm:p-8 md:p-10 rounded-[2rem] border border-base-200 shadow-lg hover:shadow-xl relative overflow-hidden group transition-all duration-500">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-secondary opacity-80 group-hover:opacity-100 transition-opacity"></div>
          
          <div className="flex items-center gap-3 mb-6 text-secondary">
            <PieChart size={20} strokeWidth={2.5} />
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/60">Proportion / Ratio</h3>
          </div>

          <div className="flex flex-wrap items-baseline gap-y-4 text-xl sm:text-3xl md:text-4xl font-extrabold text-foreground/80 leading-tight">
            <InlineInput value={m2.a} onChange={(val) => setM2({ ...m2, a: val })} placeholder="127" themeClass="focus:border-secondary focus:ring-secondary/20 text-secondary" />
            <span>is what % of</span>
            <InlineInput value={m2.b} onChange={(val) => setM2({ ...m2, b: val })} placeholder="850" themeClass="focus:border-secondary focus:ring-secondary/20 text-secondary" />
            <span>?</span>
          </div>

          <hr className="my-8 border-base-200" />

          <div className="flex flex-col md:flex-row justify-between gap-8 items-end">
            <div className="w-full md:w-1/2">
              <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block mb-2">Math Formula</span>
              <p className="font-mono text-sm sm:text-base text-foreground/70 bg-base-200/50 p-3 rounded-xl border border-base-300 shadow-inner">{res2.formula}</p>
              <div className="w-full h-2 bg-base-200 rounded-full mt-4 overflow-hidden shadow-inner">
                <div className="h-full bg-secondary transition-all duration-500 ease-out rounded-full" style={{ width: `${res2.visual}%` }}/>
              </div>
            </div>

            <div className="flex items-end gap-5 w-full md:w-auto justify-end">
              <div className="text-right">
                <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block mb-1">Result</span>
                <span className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tighter">
                  {res2.result} {res2.result !== "-" && <span className="text-2xl sm:text-4xl text-foreground/40">%</span>}
                </span>
              </div>
              <button 
                onClick={() => handleCopy(`${res2.result}%`, 2)} disabled={res2.result === "-"}
                className={`p-4 rounded-2xl transition-all shadow-md disabled:opacity-30 ${copied[2] ? "bg-success text-white shadow-success/20" : "bg-base-200 text-foreground hover:bg-secondary hover:text-white hover:-translate-y-1"}`}
              >
                {copied[2] ? <CheckCircle2 size={24} /> : <Copy size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* MODE 4: Tax / Tip (Increase) */}
        <div className="bg-base-100 p-6 sm:p-8 md:p-10 rounded-[2rem] border border-base-200 shadow-lg hover:shadow-xl relative overflow-hidden group transition-all duration-500">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-success opacity-80 group-hover:opacity-100 transition-opacity"></div>
          
          <div className="flex items-center gap-3 mb-6 text-success">
            <Receipt size={20} strokeWidth={2.5} />
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/60">Add Tax or Tip (Increase)</h3>
          </div>

          <div className="flex flex-wrap items-baseline gap-y-4 text-xl sm:text-3xl md:text-4xl font-extrabold text-foreground/80 leading-tight">
            <span>Increase</span>
            <InlineInput value={m4.a} onChange={(val) => setM4({ ...m4, a: val })} placeholder="150" themeClass="focus:border-success focus:ring-success/20 text-success" />
            <span>by</span>
            <InlineInput value={m4.b} onChange={(val) => setM4({ ...m4, b: val })} placeholder="20" themeClass="focus:border-success focus:ring-success/20 text-success" />
            <span>%</span>
          </div>

          <hr className="my-8 border-base-200" />

          <div className="flex flex-col md:flex-row justify-between gap-8 items-end">
            <div className="w-full md:w-1/2">
              <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block mb-2">Math Formula</span>
              <p className="font-mono text-sm sm:text-base text-foreground/70 bg-base-200/50 p-3 rounded-xl border border-base-300 shadow-inner">{res4.formula}</p>
            </div>

            <div className="flex items-end gap-5 w-full md:w-auto justify-end">
              {res4.result !== "-" && (
                <div className="flex flex-col items-end pr-5 border-r-2 border-base-200 pb-1">
                  <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block mb-1">Added</span>
                  <span className="text-xl sm:text-2xl font-black text-success">+{res4.increase}</span>
                </div>
              )}
              <div className="text-right">
                <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block mb-1">Final Total</span>
                <span className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tighter">{res4.result}</span>
              </div>
              <button 
                onClick={() => handleCopy(res4.result, 4)} disabled={res4.result === "-"}
                className={`p-4 rounded-2xl transition-all shadow-md disabled:opacity-30 ${copied[4] ? "bg-success text-white shadow-success/20" : "bg-base-200 text-foreground hover:bg-success hover:text-white hover:-translate-y-1"}`}
              >
                {copied[4] ? <CheckCircle2 size={24} /> : <Copy size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* MODE 5: Discount (Decrease) */}
        <div className="bg-base-100 p-6 sm:p-8 md:p-10 rounded-[2rem] border border-base-200 shadow-lg hover:shadow-xl relative overflow-hidden group transition-all duration-500">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-accent opacity-80 group-hover:opacity-100 transition-opacity"></div>
          
          <div className="flex items-center gap-3 mb-6 text-accent">
            <Tag size={20} strokeWidth={2.5} />
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/60">Shopping Discount (Decrease)</h3>
          </div>

          <div className="flex flex-wrap items-baseline gap-y-4 text-xl sm:text-3xl md:text-4xl font-extrabold text-foreground/80 leading-tight">
            <span>Decrease</span>
            <InlineInput value={m5.a} onChange={(val) => setM5({ ...m5, a: val })} placeholder="200" themeClass="focus:border-accent focus:ring-accent/20 text-accent" />
            <span>by</span>
            <InlineInput value={m5.b} onChange={(val) => setM5({ ...m5, b: val })} placeholder="15" themeClass="focus:border-accent focus:ring-accent/20 text-accent" />
            <span>%</span>
          </div>

          <hr className="my-8 border-base-200" />

          <div className="flex flex-col md:flex-row justify-between gap-8 items-end">
            <div className="w-full md:w-1/2">
              <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block mb-2">Math Formula</span>
              <p className="font-mono text-sm sm:text-base text-foreground/70 bg-base-200/50 p-3 rounded-xl border border-base-300 shadow-inner">{res5.formula}</p>
            </div>

            <div className="flex items-end gap-5 w-full md:w-auto justify-end">
              {res5.result !== "-" && (
                <div className="flex flex-col items-end pr-5 border-r-2 border-base-200 pb-1">
                  <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block mb-1">Saved</span>
                  <span className="text-xl sm:text-2xl font-black text-accent">-{res5.decrease}</span>
                </div>
              )}
              <div className="text-right">
                <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block mb-1">Final Price</span>
                <span className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tighter">{res5.result}</span>
              </div>
              <button 
                onClick={() => handleCopy(res5.result, 5)} disabled={res5.result === "-"}
                className={`p-4 rounded-2xl transition-all shadow-md disabled:opacity-30 ${copied[5] ? "bg-success text-white shadow-success/20" : "bg-base-200 text-foreground hover:bg-accent hover:text-white hover:-translate-y-1"}`}
              >
                {copied[5] ? <CheckCircle2 size={24} /> : <Copy size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* MODE 3: Difference */}
        <div className="bg-base-100 p-6 sm:p-8 md:p-10 rounded-[2rem] border border-base-200 shadow-lg hover:shadow-xl relative overflow-hidden group transition-all duration-500">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-foreground/30 group-hover:bg-foreground/60 transition-colors"></div>
          
          <div className="flex items-center gap-3 mb-6 text-foreground/60">
            <TrendingUp size={20} strokeWidth={2.5} />
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/60">Percentage Change (Difference)</h3>
          </div>

          <div className="flex flex-wrap items-baseline gap-y-4 text-xl sm:text-3xl md:text-4xl font-extrabold text-foreground/80 leading-tight">
            <span>% change from</span>
            <InlineInput value={m3.a} onChange={(val) => setM3({ ...m3, a: val })} placeholder="50" themeClass="focus:border-foreground/50 focus:ring-foreground/10 text-foreground" />
            <span>to</span>
            <InlineInput value={m3.b} onChange={(val) => setM3({ ...m3, b: val })} placeholder="75" themeClass="focus:border-foreground/50 focus:ring-foreground/10 text-foreground" />
            <span>?</span>
          </div>

          <hr className="my-8 border-base-200" />

          <div className="flex flex-col md:flex-row justify-between gap-8 items-end">
            <div className="w-full md:w-1/2">
              <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block mb-2">Math Formula</span>
              <p className="font-mono text-sm sm:text-base text-foreground/70 bg-base-200/50 p-3 rounded-xl border border-base-300 shadow-inner">{res3.formula}</p>
            </div>

            <div className="flex items-end gap-5 w-full md:w-auto justify-end">
              {res3.result !== "-" && res3.diff !== 0 && (
                <div className={`flex flex-col items-end pr-5 border-r-2 border-base-200 pb-1 ${res3.diff > 0 ? "text-success" : "text-error"}`}>
                  <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block mb-1">Direction</span>
                  <div className="flex items-center gap-1.5 text-lg font-bold">
                    {res3.diff > 0 ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                    {res3.diff > 0 ? "Increase" : "Decrease"}
                  </div>
                </div>
              )}
              
              <div className="text-right">
                <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block mb-1">Result</span>
                <span className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tighter">
                  {res3.result} {res3.result !== "-" && <span className="text-2xl sm:text-4xl text-foreground/40">%</span>}
                </span>
              </div>
              <button 
                onClick={() => handleCopy(`${res3.result}% ${res3.diff > 0 ? 'Increase' : res3.diff < 0 ? 'Decrease' : 'No Change'}`, 3)}
                disabled={res3.result === "-"}
                className={`p-4 rounded-2xl transition-all shadow-md disabled:opacity-30 ${copied[3] ? "bg-success text-white shadow-success/20" : "bg-base-200 text-foreground hover:bg-foreground hover:text-base-100 hover:-translate-y-1"}`}
              >
                {copied[3] ? <CheckCircle2 size={24} /> : <Copy size={24} />}
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}