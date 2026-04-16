"use client";

import React, { useState, useEffect } from "react";
import { 
  Mic, FileText, Clock, Lightbulb, Link as LinkIcon, 
  Settings, Plus, Trash2, Copy, CheckCircle2, RotateCcw, 
  ChevronDown, ChevronUp, Podcast, FileCode2, Activity,
  ArrowUp, ArrowDown, Bot, Calculator
} from "lucide-react";
import { FaYoutube } from "react-icons/fa";

// --- Reusable Accordion Component ---
const AccordionSection = ({ title, icon: Icon, isOpen, onToggle, children, badge }) => (
  <div className={`bg-base-200/30 border rounded-[1.5rem] overflow-hidden shadow-sm transition-all duration-300 ${isOpen ? 'border-primary/30' : 'border-base-300'}`}>
    <button 
      onClick={onToggle}
      className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-base-200/50 hover:bg-base-200/80 transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg shrink-0 transition-colors ${isOpen ? 'bg-primary text-primary-content shadow-md' : 'bg-primary/10 text-primary'}`}>
          <Icon size={18} />
        </div>
        <span className="font-bold text-foreground sm:text-lg">{title}</span>
        {badge && <span className="hidden sm:inline-flex px-2 py-0.5 bg-success/10 text-success text-[10px] font-bold uppercase tracking-wider rounded-md ml-2">{badge}</span>}
      </div>
      {isOpen ? <ChevronUp size={20} className="text-foreground/50" /> : <ChevronDown size={20} className="text-foreground/50" />}
    </button>
    <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[3000px] opacity-100 p-4 sm:p-5 pt-2' : 'max-h-0 opacity-0 overflow-hidden px-5 py-0'}`}>
      {children}
    </div>
  </div>
);

