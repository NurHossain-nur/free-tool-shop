"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { 
  Link as LinkIcon, Copy, ExternalLink, RefreshCw, History, 
  Trash2, Settings2, CheckCircle2, AlertCircle, Megaphone, 
  MousePointerClick, Mail, Globe, QrCode, DownloadCloud, Code2,
  ChevronDown, ChevronUp, Sparkles, BarChart3
} from "lucide-react";
import { LiaLinkedin } from "react-icons/lia";
import { FaTwitter } from "react-icons/fa";
import { QRCodeSVG } from "qrcode.react";

const PRESETS = [
  { label: "Facebook Post", source: "facebook", medium: "social", icon: <MousePointerClick size={14} /> },
  { label: "Google Ads", source: "google", medium: "cpc", icon: <Megaphone size={14} /> },
  { label: "Email Blast", source: "newsletter", medium: "email", icon: <Mail size={14} /> },
  { label: "LinkedIn", source: "linkedin", medium: "social", icon: <LiaLinkedin size={14} /> },
  { label: "Twitter", source: "twitter", medium: "social", icon: <FaTwitter size={14} /> },
];

export default function UtmBuilderClient() {
  const [isMounted, setIsMounted] = useState(false);
  const qrRef = useRef(null);

  // --- Form State ---
  const [baseUrl, setBaseUrl] = useState("");
  const [source, setSource] = useState("");
  const [medium, setMedium] = useState("");
  const [campaign, setCampaign] = useState("");
  
  // Standard Optional
  const [term, setTerm] = useState("");
  const [content, setContent] = useState("");
  
  // New GA4 Advanced Parameters
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [utmId, setUtmId] = useState("");
  const [sourcePlatform, setSourcePlatform] = useState("");
  const [creativeFormat, setCreativeFormat] = useState("");
  const [marketingTactic, setMarketingTactic] = useState("");

  const [autoSanitize, setAutoSanitize] = useState(true);

  // --- UI & History State ---
  const [copiedId, setCopiedId] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = localStorage.getItem("utm_builder_history");
    if (savedHistory) {
      try { setHistory(JSON.parse(savedHistory)); } catch (e) {}
    }
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) localStorage.setItem("utm_builder_history", JSON.stringify(history));
  }, [history, isMounted]);

  // --- URL Generation Engine ---
  const { generatedUrl, paramsOnly, isValid, isBaseUrlValid } = useMemo(() => {
    let url = "";
    let paramsString = "";
    let validBase = false;
    let completelyValid = false;

    if (!baseUrl.trim()) {
      return { generatedUrl: "Enter a Base URL to generate your link...", paramsOnly: "", isValid: false, isBaseUrlValid: false };
    }

    try {
      let parsedBase = baseUrl.trim();
      if (!/^https?:\/\//i.test(parsedBase) && parsedBase.includes(".")) {
        parsedBase = "https://" + parsedBase;
      }
      
      const urlObj = new URL(parsedBase);
      validBase = true;

      const applySanitization = (val) => autoSanitize && val ? val.trim().toLowerCase().replace(/\s+/g, '-') : val?.trim();

      const s = applySanitization(source);
      const m = applySanitization(medium);
      const c = applySanitization(campaign);
      const t = applySanitization(term);
      const ct = applySanitization(content);
      
      // GA4 Advanced
      const uid = applySanitization(utmId);
      const sp = applySanitization(sourcePlatform);
      const cf = applySanitization(creativeFormat);
      const mt = applySanitization(marketingTactic);

      if (s) urlObj.searchParams.set("utm_source", s);
      if (m) urlObj.searchParams.set("utm_medium", m);
      if (c) urlObj.searchParams.set("utm_campaign", c);
      if (t) urlObj.searchParams.set("utm_term", t);
      if (ct) urlObj.searchParams.set("utm_content", ct);
      
      if (uid) urlObj.searchParams.set("utm_id", uid);
      if (sp) urlObj.searchParams.set("utm_source_platform", sp);
      if (cf) urlObj.searchParams.set("utm_creative_format", cf);
      if (mt) urlObj.searchParams.set("utm_marketing_tactic", mt);

      url = urlObj.toString();
      paramsString = urlObj.search;
      
      if (validBase && s && m && c) completelyValid = true;
    } catch (e) {
      url = "Invalid Base URL format. Please check your spelling.";
      validBase = false;
    }

    return { generatedUrl: url, paramsOnly: paramsString, isValid: completelyValid, isBaseUrlValid: validBase };
  }, [baseUrl, source, medium, campaign, term, content, utmId, sourcePlatform, creativeFormat, marketingTactic, autoSanitize]);

  // --- Syntax Highlighting Engine ---
  const renderHighlightedUrl = () => {
    if (!isValid || !generatedUrl.includes("?")) return generatedUrl;
    
    const [base, query] = generatedUrl.split("?");
    const params = query.split("&");

    return (
      <div className="break-all leading-relaxed font-mono">
        <span className="text-white/80">{base}</span>
        <span className="text-warning font-black text-base mx-0.5">?</span>
        {params.map((p, i) => {
          const [k, v] = p.split("=");
          return (
            <React.Fragment key={i}>
              <span className="text-primary font-bold">{k}</span>
              <span className="text-white/40 mx-0.5">=</span>
              <span className="text-emerald-400">{v}</span>
              {i < params.length - 1 && <span className="text-warning font-black text-base mx-0.5">&amp;</span>}
            </React.Fragment>
          );
        })}
      </div>
    );
  };

  // --- Handlers ---
  const applyPreset = (s, m) => { setSource(s); setMedium(m); };
  
  const handleClearForm = () => { 
    setBaseUrl(""); setSource(""); setMedium(""); setCampaign(""); 
    setTerm(""); setContent(""); setUtmId(""); setSourcePlatform(""); 
    setCreativeFormat(""); setMarketingTactic(""); 
  };
  
  const handleClearHistory = () => { if (window.confirm("Are you sure you want to clear your UTM history?")) setHistory([]); };

  const saveToHistory = (url) => {
    if (!isValid) return;
    const newEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      campaign: campaign.trim() || "Unnamed Campaign",
      url: url
    };
    setHistory((prev) => {
      const filtered = prev.filter(item => item.url !== url);
      return [newEntry, ...filtered].slice(0, 10);
    });
  };

  const copyToClipboard = async (text, id = "main") => {
    if (!text || (!isValid && id === "main")) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
      if (id === "main" || id === "params") saveToHistory(generatedUrl);
    } catch (err) {}
  };

  const downloadQRCode = () => {
    const svg = qrRef.current.querySelector("svg");
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    
    img.onload = () => {
      canvas.width = img.width + 40;
      canvas.height = img.height + 40;
      ctx.fillStyle = "white"; 
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 20, 20);
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = `QR_${campaign || "UTM"}.png`;
      downloadLink.href = `${pngFile}`;
      downloadLink.click();
    };
    img.src = `data:image/svg+xml;base64,${btoa(svgData)}`;
  };

  if (!isMounted) return null;

  return (
    <div className="max-w-7xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-10 rounded-[1.5rem] sm:rounded-[3rem] shadow-2xl border border-base-200/60">
      
      {/* Header & Presets */}
      <div className="flex flex-col gap-6 mb-8 border-b border-base-200 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="p-3 sm:p-4 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm shrink-0">
              <LinkIcon size={28} className="sm:w-8 sm:h-8" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground tracking-tight leading-tight">
                UTM Builder <span className="text-primary text-lg sm:text-2xl">PRO</span>
              </h2>
              <p className="text-[10px] sm:text-xs md:text-sm text-foreground/60 font-medium mt-1">
                Generate valid tracking links with next-gen GA4 parameters & QR codes.
              </p>
            </div>
          </div>
          
          {/* Pro Toggle */}
          <div className="flex items-center gap-3 bg-base-200/50 p-2 sm:p-3 rounded-2xl border border-base-300">
            <div className="flex flex-col items-end">
              <span className="text-xs sm:text-sm font-bold text-foreground flex items-center gap-1.5"><Settings2 size={14} className="text-primary"/> Auto-Sanitize</span>
              <span className="text-[9px] text-foreground/50">Forces lowercase & hyphens</span>
            </div>
            <button 
              onClick={() => setAutoSanitize(!autoSanitize)}
              className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 shrink-0 ${autoSanitize ? 'bg-primary' : 'bg-base-300'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${autoSanitize ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
          </div>
        </div>

        {/* 1-Click Presets Bar */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/50">1-Click Channel Presets</span>
          <div className="flex overflow-x-auto custom-scrollbar pb-2 gap-2 w-full">
            {PRESETS.map((preset, idx) => (
              <button 
                key={idx} 
                onClick={() => applyPreset(preset.source, preset.medium)}
                className="flex items-center gap-1.5 whitespace-nowrap bg-base-100 hover:bg-primary/10 hover:text-primary hover:border-primary/30 border border-base-300 text-foreground/70 px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm"
              >
                {preset.icon} {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* --- LEFT PANE: INPUT FORM --- */}
        <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
          
          {/* Required Fields Group */}
          <div className="bg-base-200/30 p-5 sm:p-7 rounded-[1.5rem] border border-base-300 shadow-sm flex flex-col gap-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/80 border-b border-base-300/50 pb-2 mb-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-error animate-pulse"></span> Required Parameters
            </h3>

            <div className="flex flex-col gap-1.5 group">
              <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/70 flex items-center justify-between">
                <span>Base URL <span className="text-error text-sm">*</span></span>
              </label>
              <div className="relative focus-within:shadow-md transition-shadow rounded-xl">
                <Globe size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none" />
                <input 
                  type="url" value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)}
                  className={`w-full bg-base-100 border-2 ${baseUrl && !isBaseUrlValid ? 'border-error/50 focus:ring-error/20' : 'border-base-300 focus:border-primary focus:ring-primary/20'} rounded-xl py-3.5 pl-11 pr-4 text-sm sm:text-base font-bold text-foreground outline-none transition-all shadow-inner`}
                  placeholder="https://www.example.com/product"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-1">
              <div className="flex flex-col gap-1.5 group">
                <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1">
                  utm_source <span className="text-error text-sm">*</span>
                </label>
                <input 
                  type="text" value={source} onChange={(e) => setSource(e.target.value)}
                  className="w-full bg-base-100 border-2 border-base-300 rounded-xl py-3 px-4 text-sm sm:text-base font-bold text-foreground outline-none focus:border-primary focus:ring-primary/20 transition-all shadow-inner"
                  placeholder="e.g. google, newsletter"
                />
              </div>
              <div className="flex flex-col gap-1.5 group">
                <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-secondary flex items-center gap-1">
                  utm_medium <span className="text-error text-sm">*</span>
                </label>
                <input 
                  type="text" value={medium} onChange={(e) => setMedium(e.target.value)}
                  className="w-full bg-base-100 border-2 border-base-300 rounded-xl py-3 px-4 text-sm sm:text-base font-bold text-foreground outline-none focus:border-secondary focus:ring-secondary/20 transition-all shadow-inner"
                  placeholder="e.g. cpc, email, social"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5 mt-1 group">
              <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-accent flex items-center gap-1">
                utm_campaign <span className="text-error text-sm">*</span>
              </label>
              <input 
                type="text" value={campaign} onChange={(e) => setCampaign(e.target.value)}
                className="w-full bg-base-100 border-2 border-base-300 rounded-xl py-3 px-4 text-sm sm:text-base font-bold text-foreground outline-none focus:border-accent focus:ring-accent/20 transition-all shadow-inner"
                placeholder="e.g. summer_sale_2025"
              />
            </div>
          </div>

          {/* Optional Fields Group */}
          <div className="bg-base-200/20 p-5 sm:p-7 rounded-[1.5rem] border border-base-300/50 shadow-sm flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/50 border-b border-base-300/50 pb-2 mb-1">
              Standard Optional Parameters
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/60 flex items-center justify-between">
                  utm_term
                  <span className="text-[9px] font-medium text-foreground/40 normal-case bg-base-200 px-1.5 py-0.5 rounded">Paid Keywords</span>
                </label>
                <input 
                  type="text" value={term} onChange={(e) => setTerm(e.target.value)}
                  className="w-full bg-base-100 border border-base-300 rounded-xl py-2.5 px-4 text-sm font-bold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-inner"
                  placeholder="e.g. running_shoes"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/60 flex items-center justify-between">
                  utm_content
                  <span className="text-[9px] font-medium text-foreground/40 normal-case bg-base-200 px-1.5 py-0.5 rounded">Ad/Link Variation</span>
                </label>
                <input 
                  type="text" value={content} onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-base-100 border border-base-300 rounded-xl py-2.5 px-4 text-sm font-bold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-inner"
                  placeholder="e.g. sidebar_link"
                />
              </div>
            </div>
          </div>

          {/* GA4 Advanced Parameters Group */}
          <div className="bg-base-200/20 rounded-[1.5rem] border border-base-300/50 shadow-sm overflow-hidden transition-all duration-300">
            <button 
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="w-full p-5 sm:p-6 flex items-center justify-between bg-transparent hover:bg-base-200/50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <BarChart3 size={18} className="text-secondary" />
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80">
                  Advanced GA4 Parameters
                </h3>
                <span className="text-[9px] font-bold bg-secondary/10 text-secondary px-2 py-0.5 rounded-full ml-2">PRO</span>
              </div>
              {showAdvanced ? <ChevronUp size={18} className="text-foreground/50"/> : <ChevronDown size={18} className="text-foreground/50"/>}
            </button>
            
            {showAdvanced && (
              <div className="p-5 sm:p-7 pt-0 border-t border-base-300/50 flex flex-col gap-4 animate-in slide-in-from-top-4">
                <p className="text-[10px] sm:text-xs text-foreground/60 mb-2 leading-relaxed">
                  These parameters are specifically designed for Google Analytics 4 (GA4) advanced tracking schemas.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/60">utm_id</label>
                    <input 
                      type="text" value={utmId} onChange={(e) => setUtmId(e.target.value)}
                      className="w-full bg-base-100 border border-base-300 rounded-xl py-2.5 px-4 text-sm font-bold text-foreground outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 shadow-inner"
                      placeholder="e.g. abc_123"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/60">utm_source_platform</label>
                    <input 
                      type="text" value={sourcePlatform} onChange={(e) => setSourcePlatform(e.target.value)}
                      className="w-full bg-base-100 border border-base-300 rounded-xl py-2.5 px-4 text-sm font-bold text-foreground outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 shadow-inner"
                      placeholder="e.g. Google Ads"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/60">utm_creative_format</label>
                    <input 
                      type="text" value={creativeFormat} onChange={(e) => setCreativeFormat(e.target.value)}
                      className="w-full bg-base-100 border border-base-300 rounded-xl py-2.5 px-4 text-sm font-bold text-foreground outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 shadow-inner"
                      placeholder="e.g. video, carousel"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/60">utm_marketing_tactic</label>
                    <input 
                      type="text" value={marketingTactic} onChange={(e) => setMarketingTactic(e.target.value)}
                      className="w-full bg-base-100 border border-base-300 rounded-xl py-2.5 px-4 text-sm font-bold text-foreground outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 shadow-inner"
                      placeholder="e.g. remarketing"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* --- RIGHT PANE: LIVE OUTPUT --- */}
        <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6 lg:sticky lg:top-8 h-fit">
          
          {/* Output Card */}
          <div className={`p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] border transition-all duration-500 shadow-2xl relative overflow-hidden ${isValid ? "bg-[#0F172A] border-primary/50" : "bg-base-200/50 border-base-300"}`}>
            
            {/* Background Glows */}
            {isValid && (
              <>
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary via-secondary to-accent"></div>
                <div className="absolute right-0 top-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
              </>
            )}

            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className="flex items-center gap-2">
                <LinkIcon size={16} className={isValid ? "text-primary" : "text-foreground/40"} />
                <h3 className={`text-xs font-bold uppercase tracking-wider ${isValid ? "text-white/80" : "text-foreground/50"}`}>
                  Final Campaign URL
                </h3>
              </div>
              {isValid && (
                <span className="bg-success/20 text-success text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                  <CheckCircle2 size={12} /> Valid URL
                </span>
              )}
            </div>

            {/* Syntax Highlighted URL Block */}
            <div className={`w-full min-h-[140px] p-5 rounded-2xl text-sm sm:text-base transition-all shadow-inner border relative z-10 ${isValid ? "bg-black/60 border-gray-700 shadow-black/50" : "bg-base-100 text-foreground/40 border-base-300 font-mono"}`}>
              {isValid ? renderHighlightedUrl() : generatedUrl}
            </div>

            {!isValid && (
              <div className="flex items-start gap-2 mt-5 text-error/80 bg-error/10 p-3 rounded-xl border border-error/20">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <p className="text-[10px] sm:text-xs font-bold leading-relaxed">
                  Missing requirements. Please fill out the Base URL, Source, Medium, and Campaign Name to generate your link.
                </p>
              </div>
            )}

            {/* Live GA4 Preview Banner */}
            {isValid && (
              <div className="mt-4 bg-white/5 border border-white/10 rounded-xl p-3 flex flex-col gap-1.5 relative z-10">
                <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest flex items-center justify-between">
                  <span>GA4 Dashboard Preview</span>
                  <BarChart3 size={10} className="text-secondary" />
                </div>
                <div className="flex items-center gap-2 text-xs text-white">
                  <span className="bg-primary/20 text-primary px-2 py-0.5 rounded font-bold">{source} / {medium}</span>
                  <span className="text-gray-500">→</span>
                  <span className="bg-accent/20 text-accent px-2 py-0.5 rounded font-bold">{campaign}</span>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 mt-6 relative z-10">
              <button 
                onClick={() => copyToClipboard(generatedUrl, "main")}
                disabled={!isValid}
                className="w-full btn btn-primary h-auto py-4 rounded-xl font-black text-sm sm:text-base flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]"
              >
                {copiedId === "main" ? <CheckCircle2 size={20} /> : <Copy size={20} />}
                {copiedId === "main" ? "Copied to Clipboard!" : "Copy Full URL"}
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => copyToClipboard(paramsOnly, "params")}
                  disabled={!isValid}
                  className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white py-3 rounded-xl flex items-center justify-center gap-1.5 transition-all disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold shadow-sm"
                >
                  {copiedId === "params" ? <CheckCircle2 size={14}/> : <Code2 size={14}/>}
                  {copiedId === "params" ? "Copied" : "Copy Params Only"}
                </button>
                <a 
                  href={isValid ? generatedUrl : "#"}
                  target={isValid ? "_blank" : undefined}
                  rel={isValid ? "noopener noreferrer" : undefined}
                  onClick={(e) => {
                    if (!isValid) e.preventDefault();
                    else saveToHistory(generatedUrl);
                  }}
                  className={`w-full py-3 rounded-xl flex items-center justify-center gap-1.5 transition-all text-xs font-bold shadow-sm border ${isValid ? 'bg-white/5 hover:bg-white/10 border-white/10 text-white cursor-pointer' : 'bg-transparent border-transparent text-white/30 cursor-not-allowed'}`}
                >
                  <ExternalLink size={14} /> Test Link
                </a>
              </div>
            </div>
            
            <button 
              onClick={handleClearForm}
              className="w-full mt-4 py-2 text-[10px] sm:text-xs font-bold text-foreground/50 hover:text-error transition-colors flex items-center justify-center gap-1.5 relative z-10"
            >
              <RefreshCw size={12} /> Clear Form Fields
            </button>
          </div>

          {/* Instant QR Code Panel (PRO Feature) */}
          {isValid && (
            <div className="bg-base-200/30 border border-base-300 p-5 rounded-2xl flex items-center justify-between gap-4 animate-in fade-in slide-in-from-top-4 shadow-sm">
              <div className="flex flex-col gap-1.5">
                <h4 className="text-sm font-extrabold text-foreground flex items-center gap-1.5"><QrCode size={16} className="text-primary"/> Offline Campaign?</h4>
                <p className="text-[10px] sm:text-xs text-foreground/60 leading-relaxed pr-2">
                  UTM links are too long for print media. Download a high-res QR code for your flyers or business cards.
                </p>
                <button 
                  onClick={downloadQRCode}
                  className="mt-1 bg-base-100 hover:bg-primary/10 hover:text-primary hover:border-primary/30 border border-base-300 text-foreground px-4 py-2 rounded-lg text-[10px] sm:text-xs font-bold transition-all shadow-sm w-fit flex items-center gap-1.5"
                >
                  <DownloadCloud size={14}/> Download QR PNG
                </button>
              </div>
              <div className="shrink-0 bg-white p-2 rounded-xl shadow-sm" ref={qrRef}>
                <QRCodeSVG value={generatedUrl} size={80} level="M" />
              </div>
            </div>
          )}

        </div>
      </div>

      {/* --- BOTTOM SECTION: HISTORY LOG --- */}
      <div className="mt-12 sm:mt-16 pt-8 border-t border-base-200">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <History size={18} className="text-primary" />
            <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-foreground">
              Recent Campaigns
            </h3>
          </div>
          {history.length > 0 && (
            <button 
              onClick={handleClearHistory}
              className="text-xs font-bold text-error/70 hover:text-error flex items-center gap-1 transition-colors bg-error/10 px-3 py-1.5 rounded-md"
            >
              <Trash2 size={12} /> Clear History
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="bg-base-200/30 border border-dashed border-base-300 rounded-2xl p-8 sm:p-12 flex flex-col items-center justify-center text-center">
            <History size={32} className="text-foreground/20 mb-3" />
            <p className="text-sm font-bold text-foreground/50">Your generated links will appear here.</p>
            <p className="text-xs text-foreground/40 mt-1 max-w-md">We securely save your last 10 campaigns locally to your browser so you never lose an important tracking link.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {history.map((item) => (
              <div key={item.id} className="bg-base-100 border border-base-300 rounded-xl p-4 sm:p-5 flex flex-col gap-3 hover:border-primary/40 transition-colors shadow-sm group">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-primary bg-primary/10 px-2.5 py-1 rounded uppercase tracking-wide truncate">
                    {item.campaign}
                  </span>
                  <span className="text-[10px] text-foreground/40 font-bold whitespace-nowrap">
                    {item.date}
                  </span>
                </div>
                <div className="bg-base-200/50 p-2.5 rounded-lg border border-base-300/50">
                  <p className="text-[10px] sm:text-xs font-mono text-foreground/70 truncate" title={item.url}>
                    {item.url}
                  </p>
                </div>
                <div className="flex items-center gap-2 mt-auto pt-1">
                  <button 
                    onClick={() => copyToClipboard(item.url, item.id)}
                    className="flex-1 py-2 bg-base-200 hover:bg-primary/10 hover:text-primary hover:border-primary/30 text-foreground font-bold text-[10px] sm:text-xs rounded-lg transition-all border border-transparent flex items-center justify-center gap-1.5"
                  >
                    {copiedId === item.id ? <CheckCircle2 size={14} className="text-success" /> : <Copy size={14} />}
                    {copiedId === item.id ? "Copied" : "Copy URL"}
                  </button>
                  <a 
                    href={item.url} target="_blank" rel="noreferrer"
                    className="flex-1 py-2 bg-base-200 hover:bg-base-300 text-foreground font-bold text-[10px] sm:text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
                  >
                    <ExternalLink size={14} /> Open Link
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}