"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { 
  Copy, 
  CheckCircle2, 
  RefreshCw, 
  ShieldCheck, 
  History, 
  Settings2, 
  AlertTriangle,
  Clock,
  Type,
  Binary
} from "lucide-react";

// --- Wordlist for Memorable Mode ---
const WORD_LIST = [
  "apple", "breeze", "cloud", "dance", "eagle", "flame", "ghost", "heart", "image", "juice",
  "knife", "lemon", "magic", "ninja", "ocean", "piano", "queen", "river", "snake", "train",
  "union", "voice", "water", "xenon", "yacht", "zebra", "brave", "crisp", "drive", "earth",
  "front", "grand", "house", "ideal", "jelly", "karma", "light", "mouse", "night", "orbit",
  "pulse", "quiet", "realm", "stone", "trust", "urban", "vivid", "world", "youth", "zesty",
  "alien", "brick", "charm", "draft", "exact", "frost", "globe", "habit", "index", "jumbo",
  "knock", "lunar", "metal", "noble", "oasis", "pearl", "quest", "robot", "smart", "tiger",
  "unity", "value", "wheat", "yield", "zeal", "acorn", "blade", "cabin", "delta", "ember",
  "fairy", "giant", "honey", "ivory", "joker", "koala", "laser", "mango", "novel", "opera",
  "panda", "quirk", "radar", "solar", "token", "ultra", "venus", "wagon", "x-ray", "zonal"
];

