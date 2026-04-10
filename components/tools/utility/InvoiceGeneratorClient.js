"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { 
  UploadCloud, 
  Trash2, 
  Plus, 
  Download, 
  Settings, 
  FileText, 
  User, 
  Building2, 
  CreditCard, 
  Calendar,
  Image as ImageIcon,
  GripVertical
} from "lucide-react";

// --- Helpers ---
const formatCurrency = (amount, currencySymbol) => {
  return `${currencySymbol}${parseFloat(amount || 0).toFixed(2)}`;
};

export default function InvoiceGeneratorClient() {
  const printRef = useRef(null);

  // --- State: Branding & Settings ---
  const [logo, setLogo] = useState(null);
  const [accentColor, setAccentColor] = useState("#3B82F6"); 
  const [currency, setCurrency] = useState("$");

  // --- State: Details ---
  const [invoiceNumber, setInvoiceNumber] = useState("INV-001");
  const [issueDate, setIssueDate] = useState(new Date().toISOString().split("T")[0]);
  const [dueDate, setDueDate] = useState("");
  
  // --- State: Parties ---
  const [fromDetails, setFromDetails] = useState({ name: "", address: "", email: "", phone: "" });
  const [toDetails, setToDetails] = useState({ name: "", address: "", email: "" });

  // --- State: Line Items ---
  const [items, setItems] = useState([
    { id: 1, description: "Web Development Services", quantity: 1, rate: 1500 }
  ]);

  // --- State: Financials ---
  const [taxRate, setTaxRate] = useState(0);
  const [discountRate, setDiscountRate] = useState(0);
  const [amountPaid, setAmountPaid] = useState(0);

  // --- State: Footer ---
  const [notes, setNotes] = useState("Thank you for your business!");
  const [terms, setTerms] = useState("Payment is due within 30 days.");

  const [isGenerating, setIsGenerating] = useState(false);

  // --- Persistence (Local Storage) ---
  useEffect(() => {
    const savedFrom = localStorage.getItem("invoice_fromDetails");
    const savedLogo = localStorage.getItem("invoice_logo");
    const savedColor = localStorage.getItem("invoice_accentColor");

    if (savedFrom) setFromDetails(JSON.parse(savedFrom));
    if (savedLogo) setLogo(savedLogo);
    if (savedColor) setAccentColor(savedColor);
  }, []);

  const handleFromDetailsChange = (field, value) => {
    const updated = { ...fromDetails, [field]: value };
    setFromDetails(updated);
    localStorage.setItem("invoice_fromDetails", JSON.stringify(updated));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setLogo(base64String);
        localStorage.setItem("invoice_logo", base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveLogo = () => {
    setLogo(null);
    localStorage.removeItem("invoice_logo");
  };

  // --- Item Management ---
  const addItem = () => {
    setItems([...items, { id: Date.now(), description: "", quantity: 1, rate: 0 }]);
  };

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const updateItem = (id, field, value) => {
    setItems(items.map((item) => 
      item.id === id ? { ...item, [field]: field === 'description' ? value : parseFloat(value) || 0 } : item
    ));
  };

  const moveItem = (index, direction) => {
    if (index + direction < 0 || index + direction >= items.length) return;
    const newItems = [...items];
    const temp = newItems[index];
    newItems[index] = newItems[index + direction];
    newItems[index + direction] = temp;
    setItems(newItems);
  };

  // --- Smart Calculations ---
  const { subtotal, discountAmount, taxAmount, totalDue, balanceDue } = useMemo(() => {
    const sub = items.reduce((acc, item) => acc + ((item.quantity || 0) * (item.rate || 0)), 0);
    const disc = sub * ((discountRate || 0) / 100);
    const taxable = sub - disc;
    const tax = taxable * ((taxRate || 0) / 100);
    const total = taxable + tax;
    const balance = total - (amountPaid || 0);

    return { subtotal: sub, discountAmount: disc, taxAmount: tax, totalDue: total, balanceDue: balance };
  }, [items, discountRate, taxRate, amountPaid]);

  // --- PDF Export Engine ---
  const generatePDF = async () => {
    if (!printRef.current) return;
    setIsGenerating(true);

    try {
      const canvas = await html2canvas(printRef.current, {
        scale: 2, 
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
        windowWidth: 794 // Force A4 width for the capture
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Invoice_${invoiceNumber || "Draft"}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto glow-border bg-base-100 p-4 sm:p-6 md:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl border border-base-200/60">
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6 sm:mb-8 border-b border-base-200 pb-5 sm:pb-6">
        <div className="text-center md:text-left w-full md:w-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">Invoice Generator</h2>
          <p className="text-xs sm:text-sm text-foreground/60 font-medium mt-1">Create, preview, and export professional PDFs locally.</p>
        </div>
        <button 
          onClick={generatePDF}
          disabled={isGenerating}
          className="w-full md:w-auto btn bg-primary text-white hover:bg-primary/90 border-none shadow-xl shadow-primary/20 px-8 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isGenerating ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <Download size={20} />}
          {isGenerating ? "Generating..." : "Download PDF"}
        </button>
      </div>

      {/* Dual Pane Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        
        {/* --- LEFT PANE: CONTROLS --- */}
        <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6 lg:max-h-[850px] lg:overflow-y-auto pr-0 lg:pr-2 custom-scrollbar">
          
          {/* Section: Branding */}
          <div className="bg-base-200/40 p-4 sm:p-5 rounded-2xl border border-base-300 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/80 mb-3 flex items-center gap-2">
              <Settings size={14} className="text-primary"/> Branding & Setup
            </h3>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="text-[10px] font-bold uppercase text-foreground/60 mb-1 block">Company Logo</label>
                {logo ? (
                  <div className="relative w-full h-16 sm:h-20 bg-base-100 rounded-xl border border-base-300 flex items-center justify-center overflow-hidden group">
                    <img src={logo} alt="Logo" className="max-h-full max-w-full object-contain p-2" />
                    <button onClick={handleRemoveLogo} className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ) : (
                  <label className="w-full h-16 sm:h-20 bg-base-100 rounded-xl border-2 border-dashed border-base-300 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 hover:bg-base-200/50 transition-colors">
                    <UploadCloud size={18} className="text-foreground/40 mb-1" />
                    <span className="text-[10px] font-bold text-foreground/60">Upload Logo</span>
                    <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                  </label>
                )}
              </div>
              <div className="flex-1 flex flex-col gap-3">
                <div>
                  <label className="text-[10px] font-bold uppercase text-foreground/60 mb-1 block">Accent Color</label>
                  <div className="flex items-center gap-2 bg-base-100 p-1 rounded-xl border border-base-300">
                    <input type="color" value={accentColor} onChange={(e) => {setAccentColor(e.target.value); localStorage.setItem("invoice_accentColor", e.target.value);}} className="w-8 h-8 rounded cursor-pointer border-none bg-transparent" />
                    <span className="text-xs font-mono text-foreground/80">{accentColor}</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-foreground/60 mb-1 block">Currency</label>
                  <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-full bg-base-100 border border-base-300 rounded-xl p-2 text-sm font-bold text-foreground outline-none focus:border-primary">
                    <option value="$">USD / CAD ($)</option>
                    <option value="£">GBP (£)</option>
                    <option value="€">EUR (€)</option>
                    <option value="₹">INR (₹)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Details */}
          <div className="bg-base-200/40 p-4 sm:p-5 rounded-2xl border border-base-300 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/80 mb-3 flex items-center gap-2">
              <Calendar size={14} className="text-primary"/> Invoice Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="text-[10px] font-bold uppercase text-foreground/60 mb-1 block">Invoice Number</label>
                <input type="text" value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} className="w-full bg-base-100 border border-base-300 rounded-xl p-2.5 text-sm font-bold text-foreground outline-none focus:border-primary" />
              </div>
              <div className="hidden sm:block"></div>
              <div>
                <label className="text-[10px] font-bold uppercase text-foreground/60 mb-1 block">Issue Date</label>
                <input type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} className="w-full bg-base-100 border border-base-300 rounded-xl p-2.5 text-sm text-foreground outline-none focus:border-primary" />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-foreground/60 mb-1 block">Due Date</label>
                <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full bg-base-100 border border-base-300 rounded-xl p-2.5 text-sm text-foreground outline-none focus:border-primary" />
              </div>
            </div>
          </div>

          {/* Section: Parties */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-base-200/40 p-4 sm:p-5 rounded-2xl border border-base-300 shadow-sm flex flex-col gap-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-2">
                <Building2 size={14} className="text-primary"/> Billed By
              </h3>
              <input type="text" placeholder="Your Company Name" value={fromDetails.name} onChange={(e) => handleFromDetailsChange('name', e.target.value)} className="w-full bg-base-100 border border-base-300 rounded-lg p-2 text-sm text-foreground outline-none focus:border-primary font-bold" />
              <input type="text" placeholder="Your Email" value={fromDetails.email} onChange={(e) => handleFromDetailsChange('email', e.target.value)} className="w-full bg-base-100 border border-base-300 rounded-lg p-2 text-sm text-foreground outline-none focus:border-primary" />
              <input type="text" placeholder="Your Phone" value={fromDetails.phone} onChange={(e) => handleFromDetailsChange('phone', e.target.value)} className="w-full bg-base-100 border border-base-300 rounded-lg p-2 text-sm text-foreground outline-none focus:border-primary" />
              <textarea placeholder="Your Address" value={fromDetails.address} onChange={(e) => handleFromDetailsChange('address', e.target.value)} className="w-full bg-base-100 border border-base-300 rounded-lg p-2 text-sm text-foreground outline-none focus:border-primary resize-none h-16 sm:h-20" />
            </div>

            <div className="bg-base-200/40 p-4 sm:p-5 rounded-2xl border border-base-300 shadow-sm flex flex-col gap-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-2">
                <User size={14} className="text-primary"/> Billed To
              </h3>
              <input type="text" placeholder="Client Company Name" value={toDetails.name} onChange={(e) => setToDetails({...toDetails, name: e.target.value})} className="w-full bg-base-100 border border-base-300 rounded-lg p-2 text-sm text-foreground outline-none focus:border-primary font-bold" />
              <input type="text" placeholder="Client Email" value={toDetails.email} onChange={(e) => setToDetails({...toDetails, email: e.target.value})} className="w-full bg-base-100 border border-base-300 rounded-lg p-2 text-sm text-foreground outline-none focus:border-primary" />
              <textarea placeholder="Client Address" value={toDetails.address} onChange={(e) => setToDetails({...toDetails, address: e.target.value})} className="w-full bg-base-100 border border-base-300 rounded-lg p-2 text-sm text-foreground outline-none focus:border-primary resize-none h-24 sm:h-auto sm:flex-1" />
            </div>
          </div>

          {/* Section: Line Items */}
          <div className="bg-base-200/40 p-4 sm:p-5 rounded-2xl border border-base-300 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/80 mb-3 flex items-center gap-2">
              <FileText size={14} className="text-primary"/> Line Items
            </h3>
            <div className="flex flex-col gap-2.5">
              {items.map((item, index) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center gap-2 bg-base-100 p-2 sm:p-3 rounded-xl border border-base-300 relative group">
                  
                  <div className="flex items-center w-full sm:w-auto flex-1 gap-2">
                    <div className="flex flex-col gap-1 items-center justify-center text-base-300 group-hover:text-base-content/30 transition-colors hidden sm:flex px-1 cursor-grab">
                      <button onClick={() => moveItem(index, -1)} disabled={index === 0} className="hover:text-primary disabled:opacity-30"><GripVertical size={14}/></button>
                    </div>
                    <input type="text" placeholder="Item Description" value={item.description} onChange={(e) => updateItem(item.id, 'description', e.target.value)} className="w-full bg-transparent p-1 text-sm font-bold text-foreground outline-none placeholder:font-normal" />
                  </div>
                  
                  <div className="flex items-center gap-2 w-full sm:w-auto pl-2 sm:pl-0 border-t border-base-200 sm:border-none pt-2 sm:pt-0">
                    <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-foreground/60 w-20">
                      Qty: <input type="number" min="1" value={item.quantity} onChange={(e) => updateItem(item.id, 'quantity', e.target.value)} className="w-full bg-base-200 border border-base-300 rounded p-1 text-foreground outline-none" />
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-foreground/60 flex-1 sm:w-28">
                      Rate: 
                      <div className="relative w-full">
                        <span className="absolute left-2 top-1/2 -translate-y-1/2 opacity-70">{currency}</span>
                        <input type="number" min="0" value={item.rate} onChange={(e) => updateItem(item.id, 'rate', e.target.value)} className="w-full bg-base-200 border border-base-300 rounded p-1 pl-5 text-foreground outline-none" />
                      </div>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="p-1.5 sm:p-2 text-error/60 hover:text-error hover:bg-error/10 rounded-lg transition-colors ml-auto sm:ml-0">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
              <button onClick={addItem} className="flex items-center justify-center gap-2 py-2 mt-1 border-2 border-dashed border-primary/40 text-primary hover:bg-primary/10 rounded-xl font-bold text-sm transition-colors">
                <Plus size={16} /> Add Item
              </button>
            </div>
          </div>

          {/* Section: Financials */}
          <div className="bg-base-200/40 p-4 sm:p-5 rounded-2xl border border-base-300 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/80 mb-3 flex items-center gap-2">
              <CreditCard size={14} className="text-primary"/> Financials
            </h3>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <div>
                <label className="text-[10px] font-bold uppercase text-foreground/60 mb-1 block">Tax Rate</label>
                <div className="relative">
                  <input type="number" min="0" value={taxRate || ""} onChange={(e) => setTaxRate(parseFloat(e.target.value))} placeholder="0" className="w-full bg-base-100 border border-base-300 rounded-xl p-2 text-sm font-bold text-foreground outline-none focus:border-primary pr-6" />
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-foreground/60 font-bold text-xs">%</span>
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-foreground/60 mb-1 block">Discount</label>
                <div className="relative">
                  <input type="number" min="0" value={discountRate || ""} onChange={(e) => setDiscountRate(parseFloat(e.target.value))} placeholder="0" className="w-full bg-base-100 border border-base-300 rounded-xl p-2 text-sm font-bold text-foreground outline-none focus:border-primary pr-6" />
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-foreground/60 font-bold text-xs">%</span>
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-foreground/60 mb-1 block">Paid</label>
                <div className="relative">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-foreground/60 font-bold text-sm">{currency}</span>
                  <input type="number" min="0" value={amountPaid || ""} onChange={(e) => setAmountPaid(parseFloat(e.target.value))} placeholder="0" className="w-full bg-base-100 border border-base-300 rounded-xl p-2 pl-6 text-sm font-bold text-foreground outline-none focus:border-primary" />
                </div>
              </div>
            </div>
          </div>

          {/* Section: Footer */}
          <div className="bg-base-200/40 p-4 sm:p-5 rounded-2xl border border-base-300 shadow-sm flex flex-col gap-3">
            <div>
              <label className="text-[10px] font-bold uppercase text-foreground/60 mb-1 block">Notes</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full bg-base-100 border border-base-300 rounded-xl p-2 text-sm text-foreground outline-none focus:border-primary resize-none h-16" />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase text-foreground/60 mb-1 block">Terms & Conditions</label>
              <textarea value={terms} onChange={(e) => setTerms(e.target.value)} className="w-full bg-base-100 border border-base-300 rounded-xl p-2 text-sm text-foreground outline-none focus:border-primary resize-none h-16" />
            </div>
          </div>

        </div>

        {/* --- RIGHT PANE: LIVE PREVIEW --- */}
        <div className="lg:col-span-7 bg-base-200/30 rounded-[1.5rem] sm:rounded-[2rem] p-4 sm:p-6 lg:p-8 flex justify-center items-start overflow-hidden border border-base-200 relative bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMCwwLDAsMC4wNSkiLz48L3N2Zz4=')]">
          
          {/* CSS Scale Wrapper for Mobile Responsiveness */}
          <div className="w-full overflow-x-auto flex justify-center custom-scrollbar pb-4">
            
            {/* The A4 Canvas Container (Strict Hex Colors Only for html2canvas) */}
            <div className="shadow-2xl flex flex-col shrink-0">
              <div 
                ref={printRef}
                className="w-[794px] min-h-[1123px] flex flex-col relative origin-top-left"
                style={{ backgroundColor: "#ffffff", color: "#111827" }} 
              >
                {/* Top Color Accent Bar */}
                <div className="h-4 w-full" style={{ backgroundColor: accentColor }}></div>

                <div className="p-10 sm:p-12 flex flex-col flex-1">
                  
                  {/* Header: Logo & Title */}
                  <div className="flex justify-between items-start mb-12">
                    <div className="w-1/2 pr-4">
                      {logo ? (
                        <img src={logo} alt="Company Logo" className="max-h-24 max-w-[250px] object-contain" />
                      ) : (
                        <div className="h-16 w-32 flex flex-col items-center justify-center rounded-lg" style={{ backgroundColor: '#f3f4f6', border: '2px dashed #d1d5db', color: '#9ca3af' }}>
                          <ImageIcon size={20} className="mb-1"/>
                          <span style={{ fontSize: '10px', fontWeight: 'bold' }}>YOUR LOGO</span>
                        </div>
                      )}
                    </div>
                    <div className="w-1/2 text-right">
                      <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2 uppercase" style={{ color: accentColor }}>Invoice</h1>
                      <div className="text-sm font-medium mb-1" style={{ color: '#6b7280' }}>
                        Invoice Number: <span style={{ color: '#111827', fontWeight: 'bold' }}>{invoiceNumber || "—"}</span>
                      </div>
                      <div className="text-sm font-medium mb-1" style={{ color: '#6b7280' }}>
                        Issue Date: <span style={{ color: '#111827', fontWeight: 'bold' }}>{issueDate || "—"}</span>
                      </div>
                      {dueDate && (
                        <div className="text-sm font-medium" style={{ color: '#6b7280' }}>
                          Due Date: <span style={{ color: '#111827', fontWeight: 'bold' }}>{dueDate}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Addresses */}
                  <div className="flex justify-between items-start mb-12 gap-8">
                    <div className="w-1/2">
                      <h4 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#9ca3af' }}>Billed By</h4>
                      <div className="text-base font-bold mb-1" style={{ color: '#111827' }}>{fromDetails.name || "Your Company Name"}</div>
                      <div className="text-sm whitespace-pre-line leading-relaxed" style={{ color: '#4b5563' }}>{fromDetails.address || "Your Address"}</div>
                      {fromDetails.email && <div className="text-sm mt-1" style={{ color: '#4b5563' }}>{fromDetails.email}</div>}
                      {fromDetails.phone && <div className="text-sm" style={{ color: '#4b5563' }}>{fromDetails.phone}</div>}
                    </div>
                    <div className="w-1/2">
                      <h4 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#9ca3af' }}>Billed To</h4>
                      <div className="text-base font-bold mb-1" style={{ color: '#111827' }}>{toDetails.name || "Client Name"}</div>
                      <div className="text-sm whitespace-pre-line leading-relaxed" style={{ color: '#4b5563' }}>{toDetails.address || "Client Address"}</div>
                      {toDetails.email && <div className="text-sm mt-1" style={{ color: '#4b5563' }}>{toDetails.email}</div>}
                    </div>
                  </div>

                  {/* Line Items Table */}
                  <div className="mb-8 flex-1">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr>
                          <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider w-3/5 rounded-l-lg" style={{ backgroundColor: accentColor, color: '#ffffff' }}>Description</th>
                          <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-center" style={{ backgroundColor: accentColor, color: '#ffffff' }}>Qty</th>
                          <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-right" style={{ backgroundColor: accentColor, color: '#ffffff' }}>Rate</th>
                          <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-right rounded-r-lg" style={{ backgroundColor: accentColor, color: '#ffffff' }}>Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {items.map((item) => (
                          <tr key={item.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                            <td className="py-4 px-4 text-sm" style={{ color: '#1f2937' }}>{item.description || "Item description"}</td>
                            <td className="py-4 px-4 text-sm text-center" style={{ color: '#1f2937' }}>{item.quantity}</td>
                            <td className="py-4 px-4 text-sm text-right" style={{ color: '#1f2937' }}>{formatCurrency(item.rate, currency)}</td>
                            <td className="py-4 px-4 text-sm font-bold text-right" style={{ color: '#111827' }}>{formatCurrency((item.quantity || 0) * (item.rate || 0), currency)}</td>
                          </tr>
                        ))}
                        {items.length === 0 && (
                          <tr>
                            <td colSpan="4" className="py-8 text-center text-sm italic" style={{ color: '#9ca3af' }}>No items added.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Totals Section */}
                  <div className="flex justify-end mb-12">
                    <div className="w-2/3 sm:w-1/2 pl-4">
                      <div className="flex justify-between py-2" style={{ borderBottom: '1px solid #f3f4f6' }}>
                        <span className="text-sm font-medium" style={{ color: '#4b5563' }}>Subtotal</span>
                        <span className="text-sm font-bold" style={{ color: '#111827' }}>{formatCurrency(subtotal, currency)}</span>
                      </div>
                      {discountRate > 0 && (
                        <div className="flex justify-between py-2" style={{ borderBottom: '1px solid #f3f4f6' }}>
                          <span className="text-sm font-medium" style={{ color: '#4b5563' }}>Discount ({discountRate}%)</span>
                          <span className="text-sm font-bold" style={{ color: '#ef4444' }}>-{formatCurrency(discountAmount, currency)}</span>
                        </div>
                      )}
                      {taxRate > 0 && (
                        <div className="flex justify-between py-2" style={{ borderBottom: '1px solid #f3f4f6' }}>
                          <span className="text-sm font-medium" style={{ color: '#4b5563' }}>Tax ({taxRate}%)</span>
                          <span className="text-sm font-bold" style={{ color: '#111827' }}>{formatCurrency(taxAmount, currency)}</span>
                        </div>
                      )}
                      <div className="flex justify-between py-3 mt-2" style={{ borderBottom: '2px solid #1f2937' }}>
                        <span className="text-base font-bold uppercase" style={{ color: '#111827' }}>Total</span>
                        <span className="text-base font-black" style={{ color: '#111827' }}>{formatCurrency(totalDue, currency)}</span>
                      </div>
                      {amountPaid > 0 && (
                        <div className="flex justify-between py-2" style={{ borderBottom: '1px solid #f3f4f6' }}>
                          <span className="text-sm font-medium" style={{ color: '#4b5563' }}>Amount Paid</span>
                          <span className="text-sm font-bold" style={{ color: '#16a34a' }}>-{formatCurrency(amountPaid, currency)}</span>
                        </div>
                      )}
                      <div className="flex justify-between py-4 mt-2 px-4 rounded-xl" style={{ backgroundColor: '#f9fafb' }}>
                        <span className="text-base sm:text-lg font-black uppercase tracking-wide" style={{ color: '#111827' }}>Balance Due</span>
                        <span className="text-xl sm:text-2xl font-black" style={{ color: accentColor }}>{formatCurrency(balanceDue, currency)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Footer: Notes & Terms */}
                  <div className="mt-auto pt-8" style={{ borderTop: '1px solid #e5e7eb' }}>
                    {notes && (
                      <div className="mb-4">
                        <h4 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#9ca3af' }}>Notes</h4>
                        <p className="text-sm whitespace-pre-line" style={{ color: '#4b5563' }}>{notes}</p>
                      </div>
                    )}
                    {terms && (
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#9ca3af' }}>Terms & Conditions</h4>
                        <p className="text-xs whitespace-pre-line" style={{ color: '#6b7280' }}>{terms}</p>
                      </div>
                    )}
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