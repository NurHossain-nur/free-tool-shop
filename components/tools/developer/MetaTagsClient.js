"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  UploadCloud, Link2, Type, FileText, Image as ImageIcon,
  Copy, CheckCircle2, Globe, Code2, Trash2, Monitor, MessageSquare, Moon, Sun, AlertTriangle,
  Activity
} from "lucide-react";
import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function MetaTagsClient() {
  // --- Core State ---
  const [targetUrl, setTargetUrl] = useState("https://www.freetoolshop.com/awesome-page");
  const [siteName, setSiteName] = useState("FreeToolShop");
  const [title, setTitle] = useState("Premium SEO Tools | Build Better & Rank Higher");
  const [description, setDescription] = useState("The ultimate suite of professional SEO and web development tools. Optimize your meta tags, validate structured data, and dominate search rankings.");
  
  // Media State
  const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630&q=80");
  const [imageFile, setImageFile] = useState(null);
  const [imageWarning, setImageWarning] = useState(null);
  const [faviconUrl, setFaviconUrl] = useState(null);
  const [faviconFile, setFaviconFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  // UI State
  const [activeTab, setActiveTab] = useState("twitter"); 
  const [previewTheme, setPreviewTheme] = useState("light"); 
  const [exportFormat, setExportFormat] = useState("nextjs"); 
  const [twitterCardType, setTwitterCardType] = useState("summary_large_image"); // or 'summary'
  const [copied, setCopied] = useState(false);

  const fileInputRef = useRef(null);
  const faviconInputRef = useRef(null);

  // --- Cleanup ---
  useEffect(() => {
    return () => {
      if (imageFile && imageUrl.startsWith("blob:")) URL.revokeObjectURL(imageUrl);
      if (faviconFile && faviconUrl?.startsWith("blob:")) URL.revokeObjectURL(faviconUrl);
    };
  }, [imageFile, imageUrl, faviconFile, faviconUrl]);

  // --- Handlers ---
  const processImage = (file) => {
    if (!file.type.startsWith("image/")) { alert("Please upload a valid image file."); return; }
    if (imageFile && imageUrl.startsWith("blob:")) URL.revokeObjectURL(imageUrl);
    
    const newUrl = URL.createObjectURL(file);
    setImageFile(file); setImageUrl(newUrl);

    const img = new Image();
    img.onload = () => {
      const ratio = img.width / img.height;
      if (ratio < 1.8 || ratio > 2.0) {
        setImageWarning(`Image is ${img.width}x${img.height}. For optimal display, 1200x630 (1.91:1) is recommended.`);
      } else {
        setImageWarning(null);
      }
    };
    img.src = newUrl;
  };

  const processFavicon = (file) => {
    if (!file.type.startsWith("image/")) return;
    if (faviconFile && faviconUrl?.startsWith("blob:")) URL.revokeObjectURL(faviconUrl);
    setFaviconFile(file); setFaviconUrl(URL.createObjectURL(file));
  };

  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
  const handleDrop = (e) => { e.preventDefault(); setIsDragging(false); if (e.dataTransfer.files?.length > 0) processImage(e.dataTransfer.files[0]); };

  const removeImage = () => {
    if (imageFile && imageUrl.startsWith("blob:")) URL.revokeObjectURL(imageUrl);
    setImageFile(null); setImageUrl(""); setImageWarning(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // --- SEO Health Scoring Engine ---
  const calculateSeoScore = () => {
    let score = 0;
    // Title Length (Sweet spot: 30-60)
    if (title.length >= 30 && title.length <= 60) score += 25;
    else if (title.length > 0 && title.length < 30) score += 15;
    // Desc Length (Sweet spot: 120-155)
    if (description.length >= 120 && description.length <= 155) score += 25;
    else if (description.length > 0 && description.length < 120) score += 15;
    // URL valid
    if (targetUrl.startsWith("https://")) score += 25;
    // Image Present
    if (imageUrl) score += 25;
    return score;
  };
  const seoScore = calculateSeoScore();

  // --- Export Code Generators ---
  const generateHtmlCode = () => {
    return `<title>${title}</title>
<meta name="title" content="${title}">
<meta name="description" content="${description}">

<meta property="og:type" content="website">
<meta property="og:url" content="${targetUrl}">
<meta property="og:site_name" content="${siteName}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${imageUrl}">

<meta property="twitter:card" content="${twitterCardType}">
<meta property="twitter:url" content="${targetUrl}">
<meta property="twitter:title" content="${title}">
<meta property="twitter:description" content="${description}">
<meta property="twitter:image" content="${imageUrl}">`;
  };

  const generateNextjsCode = () => {
    return `export const metadata = {
  title: '${title}',
  description: '${description}',
  openGraph: {
    title: '${title}',
    description: '${description}',
    url: '${targetUrl}',
    siteName: '${siteName}',
    images: [
      {
        url: '${imageUrl}',
        width: 1200,
        height: 630,
        alt: '${title}',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: '${twitterCardType}',
    title: '${title}',
    description: '${description}',
    images: ['${imageUrl}'],
  },
};`;
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(exportFormat === "html" ? generateHtmlCode() : generateNextjsCode());
      setCopied(true); setTimeout(() => setCopied(false), 2000);
    } catch (err) {}
  };

  // Format Helpers
  const formatGoogleUrl = (rawUrl) => {
    try {
      const urlObj = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
      const host = urlObj.hostname.replace('www.', '');
      const path = urlObj.pathname === '/' ? '' : ` › ${urlObj.pathname.split('/').filter(Boolean).join(' › ')}`;
      return `${host}${path}`;
    } catch (e) { return rawUrl; }
  };
  const domainOnly = () => {
    try { return new URL(targetUrl.startsWith('http') ? targetUrl : `https://${targetUrl}`).hostname.replace('www.', ''); } 
    catch { return "yoursite.com"; }
  };

  return (
    <div className="max-w-7xl mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      {/* HEADER & SEO SCORE */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 mb-8 border-b border-base-200 pb-6 sm:pb-8">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-3 sm:p-4 bg-primary/10 text-primary rounded-xl sm:rounded-2xl shadow-sm shrink-0">
            <Globe size={28} className="sm:w-8 sm:h-8" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight leading-tight">
              Meta Tags & Open Graph <span className="text-primary text-lg sm:text-2xl">PRO</span>
            </h2>
            <p className="text-[10px] sm:text-xs md:text-sm text-foreground/60 font-medium mt-1">
              Preview links across all networks. Test local images securely in your browser.
            </p>
          </div>
        </div>
        
        {/* The SEO Score Meter */}
        <div className={`flex items-center gap-3 px-4 py-2 rounded-2xl border bg-base-200/50 shadow-inner ${seoScore === 100 ? 'border-success/30' : seoScore >= 70 ? 'border-warning/30' : 'border-error/30'}`}>
          <Activity size={24} className={seoScore === 100 ? "text-success" : seoScore >= 70 ? "text-warning" : "text-error"} />
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-foreground/60">SEO Health</span>
            <span className={`text-lg font-black leading-none ${seoScore === 100 ? "text-success" : seoScore >= 70 ? "text-warning" : "text-error"}`}>
              {seoScore} / 100
            </span>
          </div>
        </div>
      </div>

      {/* WORKSPACE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* --- LEFT PANE: SEO INPUT FORM --- */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          <div className="bg-base-200/40 p-5 sm:p-6 rounded-[1.5rem] border border-base-300 shadow-sm flex flex-col gap-5">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-foreground/70 uppercase flex items-center gap-1.5 ml-1">
                  <Globe size={14} className="text-primary"/> Site Name
                </label>
                <input 
                  type="text" value={siteName} onChange={(e) => setSiteName(e.target.value)}
                  className="w-full bg-base-100 border border-base-300 rounded-xl py-3 px-4 text-sm font-medium text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-inner"
                  placeholder="Your Brand"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-foreground/70 uppercase flex items-center gap-1.5 ml-1">
                  <Link2 size={14} className="text-primary"/> Target URL
                </label>
                <input 
                  type="url" value={targetUrl} onChange={(e) => setTargetUrl(e.target.value)}
                  className="w-full bg-base-100 border border-base-300 rounded-xl py-3 px-4 text-sm font-medium text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-inner"
                  placeholder="https://yoursite.com"
                />
              </div>
            </div>

            {/* Page Title */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between ml-1">
                <label className="text-[10px] font-bold text-foreground/70 uppercase flex items-center gap-1.5">
                  <Type size={14} className="text-primary"/> SEO Title
                </label>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${(title.length < 30 || title.length > 60) ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'}`}>
                  {title.length} / 60
                </span>
              </div>
              <input 
                type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                className={`w-full bg-base-100 border rounded-xl py-3 px-4 text-sm font-medium text-foreground outline-none focus:ring-1 shadow-inner transition-colors ${title.length > 60 ? 'border-error/50 focus:border-error focus:ring-error' : 'border-base-300 focus:border-primary focus:ring-primary'}`}
                placeholder="Page Title"
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between ml-1">
                <label className="text-[10px] font-bold text-foreground/70 uppercase flex items-center gap-1.5">
                  <FileText size={14} className="text-primary"/> Meta Description
                </label>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${(description.length < 120 || description.length > 155) ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'}`}>
                  {description.length} / 155
                </span>
              </div>
              <textarea 
                value={description} onChange={(e) => setDescription(e.target.value)} rows={4}
                className={`w-full bg-base-100 border rounded-xl py-3 px-4 text-sm font-medium text-foreground outline-none focus:ring-1 shadow-inner resize-none transition-colors ${description.length > 155 ? 'border-error/50 focus:border-error focus:ring-error' : 'border-base-300 focus:border-primary focus:ring-primary'}`}
                placeholder="Write a compelling description..."
              />
            </div>

            {/* Main Image Upload */}
            <div className="flex flex-col gap-1.5 border-t border-base-300 pt-5 mt-1">
              <label className="text-[10px] font-bold text-foreground/70 uppercase flex items-center justify-between ml-1">
                <span className="flex items-center gap-1.5"><ImageIcon size={14} className="text-primary"/> Open Graph Image</span>
                {imageUrl && <button onClick={removeImage} className="text-error hover:text-error/70 flex items-center gap-1"><Trash2 size={12}/> Clear</button>}
              </label>
              
              {!imageUrl ? (
                <div 
                  className={`flex flex-col items-center justify-center w-full h-36 rounded-xl border-2 border-dashed transition-all ease-out bg-base-100 ${isDragging ? "border-primary bg-primary/5 scale-[1.02]" : "border-base-300 hover:border-primary/50 hover:bg-base-200/50"}`}
                  onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}
                >
                  <UploadCloud size={24} className={isDragging ? "text-primary animate-bounce" : "text-foreground/40"} />
                  <p className="text-[10px] text-foreground/50 font-medium mt-2 mb-3 px-4 text-center">Drag & Drop local image (1200x630)</p>
                  <label className="cursor-pointer">
                    <input type="file" accept="image/*" onChange={(e) => { if(e.target.files?.length > 0) processImage(e.target.files[0]) }} className="hidden" ref={fileInputRef} />
                    <span className="btn btn-sm bg-base-200 border-base-300 text-foreground/70 hover:text-foreground rounded-lg text-[10px] font-bold shadow-sm">Browse</span>
                  </label>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <div className="relative w-full aspect-[1.91/1] rounded-xl overflow-hidden border border-base-300 shadow-sm group">
                    <img src={imageUrl} alt="OG Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <label className="cursor-pointer btn btn-sm bg-white/20 hover:bg-white/30 text-white border-none backdrop-blur-sm rounded-lg text-xs font-bold">
                        <input type="file" accept="image/*" onChange={(e) => { if(e.target.files?.length > 0) processImage(e.target.files[0]) }} className="hidden" />
                        Replace Image
                      </label>
                    </div>
                  </div>
                  {imageWarning && (
                    <div className="flex items-start gap-2 bg-warning/10 border border-warning/30 p-2 rounded-lg text-[10px] font-medium text-warning">
                      <AlertTriangle size={14} className="shrink-0" />
                      <span>{imageWarning}</span>
                    </div>
                  )}
                </div>
              )}
              
              {/* Favicon Quick Upload */}
              <div className="flex items-center justify-between bg-base-100 border border-base-300 p-2 rounded-xl mt-2 shadow-inner">
                <span className="text-[10px] font-bold text-foreground/60 uppercase ml-2 flex items-center gap-2">
                  {faviconUrl ? <img src={faviconUrl} className="w-4 h-4 rounded-sm object-cover" alt="fav" /> : <Globe size={14}/>}
                  Custom Favicon
                </span>
                <label className="cursor-pointer btn btn-xs bg-base-200 hover:bg-base-300 text-foreground/70 border-none rounded">
                  <input type="file" accept="image/*" onChange={(e) => { if(e.target.files?.length > 0) processFavicon(e.target.files[0]) }} className="hidden" ref={faviconInputRef} />
                  Upload
                </label>
              </div>

            </div>
          </div>
        </div>

        {/* --- RIGHT PANE: LIVE PREVIEWS --- */}
        <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6 h-fit">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-2">
              <Monitor size={16} className="text-primary"/> Platform Mockups
            </h3>
            
            {/* Theme Toggle */}
            <div className="flex items-center gap-2 bg-base-200/50 p-1 rounded-xl border border-base-300">
               <button onClick={() => setPreviewTheme('light')} className={`p-1.5 rounded-lg transition-colors ${previewTheme === 'light' ? 'bg-white shadow-sm text-foreground' : 'text-foreground/40 hover:text-foreground'}`}><Sun size={14}/></button>
               <button onClick={() => setPreviewTheme('dark')} className={`p-1.5 rounded-lg transition-colors ${previewTheme === 'dark' ? 'bg-[#1e1e1e] shadow-sm text-white' : 'text-foreground/40 hover:text-foreground'}`}><Moon size={14}/></button>
            </div>
          </div>

          {/* Platform Tabs */}
          <div className="flex overflow-x-auto custom-scrollbar bg-base-100 p-1.5 rounded-xl border border-base-300 shadow-sm w-full gap-1">
            <button onClick={() => setActiveTab('google')} className={`flex-1 min-w-[90px] py-2 rounded-lg text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${activeTab === 'google' ? 'bg-base-200 shadow-sm text-foreground' : 'text-foreground/50 hover:text-foreground'}`}><Globe size={14}/> Google</button>
            <button onClick={() => setActiveTab('twitter')} className={`flex-1 min-w-[90px] py-2 rounded-lg text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${activeTab === 'twitter' ? 'bg-[#1DA1F2]/10 text-[#1DA1F2]' : 'text-foreground/50 hover:text-foreground'}`}><FaTwitter size={14}/> Twitter</button>
            <button onClick={() => setActiveTab('facebook')} className={`flex-1 min-w-[90px] py-2 rounded-lg text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${activeTab === 'facebook' ? 'bg-[#1877F2]/10 text-[#1877F2]' : 'text-foreground/50 hover:text-foreground'}`}><FaFacebook size={14}/> Meta</button>
            <button onClick={() => setActiveTab('linkedin')} className={`flex-1 min-w-[90px] py-2 rounded-lg text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${activeTab === 'linkedin' ? 'bg-[#0A66C2]/10 text-[#0A66C2]' : 'text-foreground/50 hover:text-foreground'}`}><FaLinkedin size={14}/> LinkedIn</button>
            <button onClick={() => setActiveTab('discord')} className={`flex-1 min-w-[90px] py-2 rounded-lg text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${activeTab === 'discord' ? 'bg-[#5865F2]/10 text-[#5865F2]' : 'text-foreground/50 hover:text-foreground'}`}><MessageSquare size={14}/> Discord</button>
          </div>

          <div className={`w-full flex flex-col items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] rounded-[1.5rem] border border-base-300 shadow-inner p-4 sm:p-8 min-h-[420px] overflow-hidden transition-colors duration-300 ${previewTheme === 'dark' ? 'bg-[#121212]' : 'bg-base-200/50'}`}>
            
            {/* TWITTER CARD TOGGLE (God Tier Feature) */}
            {activeTab === 'twitter' && (
              <div className="flex bg-base-100 p-1 rounded-xl border border-base-300 shadow-sm mb-6 z-10 w-[280px]">
                <button onClick={() => setTwitterCardType('summary_large_image')} className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold transition-all ${twitterCardType === 'summary_large_image' ? 'bg-base-200 shadow-sm text-foreground' : 'text-foreground/50'}`}>Large Image Card</button>
                <button onClick={() => setTwitterCardType('summary')} className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold transition-all ${twitterCardType === 'summary' ? 'bg-base-200 shadow-sm text-foreground' : 'text-foreground/50'}`}>Small Square Card</button>
              </div>
            )}

            {/* GOOGLE MOCKUP */}
            {activeTab === 'google' && (
              <div className={`${previewTheme === 'dark' ? 'bg-[#202124] border-[#3c4043]' : 'bg-white border-gray-200'} w-full max-w-[600px] p-5 rounded-xl shadow-md border flex flex-col font-sans text-left animate-in fade-in zoom-in-95 duration-200`}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden shrink-0">
                    {faviconUrl ? <img src={faviconUrl} className="w-full h-full object-cover" alt="favicon"/> : <Globe size={14} className="text-gray-500"/>}
                  </div>
                  <div className="flex flex-col leading-tight">
                    <span className={`text-[14px] ${previewTheme === 'dark' ? 'text-[#dadce0]' : 'text-[#202124]'} font-normal truncate max-w-[300px]`}>{siteName || "Your Website"}</span>
                    <span className={`text-[12px] ${previewTheme === 'dark' ? 'text-[#bdc1c6]' : 'text-[#4d5156]'} truncate max-w-[300px]`}>{formatGoogleUrl(displayUrl)}</span>
                  </div>
                </div>
                <h3 className={`text-[20px] leading-[1.3] ${previewTheme === 'dark' ? 'text-[#8ab4f8]' : 'text-[#1a0dab]'} font-normal hover:underline cursor-pointer line-clamp-1 break-all mb-1`}>
                  {title || "Page Title"}
                </h3>
                <p className={`text-[14px] leading-[1.58] ${previewTheme === 'dark' ? 'text-[#bdc1c6]' : 'text-[#4d5156]'} line-clamp-2 break-words`}>
                  {description || "Page description will appear here..."}
                </p>
              </div>
            )}

            {/* TWITTER MOCKUP */}
            {activeTab === 'twitter' && twitterCardType === 'summary_large_image' && (
              <div className={`${previewTheme === 'dark' ? 'bg-[#000000] border-[#2f3336]' : 'bg-white border-gray-200 hover:bg-gray-50'} w-full max-w-[500px] rounded-2xl shadow-sm border flex flex-col font-sans text-left animate-in fade-in zoom-in-95 duration-200 overflow-hidden cursor-pointer transition-colors`}>
                <div className={`w-full aspect-[1.91/1] ${previewTheme === 'dark' ? 'bg-[#2f3336] border-[#2f3336]' : 'bg-gray-200 border-gray-200'} border-b relative`}>
                  {imageUrl ? <img src={imageUrl} alt="Twitter Card" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-400"><ImageIcon size={32}/></div>}
                </div>
                <div className="p-3 flex flex-col">
                  <span className={`text-[13px] ${previewTheme === 'dark' ? 'text-[#71767b]' : 'text-[#536471]'} mb-0.5 lowercase truncate`}>{domainOnly()}</span>
                  <span className={`text-[15px] font-bold ${previewTheme === 'dark' ? 'text-[#e7e9ea]' : 'text-[#0f1419]'} leading-tight line-clamp-1 mb-1`}>{title || "Page Title"}</span>
                  <span className={`text-[14px] ${previewTheme === 'dark' ? 'text-[#71767b]' : 'text-[#536471]'} leading-snug line-clamp-2`}>{description || "Description"}</span>
                </div>
              </div>
            )}

            {/* TWITTER SMALL MOCKUP */}
            {activeTab === 'twitter' && twitterCardType === 'summary' && (
              <div className={`${previewTheme === 'dark' ? 'bg-[#000000] border-[#2f3336]' : 'bg-white border-gray-200 hover:bg-gray-50'} w-full max-w-[500px] rounded-2xl shadow-sm border flex font-sans text-left animate-in fade-in zoom-in-95 duration-200 overflow-hidden cursor-pointer transition-colors`}>
                <div className={`w-[130px] h-[130px] shrink-0 ${previewTheme === 'dark' ? 'bg-[#2f3336] border-[#2f3336]' : 'bg-gray-200 border-gray-200'} border-r relative`}>
                  {imageUrl ? <img src={imageUrl} alt="Twitter Card" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-400"><ImageIcon size={24}/></div>}
                </div>
                <div className="p-3 flex flex-col justify-center overflow-hidden">
                  <span className={`text-[15px] font-bold ${previewTheme === 'dark' ? 'text-[#e7e9ea]' : 'text-[#0f1419]'} leading-tight line-clamp-1 mb-1`}>{title || "Page Title"}</span>
                  <span className={`text-[14px] ${previewTheme === 'dark' ? 'text-[#71767b]' : 'text-[#536471]'} leading-snug line-clamp-2 mb-1`}>{description || "Description"}</span>
                  <span className={`text-[13px] ${previewTheme === 'dark' ? 'text-[#71767b]' : 'text-[#536471]'} flex items-center gap-1 lowercase truncate`}><Link2 size={12}/> {domainOnly()}</span>
                </div>
              </div>
            )}

            {/* FACEBOOK MOCKUP */}
            {activeTab === 'facebook' && (
              <div className={`${previewTheme === 'dark' ? 'bg-[#242526] border-[#3E4042]' : 'bg-white border-gray-300'} w-full max-w-[500px] rounded-lg shadow-sm border flex flex-col font-sans text-left animate-in fade-in zoom-in-95 duration-200 cursor-pointer`}>
                <div className={`w-full aspect-[1.91/1] ${previewTheme === 'dark' ? 'bg-[#3E4042]' : 'bg-gray-200'} relative`}>
                  {imageUrl ? <img src={imageUrl} alt="Facebook Post" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-400"><ImageIcon size={32}/></div>}
                </div>
                <div className={`p-3 flex flex-col border-t ${previewTheme === 'dark' ? 'bg-[#242526] border-[#3E4042]' : 'bg-[#F0F2F5] border-gray-200'}`}>
                  <span className={`text-[12px] ${previewTheme === 'dark' ? 'text-[#B0B3B8]' : 'text-[#65676B]'} uppercase tracking-wide truncate mb-1`}>{domainOnly()}</span>
                  <span className={`text-[16px] font-bold ${previewTheme === 'dark' ? 'text-[#E4E6EB]' : 'text-[#050505]'} leading-tight line-clamp-1 mb-1`}>{title || "Page Title"}</span>
                  <span className={`text-[14px] ${previewTheme === 'dark' ? 'text-[#B0B3B8]' : 'text-[#65676B]'} leading-snug line-clamp-1`}>{description || "Description"}</span>
                </div>
              </div>
            )}

            {/* LINKEDIN MOCKUP */}
            {activeTab === 'linkedin' && (
              <div className={`${previewTheme === 'dark' ? 'bg-[#1D2226] border-[#38434F]' : 'bg-white border-gray-300'} w-full max-w-[500px] shadow-sm border flex flex-col font-sans text-left animate-in fade-in zoom-in-95 duration-200 cursor-pointer`}>
                <div className={`w-full aspect-[1.91/1] ${previewTheme === 'dark' ? 'bg-[#38434F]' : 'bg-gray-200'} relative`}>
                  {imageUrl ? <img src={imageUrl} alt="LinkedIn Post" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-400"><ImageIcon size={32}/></div>}
                </div>
                <div className={`p-3 flex flex-col border-t ${previewTheme === 'dark' ? 'bg-[#1D2226] border-[#38434F]' : 'bg-[#EEF3F8] border-gray-200'}`}>
                  <span className={`text-[16px] font-bold ${previewTheme === 'dark' ? 'text-[#FFFFFF]' : 'text-[#000000]'} leading-tight line-clamp-1 mb-1`}>{title || "Page Title"}</span>
                  <span className={`text-[12px] ${previewTheme === 'dark' ? 'text-[#FFFFFF99]' : 'text-[#00000099]'} uppercase tracking-wide truncate`}>{domainOnly()}</span>
                </div>
              </div>
            )}

            {/* DISCORD MOCKUP */}
            {activeTab === 'discord' && (
              <div className={`w-full max-w-[500px] flex animate-in fade-in zoom-in-95 duration-200 rounded overflow-hidden shadow-sm`}>
                <div className="w-1 min-h-full bg-[#5865F2] shrink-0"></div>
                <div className={`${previewTheme === 'dark' ? 'bg-[#2B2D31]' : 'bg-[#F2F3F5]'} p-4 flex flex-col font-sans text-left w-full`}>
                   <span className={`text-xs ${previewTheme === 'dark' ? 'text-[#DBDEE1]' : 'text-[#4E5058]'} font-bold mb-1 truncate`}>{siteName || "Site Name"}</span>
                   <span className="text-[16px] font-bold text-[#00A8FC] hover:underline cursor-pointer leading-tight mb-2 line-clamp-1">{title || "Page Title"}</span>
                   <span className={`text-[14px] ${previewTheme === 'dark' ? 'text-[#DBDEE1]' : 'text-[#313338]'} leading-snug line-clamp-3 mb-4`}>{description || "Description goes here"}</span>
                   <div className="w-full max-w-[400px] aspect-[1.91/1] rounded-lg overflow-hidden bg-[#1E1F22] relative border border-black/10 shadow-sm">
                     {imageUrl ? <img src={imageUrl} alt="Discord Embed" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-500"><ImageIcon size={24}/></div>}
                   </div>
                </div>
              </div>
            )}
          </div>

          {/* DEVELOPER EXPORT ENGINE */}
          <div className="bg-[#0F172A] rounded-[1.5rem] border border-gray-800 shadow-xl overflow-hidden flex flex-col mt-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-black/40 border-b border-gray-800 p-3 sm:p-4 gap-3">
              <div className="flex bg-gray-800/50 p-1 rounded-lg w-full sm:w-auto">
                <button onClick={() => setExportFormat('html')} className={`flex-1 sm:flex-none px-4 py-1.5 rounded-md text-[10px] sm:text-xs font-bold transition-all ${exportFormat === 'html' ? 'bg-gray-700 text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}>HTML Tags</button>
                <button onClick={() => setExportFormat('nextjs')} className={`flex-1 sm:flex-none px-4 py-1.5 rounded-md text-[10px] sm:text-xs font-bold transition-all ${exportFormat === 'nextjs' ? 'bg-gray-700 text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}>Next.js Object</button>
              </div>
              <button onClick={copyToClipboard} className="w-full sm:w-auto btn btn-sm bg-primary hover:bg-primary/90 text-primary-content border-none rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5">
                {copied ? <CheckCircle2 size={14}/> : <Copy size={14}/>} {copied ? "Copied!" : "Copy Code"}
              </button>
            </div>
            <div className="p-4 sm:p-6 overflow-x-auto custom-scrollbar max-h-[300px]">
              <pre className="text-[11px] sm:text-xs font-mono text-emerald-400 leading-relaxed">
                <code>{exportFormat === 'html' ? generateHtmlCode() : generateNextjsCode()}</code>
              </pre>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}