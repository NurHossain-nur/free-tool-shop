"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  ShieldCheck, 
  Copy, 
  CheckCircle2, 
  Trash2, 
  AlertCircle,
  Clock,
  KeyRound,
  FileJson,
  Lock,
  CheckCircle,
  Info,
  ShieldAlert
} from "lucide-react";
import { jwtDecode } from "jwt-decode";

// --- Custom Syntax Highlighter ---
const highlightJSON = (jsonString) => {
  if (!jsonString) return "";
  let html = jsonString.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  html = html.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, (match) => {
    let cls = "text-[#F59E0B]"; // Numbers (Amber)
    if (/^"/.test(match)) {
      if (/:$/.test(match)) {
        cls = "text-[#38BDF8] font-medium"; // Keys (Sky Blue)
      } else {
        cls = "text-[#A3E635]"; // Strings (Lime)
      }
    } else if (/true|false/.test(match)) {
      cls = "text-[#F43F5E] font-medium"; // Booleans (Rose)
    } else if (/null/.test(match)) {
      cls = "text-[#94A3B8] italic"; // Null (Slate)
    }
    return `<span class="${cls}">${match}</span>`;
  });
  return html;
};

// --- Standard Claims Dictionary ---
const CLAIM_DEFS = {
  iss: "Issuer: Identifies the principal that issued the JWT.",
  sub: "Subject: Identifies the principal that is the subject of the JWT.",
  aud: "Audience: Identifies the recipients that the JWT is intended for.",
  exp: "Expiration Time: The exact time on or after which the JWT MUST NOT be accepted.",
  nbf: "Not Before: The time before which the JWT MUST NOT be accepted.",
  iat: "Issued At: The time at which the JWT was issued.",
  jti: "JWT ID: Provides a unique identifier for the JWT to prevent replay attacks.",
  alg: "Algorithm: The cryptographic algorithm used to secure the token.",
  typ: "Type: The media type of the token."
};

