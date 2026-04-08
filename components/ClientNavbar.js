"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { tools } from "@/config/tools";
import { usePathname } from "next/navigation";

// Map out display names and emojis for categories (matches your homepage)
const categoryTitles = {
  convert: "🔄 Convert",
  compress: "📦 Compress",
  utility: "🧰 Utility",
  developer: "💻 Developer",
  text: "📝 Text",
  data: "📊 Data",
  image: "🎨 Image",
  creator: "🎬 Creator",
};

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeMobileMenu, setActiveMobileMenu] = useState(null);
  const pathname = usePathname(); // Used to close the menu when a link is clicked

  // Close mobile menu automatically when the route changes
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  // 1. Dynamically group tools by category
  const groupedTools = tools.reduce((acc, tool) => {
    const cat = tool.category || "utility";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(tool);
    return acc;
  }, {});

  const dynamicCategories = Object.keys(groupedTools);

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 sticky top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2 group outline-none">
            {/* Fixed the duplicated Image tag */}
            <Image
              src="/images/free-tool-shop-logo1.png"
              alt="FreeToolShop Logo"
              width={28}
              height={28}
              className="group-hover:scale-110 transition-transform"
            />
            <span className="text-xl font-extrabold text-foreground tracking-tight">
              FreeTool<span className="text-primary">Shop</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-6 items-center">
            {dynamicCategories.map((catKey) => {
              const displayTitle = categoryTitles[catKey] || catKey;
              
              return (
                <div key={catKey} className="relative group">
                  <button className="flex items-center gap-1 py-2 text-sm font-medium text-gray-700 hover:text-primary transition-colors outline-none">
                    {displayTitle}
                    <svg className="w-4 h-4 text-gray-400 group-hover:rotate-180 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* Desktop Dropdown (Added max-height and scroll for when you have 50 tools) */}
                  <div className="absolute left-0 mt-2 w-64 bg-white shadow-xl border border-gray-100 rounded-xl z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left scale-95 group-hover:scale-100">
                    <div className="py-2 max-h-96 overflow-y-auto custom-scrollbar">
                      {groupedTools[catKey].map((tool) => (
                        <Link
                          key={tool.slug}
                          href={`/${tool.slug}`}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors"
                        >
                          <span className="text-lg">{tool.icon}</span>
                          <span className="font-medium truncate">{tool.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Static Links */}
            <div className="h-6 w-px bg-gray-200 mx-2"></div> {/* Divider */}
            <Link href="/about" className="text-sm font-medium text-gray-700 hover:text-primary transition-colors">
              About
            </Link>
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="p-2 -mr-2 lg:hidden text-gray-600 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`lg:hidden absolute top-16 left-0 w-full bg-white shadow-xl border-b border-gray-200 transition-all duration-300 ease-in-out ${
          isMobileOpen ? "opacity-100 visible max-h-[calc(100vh-4rem)] overflow-y-auto" : "opacity-0 invisible max-h-0"
        }`}
      >
        <div className="px-4 py-6 space-y-4">
          {dynamicCategories.map((catKey) => {
            const displayTitle = categoryTitles[catKey] || catKey;
            const isOpen = activeMobileMenu === catKey;

            return (
              <div key={catKey} className="border-b border-gray-100 pb-4 last:border-0">
                <button
                  onClick={() => setActiveMobileMenu(isOpen ? null : catKey)}
                  className="flex justify-between items-center w-full text-left text-base font-semibold text-gray-800 hover:text-primary transition-colors"
                >
                  {displayTitle}
                  <svg className={`w-5 h-5 transition-transform duration-300 ${isOpen ? "rotate-180 text-primary" : "text-gray-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {/* Mobile Submenu Dropdown */}
                <div className={`mt-3 space-y-1 overflow-hidden transition-all duration-300 ${isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"}`}>
                  {groupedTools[catKey].map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/${tool.slug}`}
                      className="flex items-center gap-3 pl-4 py-2.5 text-sm text-gray-600 hover:bg-blue-50 hover:text-primary rounded-lg transition-colors"
                    >
                      <span className="text-lg">{tool.icon}</span>
                      <span className="truncate">{tool.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
          
          <div className="pt-4 border-t border-gray-200">
            <Link href="/about" className="block py-2 text-base font-semibold text-gray-800 hover:text-primary transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="block py-2 text-base font-semibold text-gray-800 hover:text-primary transition-colors">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}