export default function PodcastNotesClient() {
  // --- State: Episode Specific ---
  const [basics, setBasics] = useState({ title: "", number: "", guest: "", keyword: "" });
  const [summary, setSummary] = useState("");
  const [timestamps, setTimestamps] = useState([{ id: Date.now(), time: "00:00", topic: "Introduction" }]);
  const [takeaways, setTakeaways] = useState([]);
  const [resources, setResources] = useState([]);
  
  // --- State: Global Defaults (Persisted) ---
  const [globals, setGlobals] = useState({ sponsors: "", socials: "", outro: "" });
  const [isMounted, setIsMounted] = useState(false);

  // --- State: UI & Controls ---
  const [openSection, setOpenSection] = useState("basics"); 
  const [format, setFormat] = useState("markdown"); 
  const [copied, setCopied] = useState(false);
  const [promptCopied, setPromptCopied] = useState(false);
  const [shiftAmount, setShiftAmount] = useState(""); // For time math

  // --- LocalStorage Hydration ---
  useEffect(() => {
    setIsMounted(true);
    const savedGlobals = localStorage.getItem("podcast_globals");
    if (savedGlobals) {
      try { setGlobals(JSON.parse(savedGlobals)); } 
      catch (e) { console.error("Failed to parse globals"); }
    }
  }, []);

  useEffect(() => {
    if (isMounted) localStorage.setItem("podcast_globals", JSON.stringify(globals));
  }, [globals, isMounted]);

  // --- Dynamic Array Handlers ---
  const handleAdd = (setter, defaultObj) => setter(prev => [...prev, { id: Date.now(), ...defaultObj }]);
  const handleUpdate = (setter, id, field, value) => setter(prev => prev.map(item => item.id === id ? { ...item, [field]: value } : item));
  const handleRemove = (setter, id) => setter(prev => prev.filter(item => item.id !== id));
  
  const handleMove = (setter, index, direction) => {
    setter(prev => {
      const newArr = [...prev];
      if (direction === 'up' && index > 0) {
        [newArr[index - 1], newArr[index]] = [newArr[index], newArr[index - 1]];
      } else if (direction === 'down' && index < newArr.length - 1) {
        [newArr[index + 1], newArr[index]] = [newArr[index], newArr[index + 1]];
      }
      return newArr;
    });
  };

  const clearEpisodeData = () => {
    if (confirm("Are you sure? This clears episode data, but keeps Global Defaults safe.")) {
      setBasics({ title: "", number: "", guest: "", keyword: "" });
      setSummary("");
      setTimestamps([{ id: Date.now(), time: "00:00", topic: "Introduction" }]);
      setTakeaways([]);
      setResources([]);
    }
  };

  // --- The Time Shifter Engine (God-Tier Feature) ---
  const shiftTimestamps = () => {
    const shiftSecs = parseInt(shiftAmount, 10);
    if (isNaN(shiftSecs) || shiftSecs === 0) return;

    setTimestamps(prev => prev.map(t => {
      if (!t.time) return t;
      const parts = t.time.split(':').map(Number);
      let secs = 0;
      if (parts.length === 3) secs = parts[0]*3600 + parts[1]*60 + parts[2];
      else if (parts.length === 2) secs = parts[0]*60 + parts[1];
      else secs = parts[0] || 0;
      
      let newSecs = secs + shiftSecs;
      if (newSecs < 0) newSecs = 0; // Prevent negative time
      
      const h = Math.floor(newSecs / 3600);
      const m = Math.floor((newSecs % 3600) / 60);
      const s = newSecs % 60;
      
      let newTime = '';
      if (h > 0) newTime = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
      else newTime = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
      
      return { ...t, time: newTime };
    }));
    setShiftAmount("");
  };

  // --- Health Score Engine ---
  const calculateScore = () => {
    let score = 0;
    if (basics.title) score += 10;
    if (summary.length > 50) score += 20;
    if (timestamps.filter(t => t.time && t.topic).length > 2) score += 25;
    if (takeaways.filter(t => t.text).length > 0) score += 15;
    if (globals.sponsors || globals.socials || globals.outro) score += 20;
    if (basics.keyword) score += 10;
    return Math.min(100, score);
  };
  const healthScore = calculateScore();

  // --- AI Prompt Generator ---
  const copyAIPrompt = async () => {
    const prompt = `Act as an expert podcast producer. I will provide you with a raw transcript of my latest episode. Please analyze it and extract the following:
1. A compelling 3-sentence summary of the episode to hook listeners.
2. A list of 5-10 major topics discussed, formatted strictly as 'MM:SS - Topic Name' (ensure the first timestamp is 00:00 - Introduction).
3. 3 to 4 short, punchy bullet points highlighting the best advice or key takeaways.
4. A list of any books, websites, or resources mentioned.

Do not include extra conversational text. Only output the raw data so I can paste it into my show notes template.`;
    try {
      await navigator.clipboard.writeText(prompt);
      setPromptCopied(true);
      setTimeout(() => setPromptCopied(false), 2500);
    } catch(err) {}
  };

  // --- Code Generation Engine ---
  const generateOutput = () => {
    let out = [];
    const isMd = format === "markdown";

    // 1. Header
    let epTitle = basics.title || "New Episode Title";
    if (basics.number) epTitle = `Ep ${basics.number}: ${epTitle}`;
    if (basics.guest) epTitle += ` w/ ${basics.guest}`;
    out.push(isMd ? `# ${epTitle}` : epTitle);
    out.push("");

    // 2. Summary
    if (summary.trim()) {
      out.push(summary.trim());
      out.push("");
    }

    // 3. Timestamps
    const validTimestamps = timestamps.filter(t => t.time || t.topic);
    if (validTimestamps.length > 0) {
      out.push(isMd ? "### ⏱️ Chapters" : "⏱️ Chapters");
      validTimestamps.forEach(t => {
        out.push(`${t.time || "00:00"} - ${t.topic || "Untitled Chapter"}`);
      });
      out.push("");
    }

    // 4. Takeaways
    const validTakeaways = takeaways.filter(t => t.text);
    if (validTakeaways.length > 0) {
      out.push(isMd ? "### 💡 Key Takeaways" : "💡 Key Takeaways");
      validTakeaways.forEach(t => out.push(`- ${t.text}`));
      out.push("");
    }

    // 5. Resources
    const validResources = resources.filter(r => r.text || r.url);
    if (validResources.length > 0) {
      out.push(isMd ? "### 🔗 Resources Mentioned" : "🔗 Resources Mentioned");
      validResources.forEach(r => {
        if (isMd) out.push(`- [${r.text || r.url || "Link"}](${r.url || "#"})`);
        else out.push(`- ${r.text ? r.text + ": " : ""}${r.url || ""}`);
      });
      out.push("");
    }

    // 6. Globals (Sponsors, Socials, Outro)
    if (globals.sponsors.trim()) {
      out.push(isMd ? "### 🤝 Supported By" : "🤝 Supported By");
      out.push(globals.sponsors.trim());
      out.push("");
    }
    if (globals.socials.trim()) {
      out.push(isMd ? "### 📱 Connect With Us" : "📱 Connect With Us");
      out.push(globals.socials.trim());
      out.push("");
    }
    if (globals.outro.trim()) {
      out.push(globals.outro.trim());
      out.push("");
    }

    // 7. YouTube Specifics (Hashtags)
    if (format === "youtube" && basics.keyword.trim()) {
      const tags = basics.keyword.split(",").map(k => `#${k.trim().replace(/\s+/g, "")}`).join(" ");
      out.push(tags);
    }

    return out.join("\n").trim();
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generateOutput());
      setCopied(true); setTimeout(() => setCopied(false), 2500);
    } catch (err) {}
  };

  const generatedNotes = generateOutput();

  return (
    <div className="max-w-7xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* HEADER & HEALTH SCORE */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 mb-8 border-b border-base-200 pb-8">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-primary/10 text-primary rounded-2xl shadow-sm shrink-0">
            <Mic size={32} />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Show Note Generator <span className="text-primary text-lg sm:text-2xl">PRO</span>
            </h2>
            <div className="flex items-center gap-3 mt-1">
              <p className="text-xs sm:text-sm text-foreground/60 font-medium">
                Build SEO-optimized podcast notes instantly.
              </p>
              <button 
                onClick={copyAIPrompt}
                className="hidden sm:flex items-center gap-1.5 px-2 py-1 bg-secondary/10 hover:bg-secondary/20 text-secondary text-[10px] font-bold uppercase rounded-md transition-colors"
              >
                <Bot size={12}/> {promptCopied ? "Prompt Copied!" : "Copy AI Prompt"}
              </button>
            </div>
          </div>
        </div>

        {/* The SEO Score Meter & Controls */}
        <div className="flex flex-row lg:flex-col items-center lg:items-end gap-3 w-full lg:w-auto justify-between lg:justify-start">
          <div className={`flex items-center gap-3 px-4 py-2 rounded-2xl border bg-base-200/50 shadow-inner ${healthScore === 100 ? 'border-success/30' : healthScore >= 60 ? 'border-warning/30' : 'border-error/30'}`}>
            <Activity size={20} className={healthScore === 100 ? "text-success" : healthScore >= 60 ? "text-warning" : "text-error"} />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-wider text-foreground/60">Notes Score</span>
              <span className={`text-sm sm:text-base font-black leading-none ${healthScore === 100 ? "text-success" : healthScore >= 60 ? "text-warning" : "text-error"}`}>
                {healthScore} / 100
              </span>
            </div>
          </div>
          <button onClick={clearEpisodeData} className="btn btn-sm bg-base-200 hover:bg-error/10 hover:text-error text-foreground/70 border-none rounded-xl font-bold shadow-sm transition-colors hidden lg:flex">
            <RotateCcw size={14} className="mr-1" /> Clear Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* --- LEFT PANE: INPUT DASHBOARD --- */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          
          <AccordionSection title="1. Episode Basics" icon={Mic} isOpen={openSection === "basics"} onToggle={() => setOpenSection(openSection === "basics" ? "" : "basics")}>
            <div className="flex flex-col gap-4">
              <div className="flex gap-4">
                <div className="flex flex-col gap-1.5 w-1/3">
                  <label className="text-[10px] font-bold text-foreground/70 uppercase">Ep #</label>
                  <input type="text" value={basics.number} onChange={e => setBasics({...basics, number: e.target.value})} className="w-full bg-base-100 border border-base-300 rounded-xl py-2.5 px-3 text-sm font-medium text-foreground outline-none focus:border-primary shadow-inner" placeholder="42" />
                </div>
                <div className="flex flex-col gap-1.5 flex-1">
                  <label className="text-[10px] font-bold text-foreground/70 uppercase">Episode Title</label>
                  <input type="text" value={basics.title} onChange={e => setBasics({...basics, title: e.target.value})} className="w-full bg-base-100 border border-base-300 rounded-xl py-2.5 px-3 text-sm font-medium text-foreground outline-none focus:border-primary shadow-inner" placeholder="The Future of AI..." />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-foreground/70 uppercase">Guest Name (Optional)</label>
                <input type="text" value={basics.guest} onChange={e => setBasics({...basics, guest: e.target.value})} className="w-full bg-base-100 border border-base-300 rounded-xl py-2.5 px-3 text-sm font-medium text-foreground outline-none focus:border-primary shadow-inner" placeholder="John Doe" />
              </div>
              <div className="flex flex-col gap-1.5 border-t border-base-300 pt-4 mt-2">
                <label className="text-[10px] font-bold text-foreground/70 uppercase text-primary">Target SEO Keywords</label>
                <input type="text" value={basics.keyword} onChange={e => setBasics({...basics, keyword: e.target.value})} className="w-full bg-base-100 border border-base-300 rounded-xl py-2.5 px-3 text-sm font-medium text-foreground outline-none focus:border-primary shadow-inner" placeholder="artificial intelligence, tech podcast" />
                <p className="text-[10px] text-foreground/50">Used to auto-generate YouTube #tags.</p>
              </div>
            </div>
          </AccordionSection>

          <AccordionSection title="2. The Hook & Summary" icon={FileText} isOpen={openSection === "summary"} onToggle={() => setOpenSection(openSection === "summary" ? "" : "summary")}>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-foreground/70 uppercase">Episode Description</label>
              <textarea value={summary} onChange={e => setSummary(e.target.value)} rows={4} className="w-full bg-base-100 border border-base-300 rounded-xl py-3 px-4 text-sm font-medium text-foreground outline-none focus:border-primary shadow-inner resize-none" placeholder="In this episode, we sit down with..." />
            </div>
          </AccordionSection>

          <AccordionSection title="3. Timestamps" icon={Clock} isOpen={openSection === "timestamps"} onToggle={() => setOpenSection(openSection === "timestamps" ? "" : "timestamps")}>
            <div className="flex flex-col gap-3">
              
              {/* Ad-Read Time Shifter Tool */}
              <div className="flex items-center gap-2 p-3 bg-secondary/5 border border-secondary/20 rounded-xl shadow-inner mb-2">
                 <Calculator size={16} className="text-secondary shrink-0"/>
                 <div className="flex-1 flex items-center justify-between gap-3">
                   <span className="text-[10px] font-bold text-secondary uppercase tracking-wider hidden sm:inline-block">Time Math Shift</span>
                   <div className="flex items-center gap-2">
                     <input type="number" placeholder="Secs (e.g. 45)" value={shiftAmount} onChange={(e) => setShiftAmount(e.target.value)} className="w-24 bg-base-100 border border-secondary/30 rounded-lg py-1.5 px-2 text-xs font-mono outline-none focus:border-secondary" />
                     <button onClick={shiftTimestamps} className="btn btn-xs bg-secondary text-secondary-content border-none hover:bg-secondary/80">Shift All</button>
                   </div>
                 </div>
              </div>

              {timestamps.map((t, index) => (
                <div key={t.id} className="flex items-center gap-1.5 sm:gap-2 group">
                  <div className="flex flex-col">
                    <button onClick={() => handleMove(setTimestamps, index, 'up')} disabled={index === 0} className="text-foreground/30 hover:text-primary disabled:opacity-30"><ArrowUp size={14}/></button>
                    <button onClick={() => handleMove(setTimestamps, index, 'down')} disabled={index === timestamps.length - 1} className="text-foreground/30 hover:text-primary disabled:opacity-30"><ArrowDown size={14}/></button>
                  </div>
                  <input type="text" value={t.time} onChange={e => handleUpdate(setTimestamps, t.id, 'time', e.target.value)} className="w-16 sm:w-24 bg-base-100 border border-base-300 rounded-xl py-2 px-2 sm:px-3 text-xs sm:text-sm font-mono font-medium text-foreground outline-none focus:border-primary shadow-inner" placeholder="00:00" />
                  <input type="text" value={t.topic} onChange={e => handleUpdate(setTimestamps, t.id, 'topic', e.target.value)} className="flex-1 bg-base-100 border border-base-300 rounded-xl py-2 px-3 text-sm font-medium text-foreground outline-none focus:border-primary shadow-inner" placeholder="Topic discussed..." />
                  <button onClick={() => handleRemove(setTimestamps, t.id)} className="p-2 text-foreground/40 hover:text-error hover:bg-error/10 rounded-lg transition-colors"><Trash2 size={16} /></button>
                </div>
              ))}
              <button onClick={() => handleAdd(setTimestamps, { time: "", topic: "" })} className="w-full mt-2 py-2.5 border-2 border-dashed border-base-300 hover:border-primary/50 hover:bg-base-200 text-foreground/60 text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all">
                <Plus size={16} /> Add Timestamp
              </button>
            </div>
          </AccordionSection>

          <AccordionSection title="4. Key Takeaways" icon={Lightbulb} isOpen={openSection === "takeaways"} onToggle={() => setOpenSection(openSection === "takeaways" ? "" : "takeaways")}>
            <div className="flex flex-col gap-3">
              {takeaways.map((t, index) => (
                <div key={t.id} className="flex items-start gap-1.5 sm:gap-2 group">
                  <div className="flex flex-col pt-2">
                    <button onClick={() => handleMove(setTakeaways, index, 'up')} disabled={index === 0} className="text-foreground/30 hover:text-primary disabled:opacity-30"><ArrowUp size={14}/></button>
                    <button onClick={() => handleMove(setTakeaways, index, 'down')} disabled={index === takeaways.length - 1} className="text-foreground/30 hover:text-primary disabled:opacity-30"><ArrowDown size={14}/></button>
                  </div>
                  <textarea value={t.text} onChange={e => handleUpdate(setTakeaways, t.id, 'text', e.target.value)} rows={2} className="flex-1 bg-base-100 border border-base-300 rounded-xl py-2 px-3 text-sm font-medium text-foreground outline-none focus:border-primary shadow-inner resize-none" placeholder="Bullet point takeaway..." />
                  <button onClick={() => handleRemove(setTakeaways, t.id)} className="p-2 mt-1 text-foreground/40 hover:text-error hover:bg-error/10 rounded-lg transition-colors"><Trash2 size={16} /></button>
                </div>
              ))}
              <button onClick={() => handleAdd(setTakeaways, { text: "" })} className="w-full mt-2 py-2.5 border-2 border-dashed border-base-300 hover:border-primary/50 hover:bg-base-200 text-foreground/60 text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all">
                <Plus size={16} /> Add Takeaway Bullet
              </button>
            </div>
          </AccordionSection>

          <AccordionSection title="5. Resources Mentioned" icon={LinkIcon} isOpen={openSection === "resources"} onToggle={() => setOpenSection(openSection === "resources" ? "" : "resources")}>
            <div className="flex flex-col gap-4">
              {resources.map((r, index) => (
                <div key={r.id} className="flex items-center gap-2 p-3 bg-base-100 border border-base-300 rounded-xl relative shadow-inner">
                  <div className="flex flex-col">
                    <button onClick={() => handleMove(setResources, index, 'up')} disabled={index === 0} className="text-foreground/30 hover:text-primary disabled:opacity-30"><ArrowUp size={14}/></button>
                    <button onClick={() => handleMove(setResources, index, 'down')} disabled={index === resources.length - 1} className="text-foreground/30 hover:text-primary disabled:opacity-30"><ArrowDown size={14}/></button>
                  </div>
                  <div className="flex flex-col gap-1.5 flex-1 pr-6">
                    <input type="text" value={r.text} onChange={e => handleUpdate(setResources, r.id, 'text', e.target.value)} className="w-full bg-transparent text-sm font-bold text-foreground outline-none placeholder-foreground/40" placeholder="Resource Name (e.g. Atomic Habits Book)" />
                    <input type="url" value={r.url} onChange={e => handleUpdate(setResources, r.id, 'url', e.target.value)} className="w-full bg-transparent text-xs font-mono text-primary outline-none placeholder-primary/40" placeholder="https://..." />
                  </div>
                  <button onClick={() => handleRemove(setResources, r.id)} className="absolute top-2 right-2 p-1.5 text-foreground/40 hover:text-error hover:bg-error/10 rounded-md transition-colors"><Trash2 size={14} /></button>
                </div>
              ))}
              <button onClick={() => handleAdd(setResources, { text: "", url: "" })} className="w-full py-2.5 border-2 border-dashed border-base-300 hover:border-primary/50 hover:bg-base-200 text-foreground/60 text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all">
                <Plus size={16} /> Add Resource Link
              </button>
            </div>
          </AccordionSection>

          <AccordionSection title="6. Global Defaults" icon={Settings} badge="Autosaved" isOpen={openSection === "globals"} onToggle={() => setOpenSection(openSection === "globals" ? "" : "globals")}>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-foreground/70 uppercase">Sponsors / Affiliates</label>
                <textarea value={globals.sponsors} onChange={e => setGlobals({...globals, sponsors: e.target.value})} rows={3} className="w-full bg-base-100 border border-base-300 rounded-xl py-3 px-4 text-sm font-medium text-foreground outline-none focus:border-primary shadow-inner resize-none" placeholder="This episode is brought to you by..." />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-foreground/70 uppercase">Social Media Links</label>
                <textarea value={globals.socials} onChange={e => setGlobals({...globals, socials: e.target.value})} rows={3} className="w-full bg-base-100 border border-base-300 rounded-xl py-3 px-4 text-sm font-medium text-foreground outline-none focus:border-primary shadow-inner resize-none" placeholder="Follow us on Twitter: @..." />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-foreground/70 uppercase">Standard Outro / CTA</label>
                <textarea value={globals.outro} onChange={e => setGlobals({...globals, outro: e.target.value})} rows={3} className="w-full bg-base-100 border border-base-300 rounded-xl py-3 px-4 text-sm font-medium text-foreground outline-none focus:border-primary shadow-inner resize-none" placeholder="If you enjoyed this episode, please leave a 5-star review!" />
              </div>
            </div>
          </AccordionSection>

        </div>

        {/* --- RIGHT PANE: LIVE PREVIEW & EXPORT --- */}
        <div className="lg:col-span-6 flex flex-col h-full lg:sticky lg:top-8 gap-4">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-2">
               Live Formatting
            </h3>
            
            {/* Format Toggles */}
            <div className="flex bg-base-200/50 p-1 rounded-xl border border-base-300 shadow-sm w-full sm:w-auto">
              <button onClick={() => setFormat('markdown')} className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 ${format === 'markdown' ? 'bg-base-100 shadow-sm text-foreground' : 'text-foreground/50 hover:text-foreground'}`}><FileCode2 size={14}/> Markdown</button>
              <button onClick={() => setFormat('plaintext')} className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 ${format === 'plaintext' ? 'bg-base-100 shadow-sm text-foreground' : 'text-foreground/50 hover:text-foreground'}`}><Podcast size={14}/> Plain Text</button>
              <button onClick={() => setFormat('youtube')} className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 ${format === 'youtube' ? 'bg-[#FF0000]/10 text-[#FF0000]' : 'text-foreground/50 hover:text-foreground'}`}><FaYoutube size={14}/> YouTube</button>
            </div>
          </div>

          {/* The Editor Preview Container */}
          <div className="flex-1 bg-[#0F172A] rounded-[1.5rem] border border-gray-800 shadow-xl overflow-hidden flex flex-col min-h-[500px] lg:max-h-[calc(100vh-180px)]">
            
            <div className="flex items-center justify-between px-4 py-3 bg-black/40 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-error/80"></div>
                <div className="w-3 h-3 rounded-full bg-warning/80"></div>
                <div className="w-3 h-3 rounded-full bg-success/80"></div>
                <span className="ml-2 text-[10px] font-mono text-gray-500">show_notes.{format === 'markdown' ? 'md' : 'txt'}</span>
              </div>
              {/* Mobile Clear Button inside editor */}
              <button onClick={clearEpisodeData} className="text-gray-500 hover:text-white transition-colors lg:hidden"><RotateCcw size={14}/></button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto custom-scrollbar flex-1">
              {generatedNotes ? (
                <pre className="text-[13px] sm:text-sm font-mono text-gray-300 leading-relaxed whitespace-pre-wrap break-words">
                  {generatedNotes}
                </pre>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-600 font-mono text-sm gap-3 opacity-50">
                  <FileText size={32} />
                  Start typing to generate notes...
                </div>
              )}
            </div>

            <div className="p-4 bg-gray-900/50 border-t border-gray-800">
               <button 
                  onClick={copyToClipboard}
                  disabled={!generatedNotes}
                  className="w-full btn bg-primary hover:bg-primary/90 text-primary-content border-none h-auto py-4 rounded-xl font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-95"
                >
                  {copied ? <CheckCircle2 size={20} /> : <Copy size={20} />} 
                  {copied ? "Copied to Clipboard!" : "Copy Show Notes"}
                </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}