export default function JwtDecoderClient() {
  // --- State ---
  const [token, setToken] = useState("");
  const [secret, setSecret] = useState("");
  const [isSignatureValid, setIsSignatureValid] = useState(null); // null = unknown, true = valid, false = invalid
  
  const [decoded, setDecoded] = useState({
    header: null,
    payload: null,
    signature: null,
    error: null,
  });
  
  const [isCopied, setIsCopied] = useState(false);

  // Refs for synced scrolling
  const textareaRef = useRef(null);
  const backdropRef = useRef(null);

  // --- Logic: Decode JWT ---
  useEffect(() => {
    if (!token.trim()) {
      setDecoded({ header: null, payload: null, signature: null, error: null });
      setIsSignatureValid(null);
      return;
    }

    try {
      const parts = token.trim().split(".");
      if (parts.length !== 3) {
        throw new Error("A valid JWT must contain exactly 3 parts separated by dots.");
      }

      const header = jwtDecode(token, { header: true });
      const payload = jwtDecode(token);
      const signature = parts[2];

      setDecoded({
        header,
        payload,
        signature,
        error: null,
      });
    } catch (err) {
      setDecoded({
        header: null,
        payload: null,
        signature: null,
        error: "Invalid JWT Format. Please check your token.",
      });
      setIsSignatureValid(null);
    }
  }, [token]);

  // --- Logic: Cryptographic Signature Verification (HS256) ---
  useEffect(() => {
    const verifySignature = async () => {
      if (!decoded.header || !secret || decoded.header.alg !== "HS256") {
        setIsSignatureValid(null);
        return;
      }

      try {
        const parts = token.trim().split(".");
        const dataToVerify = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
        
        // Convert Base64Url signature to Uint8Array
        const sigString = parts[2].replace(/-/g, '+').replace(/_/g, '/');
        const sigPadding = '='.repeat((4 - sigString.length % 4) % 4);
        const sigBytes = atob(sigString + sigPadding);
        const sigBuffer = new Uint8Array(sigBytes.length);
        for (let i = 0; i < sigBytes.length; i++) {
          sigBuffer[i] = sigBytes.charCodeAt(i);
        }

        // Web Crypto API HMAC Verification
        const key = await crypto.subtle.importKey(
          'raw',
          new TextEncoder().encode(secret),
          { name: 'HMAC', hash: 'SHA-256' },
          false,
          ['verify']
        );

        const isValid = await crypto.subtle.verify('HMAC', key, sigBuffer, dataToVerify);
        setIsSignatureValid(isValid);
      } catch (e) {
        console.error("Verification error:", e);
        setIsSignatureValid(false);
      }
    };

    verifySignature();
  }, [token, secret, decoded.header]);

  // --- Handlers ---
  const handleScroll = (e) => {
    if (backdropRef.current) {
      backdropRef.current.scrollTop = e.target.scrollTop;
      backdropRef.current.scrollLeft = e.target.scrollLeft;
    }
  };

  const handleCopyPayload = async () => {
    if (!decoded.payload) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(decoded.payload, null, 2));
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      alert("Failed to copy payload.");
    }
  };

  const handleClear = () => {
    setToken("");
    setSecret("");
    if (textareaRef.current) textareaRef.current.focus();
  };

  const handlePasteSample = () => {
    const sample = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9." +
                   "eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMiwiZXhwIjoyNTM0MDIzMDAwfQ." +
                   "SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
    setToken(sample);
    setSecret("your-256-bit-secret"); // Intentionally incorrect secret to show invalid state
  };

  // --- Render Helpers ---
  const renderColoredToken = () => {
    if (!token) return null;
    const parts = token.split(".");
    return (
      <>
        <span className="text-rose-500">{parts[0]}</span>
        {parts.length > 1 && <span className="text-foreground/50">.</span>}
        <span className="text-purple-500">{parts[1]}</span>
        {parts.length > 2 && <span className="text-foreground/50">.</span>}
        <span className="text-[#38BDF8]">{parts.slice(2).join(".")}</span>
      </>
    );
  };

  const isTokenExpired = () => {
    if (!decoded.payload || !decoded.payload.exp) return null;
    const now = Math.floor(Date.now() / 1000);
    return decoded.payload.exp < now;
  };

  const formatTimestamp = (ts) => {
    return new Date(ts * 1000).toLocaleString(undefined, {
      year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
  };

  const renderClaimTags = (obj) => {
    if (!obj) return null;
    const standardClaims = Object.keys(obj).filter(k => CLAIM_DEFS[k]);
    if (standardClaims.length === 0) return null;

    return (
      <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-base-200">
        {standardClaims.map(claim => (
          <div key={claim} className="group relative flex items-center gap-1 bg-base-100 border border-base-200 px-2 py-1 rounded-md cursor-help">
            <span className="text-[10px] font-mono font-bold text-primary">{claim}</span>
            <Info size={10} className="text-foreground/40 group-hover:text-primary transition-colors" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-gray-900 text-white text-[11px] font-medium leading-relaxed rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 text-center shadow-xl">
              {CLAIM_DEFS[claim]}
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const editorStyles = "absolute inset-0 w-full h-full p-5 font-mono text-[13px] leading-relaxed break-all whitespace-pre-wrap outline-none tracking-wide";

  return (
    <div className="glow-border bg-base-100 p-4 sm:p-6 lg:p-8 rounded-[2rem] shadow-2xl border border-base-200/60">
      
      {/* Header & Trust Badge */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-b border-base-200 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 text-primary rounded-xl">
            <KeyRound size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-foreground tracking-tight">JWT Decoder Pro</h2>
            <p className="text-sm text-foreground/60 font-medium">Verify signatures & payloads locally</p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 bg-success/10 border border-success/20 rounded-full text-success shadow-sm">
          <ShieldCheck size={16} />
          <span className="text-[11px] font-bold uppercase tracking-wider">100% Client-Side Privacy</span>
        </div>
      </div>

      {/* Dual Pane Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[600px]">
        
        {/* LEFT PANE: Input */}
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-center mb-3 px-1">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <Lock size={16} className="text-primary"/> Encoded JWT String
            </h3>
            <div className="flex gap-2">
              <button onClick={handlePasteSample} className="text-[11px] font-bold uppercase tracking-wider text-foreground/50 hover:text-primary transition-colors bg-base-200 px-2 py-1 rounded-md">
                Load Sample
              </button>
              <button onClick={handleClear} className="text-[11px] font-bold uppercase tracking-wider text-error/70 hover:text-error transition-colors flex items-center gap-1 bg-error/10 px-2 py-1 rounded-md">
                <Trash2 size={12} /> Clear
              </button>
            </div>
          </div>

          {/* Interactive Colored Editor */}
          <div className="relative flex-1 bg-[#0F172A] border border-gray-800 rounded-2xl overflow-hidden shadow-inner min-h-[300px]">
            <div 
              ref={backdropRef}
              className={`${editorStyles} text-transparent pointer-events-none overflow-hidden z-0`}
              aria-hidden="true"
            >
              {renderColoredToken()}
            </div>
            
            <textarea
              ref={textareaRef}
              value={token}
              onChange={(e) => setToken(e.target.value)}
              onScroll={handleScroll}
              placeholder="Paste your eyJ... JWT here"
              className={`${editorStyles} bg-transparent text-transparent caret-primary resize-none z-10 focus:ring-inset focus:ring-1 focus:ring-primary/30`}
              spellCheck="false"
            />
            
            <style jsx>{`
              textarea { color: transparent !important; caret-color: #38BDF8 !important; }
              textarea::selection { background: rgba(56, 189, 248, 0.2); color: transparent; }
            `}</style>
          </div>

          {/* Secret Key Verifier (Pro Feature) */}
          {decoded.header?.alg === "HS256" && (
            <div className="mt-4 bg-base-200/50 p-4 rounded-xl border border-base-300 animate-in fade-in slide-in-from-top-2">
              <label className="text-xs font-bold text-foreground/70 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-primary" /> Verify HS256 Signature
              </label>
              <input 
                type="text" 
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                placeholder="Enter your 256-bit secret to verify..."
                className="input input-sm w-full font-mono text-sm bg-base-100 border-base-300 focus:border-primary text-foreground rounded-lg h-10"
              />
            </div>
          )}
        </div>

        {/* RIGHT PANE: Output */}
        <div className="flex flex-col h-full bg-base-200/30 rounded-2xl border border-base-300 overflow-hidden relative shadow-sm">
          
          <div className="bg-base-200 border-b border-base-300 p-3 px-5 flex justify-between items-center z-10 shrink-0">
            <h3 className="font-bold text-sm tracking-wide text-foreground flex items-center gap-2">
              <FileJson size={16} className="text-primary"/> Decoded Output
            </h3>
            
            <button 
              onClick={handleCopyPayload}
              disabled={!decoded.payload || decoded.error}
              className={`btn btn-xs rounded-md border-none ${isCopied ? "bg-emerald-500 text-white hover:bg-emerald-600" : "bg-base-100 text-foreground border-base-300 hover:bg-primary hover:text-white disabled:opacity-50"}`}
            >
              {isCopied ? <CheckCircle2 size={12} className="mr-1" /> : <Copy size={12} className="mr-1" />} 
              {isCopied ? "Copied" : "Copy Payload"}
            </button>
          </div>

          <div className="flex-1 overflow-auto p-5 space-y-6">
            
            {/* Error State */}
            {decoded.error && token.trim() && (
              <div className="bg-error/10 border border-error/20 p-4 rounded-xl flex items-start gap-3 text-error animate-in fade-in">
                <AlertCircle size={20} className="shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold block text-sm mb-1 uppercase tracking-wider">Decryption Failed</strong>
                  <p className="font-mono text-xs opacity-80">{decoded.error}</p>
                </div>
              </div>
            )}

            {!token.trim() && !decoded.error && (
              <div className="h-full flex flex-col items-center justify-center text-foreground/40 gap-3 min-h-[300px]">
                <KeyRound size={48} className="opacity-20" />
                <p className="font-medium text-sm">Paste an encoded token to view claims</p>
              </div>
            )}

            {/* Success State: Decoded Data */}
            {!decoded.error && decoded.header && (
              <div className="space-y-6 animate-in fade-in duration-300">
                
                {/* Header (Red) */}
                <div>
                  <span className="text-xs font-bold text-rose-500 uppercase tracking-wider mb-2 block">Header <span className="text-foreground/40 font-normal normal-case ml-1">Algorithm & Token Type</span></span>
                  <div className="bg-[#0F172A] border border-rose-500/20 rounded-xl p-4 overflow-x-auto shadow-inner">
                    <pre 
                      className="font-mono text-[12px] leading-relaxed text-gray-300"
                      dangerouslySetInnerHTML={{ __html: highlightJSON(JSON.stringify(decoded.header, null, 2)) }}
                    />
                    {renderClaimTags(decoded.header)}
                  </div>
                </div>

                {/* Payload (Purple) */}
                <div>
                  <span className="text-xs font-bold text-purple-500 uppercase tracking-wider mb-2 block">Payload <span className="text-foreground/40 font-normal normal-case ml-1">Data & Claims</span></span>
                  <div className="bg-[#0F172A] border border-purple-500/20 rounded-xl p-4 overflow-x-auto shadow-inner">
                    <pre 
                      className="font-mono text-[12px] leading-relaxed text-gray-300"
                      dangerouslySetInnerHTML={{ __html: highlightJSON(JSON.stringify(decoded.payload, null, 2)) }}
                    />
                    {renderClaimTags(decoded.payload)}
                  </div>
                </div>

                {/* Smart Timestamps (If present) */}
                {(decoded.payload.exp || decoded.payload.iat || decoded.payload.nbf) && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-foreground/70 uppercase tracking-wider flex items-center gap-1.5">
                        <Clock size={14} className="text-primary"/> Time Claims
                      </span>
                      {isTokenExpired() !== null && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border flex items-center gap-1 ${isTokenExpired() ? "bg-error/10 text-error border-error/20" : "bg-success/10 text-success border-success/20"}`}>
                          {isTokenExpired() ? <AlertCircle size={10}/> : <CheckCircle size={10}/>}
                          {isTokenExpired() ? "Token Expired" : "Token Active"}
                        </span>
                      )}
                    </div>
                    <div className="bg-base-100 border border-base-300 rounded-xl p-4 space-y-1 shadow-sm">
                      {decoded.payload.exp && (
                        <div className="flex justify-between items-center py-1.5 border-b border-base-200 last:border-0">
                          <span className="text-xs font-bold text-foreground/60 uppercase">Expires At (exp)</span>
                          <span className={`font-mono text-[11px] font-bold ${isTokenExpired() ? "text-error" : "text-success"}`}>
                            {formatTimestamp(decoded.payload.exp)}
                          </span>
                        </div>
                      )}
                      {decoded.payload.iat && (
                        <div className="flex justify-between items-center py-1.5 border-b border-base-200 last:border-0">
                          <span className="text-xs font-bold text-foreground/60 uppercase">Issued At (iat)</span>
                          <span className="font-mono text-[11px] font-bold text-foreground">{formatTimestamp(decoded.payload.iat)}</span>
                        </div>
                      )}
                      {decoded.payload.nbf && (
                        <div className="flex justify-between items-center py-1.5 border-b border-base-200 last:border-0">
                          <span className="text-xs font-bold text-foreground/60 uppercase">Not Before (nbf)</span>
                          <span className="font-mono text-[11px] font-bold text-foreground">{formatTimestamp(decoded.payload.nbf)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Signature (Blue) */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#38BDF8] uppercase tracking-wider block">Signature</span>
                    
                    {/* Live Signature Status Badge */}
                    {secret && isSignatureValid !== null && (
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border flex items-center gap-1 ${isSignatureValid ? "bg-success/10 text-success border-success/20" : "bg-error/10 text-error border-error/20"}`}>
                        {isSignatureValid ? <ShieldCheck size={10}/> : <ShieldAlert size={10}/>}
                        {isSignatureValid ? "Signature Verified" : "Invalid Signature"}
                      </span>
                    )}
                  </div>
                  
                  <div className={`bg-[#0F172A] border rounded-xl p-4 overflow-x-auto shadow-inner transition-colors duration-300 ${secret && isSignatureValid === false ? 'border-error/40' : secret && isSignatureValid ? 'border-success/40' : 'border-[#38BDF8]/20'}`}>
                    <p className={`font-mono text-xs break-all leading-relaxed ${secret && isSignatureValid === false ? 'text-error' : secret && isSignatureValid ? 'text-success' : 'text-[#38BDF8]'}`}>
                      {decoded.signature}
                    </p>
                  </div>
                </div>

              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}