export default function PasswordGeneratorClient() {
  // --- State ---
  const [mode, setMode] = useState("random"); // 'random' or 'memorable'
  
  // Random Mode State
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);

  // Memorable Mode State
  const [wordCount, setWordCount] = useState(4);
  const [separator, setSeparator] = useState("-");
  const [capitalizeWords, setCapitalizeWords] = useState(false);

  // UI State
  const [history, setHistory] = useState([]);
  const [isCopied, setIsCopied] = useState(false);
  const [copiedHistoryIndex, setCopiedHistoryIndex] = useState(null);
  
  const isInitialMount = useRef(true);

  // --- Constants ---
  const CHAR_SETS = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+~|}{[]:;?><,./-=",
  };
  const AMBIGUOUS_CHARS = /[il1Lo0O]/g;

  // --- Logic: Cryptographic Generation ---
  const getCryptoRandomInt = (max) => {
    const randomBuffer = new Uint32Array(1);
    window.crypto.getRandomValues(randomBuffer);
    return randomBuffer[0] % max;
  };

  const generatePassword = useCallback(() => {
    let newPassword = "";

    if (mode === "random") {
      let pool = "";
      if (options.uppercase) pool += CHAR_SETS.uppercase;
      if (options.lowercase) pool += CHAR_SETS.lowercase;
      if (options.numbers) pool += CHAR_SETS.numbers;
      if (options.symbols) pool += CHAR_SETS.symbols;

      if (excludeAmbiguous) pool = pool.replace(AMBIGUOUS_CHARS, "");

      if (pool.length === 0) {
        pool = CHAR_SETS.lowercase;
        setOptions(prev => ({ ...prev, lowercase: true }));
      }

      for (let i = 0; i < length; i++) {
        newPassword += pool[getCryptoRandomInt(pool.length)];
      }
    } else {
      // Memorable Mode
      const words = [];
      for (let i = 0; i < wordCount; i++) {
        let word = WORD_LIST[getCryptoRandomInt(WORD_LIST.length)];
        if (capitalizeWords) {
          word = word.charAt(0).toUpperCase() + word.slice(1);
        }
        words.push(word);
      }
      newPassword = words.join(separator);
    }

    setPassword(newPassword);
    
    // Update History
    setHistory((prev) => {
      const filtered = prev.filter(p => p !== newPassword);
      return [newPassword, ...filtered].slice(0, 5);
    });
  }, [length, options, excludeAmbiguous, mode, wordCount, separator, capitalizeWords]);

  // Auto-generate on parameter change
  useEffect(() => {
    if (isInitialMount.current) {
      generatePassword();
      isInitialMount.current = false;
      return;
    }
    const timer = setTimeout(() => generatePassword(), 150);
    return () => clearTimeout(timer);
  }, [length, options, excludeAmbiguous, mode, wordCount, separator, capitalizeWords, generatePassword]);

  const handleOptionToggle = (key) => {
    setOptions((prev) => {
      const nextOptions = { ...prev, [key]: !prev[key] };
      if (Object.values(nextOptions).filter(Boolean).length === 0) return prev;
      return nextOptions;
    });
  };

  // --- Logic: Advanced Strength & Time to Crack ---
  const calculateTimeToCrack = () => {
    let combinations = 0;
    
    if (mode === "random") {
      let poolSize = 0;
      if (options.uppercase) poolSize += 26;
      if (options.lowercase) poolSize += 26;
      if (options.numbers) poolSize += 10;
      if (options.symbols) poolSize += 28;
      if (excludeAmbiguous) poolSize -= 7; 
      combinations = Math.pow(poolSize || 1, length);
    } else {
      // Memorable mode combinations = (Wordlist Size)^WordCount
      combinations = Math.pow(WORD_LIST.length, wordCount);
    }

    // Assume a fast offline attack: 100 Billion guesses per second
    const guessesPerSecond = 100000000000; 
    const seconds = combinations / guessesPerSecond / 2; // Divide by 2 for average time

    if (seconds < 1) return { time: "Instantly", color: "text-rose-500", bg: "bg-rose-500", score: 1 };
    if (seconds < 3600) return { time: "Minutes", color: "text-rose-500", bg: "bg-rose-500", score: 1 };
    if (seconds < 86400 * 30) return { time: "Days", color: "text-amber-500", bg: "bg-amber-500", score: 2 };
    if (seconds < 31536000 * 10) return { time: "A Few Years", color: "text-yellow-500", bg: "bg-yellow-500", score: 3 };
    if (seconds < 31536000 * 1000) return { time: "Centuries", color: "text-emerald-500", bg: "bg-emerald-500", score: 4 };
    return { time: "Millions of Years", color: "text-emerald-500", bg: "bg-emerald-500", score: 4 };
  };

  const security = calculateTimeToCrack();

  // --- Handlers: Copy & Syntax Highlighting ---
  const handleCopy = async (text, isHistory = false, index = null) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      if (isHistory) {
        setCopiedHistoryIndex(index);
        setTimeout(() => setCopiedHistoryIndex(null), 2000);
      } else {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      }
    } catch (err) {
      console.error("Failed to copy");
    }
  };

  // Syntax Highlighter for the Password Output
  const renderHighlightedPassword = () => {
    return password.split('').map((char, i) => {
      if (/[0-9]/.test(char)) return <span key={i} className="text-[#38BDF8]">{char}</span>; // Blue for Numbers
      if (/[^a-zA-Z0-9]/.test(char)) return <span key={i} className="text-[#F59E0B]">{char}</span>; // Amber for Symbols/Separators
      return <span key={i} className="text-gray-100">{char}</span>; // White for Letters
    });
  };

  return (
    <div className="max-w-2xl mx-auto glow-border bg-base-100 p-4 sm:p-8 rounded-[2rem] shadow-2xl border border-base-200/60">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 text-primary rounded-xl">
            <ShieldCheck size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-foreground tracking-tight">Password Engine Pro</h2>
            <p className="text-sm text-foreground/60 font-medium">100% Secure Client-Side Generation</p>
          </div>
        </div>

        {/* Mode Toggle */}
        <div className="flex bg-base-200 rounded-lg p-1 w-full sm:w-auto">
          <button 
            onClick={() => setMode("random")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 text-xs font-bold rounded-md transition-all ${mode === "random" ? "bg-base-100 text-primary shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
          >
            <Binary size={14} /> Random
          </button>
          <button 
            onClick={() => setMode("memorable")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 text-xs font-bold rounded-md transition-all ${mode === "memorable" ? "bg-base-100 text-primary shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
          >
            <Type size={14} /> Memorable
          </button>
        </div>
      </div>

      {/* Main Password Output Box */}
      <div className="relative bg-[#0F172A] rounded-2xl p-6 sm:p-8 mb-6 border border-gray-800 shadow-2xl group overflow-hidden">
        {/* Subtle background glow based on strength */}
        <div className={`absolute -inset-10 opacity-10 blur-3xl rounded-full ${security.bg} transition-all duration-1000`}></div>
        
        <div className="pr-14 break-all relative z-10 text-center sm:text-left">
          <span className="font-mono text-3xl sm:text-4xl font-bold tracking-wider leading-tight">
            {password ? renderHighlightedPassword() : <span className="text-gray-600">Generating...</span>}
          </span>
        </div>
        
        <button 
          onClick={() => handleCopy(password)}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-gray-800/80 hover:bg-gray-700 text-gray-300 hover:text-white rounded-xl transition-all active:scale-95 backdrop-blur-sm z-10"
          title="Copy Password"
        >
          {isCopied ? <CheckCircle2 size={24} className="text-emerald-400" /> : <Copy size={24} />}
        </button>
      </div>

      {/* Time to Crack Estimator */}
      <div className="mb-8 bg-base-200/50 p-4 rounded-xl border border-base-300 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg bg-base-100 border border-base-300 ${security.color}`}>
            <Clock size={20} />
          </div>
          <div>
            <span className="text-[10px] font-bold text-foreground/50 uppercase tracking-wider block mb-0.5">Est. Time to Crack</span>
            <span className={`text-sm font-bold ${security.color}`}>{security.time}</span>
          </div>
        </div>
        <div className="flex gap-1.5 h-2 w-24">
          {[1, 2, 3, 4].map((level) => (
            <div key={level} className={`flex-1 rounded-full transition-all duration-500 ${level <= security.score ? security.bg : "bg-base-300"}`} />
          ))}
        </div>
      </div>

      {/* Controls Container */}
      <div className="bg-base-200/30 p-5 sm:p-6 rounded-2xl border border-base-300/50 space-y-6 mb-8">
        
        {mode === "random" ? (
          /* --- RANDOM MODE CONTROLS --- */
          <>
            {/* Length Slider */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="text-sm font-bold text-foreground">Password Length</label>
                <div className="flex gap-2">
                  <button onClick={() => setLength(12)} className="badge badge-outline badge-sm hover:bg-primary hover:text-white font-bold cursor-pointer transition-colors hidden sm:inline-flex">12</button>
                  <button onClick={() => setLength(16)} className="badge badge-outline badge-sm hover:bg-primary hover:text-white font-bold cursor-pointer transition-colors hidden sm:inline-flex">16</button>
                  <button onClick={() => setLength(32)} className="badge badge-outline badge-sm hover:bg-primary hover:text-white font-bold cursor-pointer transition-colors hidden sm:inline-flex">32</button>
                  <input 
                    type="number" min="6" max="128" value={length}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      if (!isNaN(val)) setLength(Math.min(Math.max(val, 6), 128));
                    }}
                    className="input input-sm w-16 text-center font-mono font-bold bg-base-100 border-base-300 focus:border-primary focus:ring-0 text-foreground rounded-lg ml-1"
                  />
                </div>
              </div>
              <input 
                type="range" min="6" max="128" value={length} onChange={(e) => setLength(parseInt(e.target.value))}
                className="w-full accent-primary h-2 bg-base-300 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div className="w-full h-px bg-base-300"></div>

            {/* Character Toggles */}
            <div>
              <label className="text-sm font-bold text-foreground block mb-4">Characters Used</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'uppercase', label: 'Uppercase (A-Z)' },
                  { id: 'lowercase', label: 'Lowercase (a-z)' },
                  { id: 'numbers', label: 'Numbers (0-9)', color: 'text-[#38BDF8]' },
                  { id: 'symbols', label: 'Symbols (!@#$)', color: 'text-[#F59E0B]' }
                ].map((opt) => (
                  <label key={opt.id} className="flex items-center justify-between cursor-pointer p-3 bg-base-100 rounded-xl border border-base-200 hover:border-primary/30 transition-colors">
                    <span className="text-sm font-semibold text-foreground/80 select-none">
                      {opt.label.split(' ')[0]} <span className={`font-mono text-xs opacity-70 ${opt.color || ''}`}>{opt.label.split(' ')[1]}</span>
                    </span>
                    <input 
                      type="checkbox" checked={options[opt.id]} onChange={() => handleOptionToggle(opt.id)}
                      className="w-5 h-5 text-primary bg-base-200 border-base-300 rounded accent-primary cursor-pointer focus:ring-primary focus:ring-offset-base-100"
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Advanced Toggle */}
            <div className="pt-2">
              <label className="flex items-center justify-between cursor-pointer p-4 bg-base-100 rounded-xl border border-base-200 hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3">
                  <Settings2 size={18} className="text-foreground/50 hidden sm:block" />
                  <div>
                    <span className="text-sm font-semibold text-foreground block">Exclude Ambiguous</span>
                    <span className="text-xs text-foreground/50 font-mono">i, l, 1, L, o, 0, O</span>
                  </div>
                </div>
                <input 
                  type="checkbox" checked={excludeAmbiguous} onChange={() => setExcludeAmbiguous(!excludeAmbiguous)}
                  className="w-5 h-5 text-primary bg-base-200 border-base-300 rounded accent-primary cursor-pointer"
                />
              </label>
            </div>
          </>
        ) : (
          /* --- MEMORABLE MODE CONTROLS --- */
          <div className="space-y-6 animate-in fade-in duration-300">
            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="text-sm font-bold text-foreground">Number of Words</label>
                <span className="font-mono font-bold text-primary bg-primary/10 px-3 py-1 rounded-lg">{wordCount} Words</span>
              </div>
              <input 
                type="range" min="3" max="10" value={wordCount} onChange={(e) => setWordCount(parseInt(e.target.value))}
                className="w-full accent-primary h-2 bg-base-300 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div className="w-full h-px bg-base-300"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-bold text-foreground block mb-2">Word Separator</label>
                <select 
                  value={separator} onChange={(e) => setSeparator(e.target.value)}
                  className="select select-sm w-full border-base-300 bg-base-100 text-foreground font-bold focus:border-primary focus:ring-0 rounded-lg h-10"
                >
                  <option value="-">Hyphens (-)</option>
                  <option value="_">Underscores (_)</option>
                  <option value=".">Periods (.)</option>
                  <option value=" ">Spaces</option>
                  <option value="">None</option>
                </select>
              </div>
              
              <div className="flex flex-col justify-end">
                <label className="flex items-center justify-between cursor-pointer p-2.5 px-4 bg-base-100 rounded-xl border border-base-200 hover:border-primary/30 transition-colors h-10">
                  <span className="text-sm font-semibold text-foreground/80 select-none">Capitalize Words</span>
                  <input 
                    type="checkbox" checked={capitalizeWords} onChange={() => setCapitalizeWords(!capitalizeWords)}
                    className="w-4 h-4 text-primary bg-base-200 border-base-300 rounded accent-primary cursor-pointer"
                  />
                </label>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Manual Generate Action */}
      <button 
        onClick={generatePassword}
        className="btn btn-primary w-full text-white text-base rounded-xl shadow-lg shadow-primary/30 mb-8 h-14 group"
      >
        <RefreshCw size={20} className="group-active:rotate-180 transition-transform duration-500" />
        Generate New Password
      </button>

      {/* Password History */}
      {history.length > 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="flex items-center gap-2 mb-3 px-1">
            <History size={16} className="text-foreground/50" />
            <h3 className="text-xs font-bold text-foreground/60 uppercase tracking-wider">Local History</h3>
            <span className="text-[10px] text-foreground/40 ml-auto">(Cleared on refresh)</span>
          </div>
          <div className="space-y-2">
            {history.slice(1).map((histPwd, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-base-200 rounded-xl border border-base-300 group hover:bg-base-200/80 transition-colors">
                <span className="font-mono text-sm text-foreground/70 truncate pr-4 select-all">
                  {histPwd}
                </span>
                <button 
                  onClick={() => handleCopy(histPwd, true, idx)}
                  className="p-1.5 bg-base-100 border border-base-300 rounded-lg text-foreground/50 hover:text-primary hover:border-primary/50 transition-all active:scale-95 shrink-0"
                  title="Copy Previous Password"
                >
                  {copiedHistoryIndex === idx ? (
                    <CheckCircle2 size={16} className="text-emerald-500" />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}