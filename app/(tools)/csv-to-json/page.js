// app/csv-to-json/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const metadata = {
  title: "CSV to JSON Converter - Secure Parser with Syntax Highlighting",
  description:
    "Instantly convert CSV files to JSON online. 100% secure client-side processing. Features an IDE-like interface with syntax highlighting, real-time analytics, and custom delimiters.",
  keywords:
    "csv to json converter, convert csv to json online, excel to json, secure csv parser, large csv to json, client-side csv converter, papa parse online, json syntax highlighting, real-time data parser",
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/csv-to-json",
  },
  openGraph: {
    title: "CSV to JSON Converter - Pro Developer IDE",
    description:
      "Convert your spreadsheets and comma-separated values into perfect JSON. Features syntax highlighting, line numbers, and advanced settings for delimiters and typing.",
    url: "https://www.freetoolshop.com/csv-to-json",
    images: [
      {
        url: "https://www.freetoolshop.com/images/csv-to-json-preview.png",
        width: 1200,
        height: 630,
        alt: "CSV to JSON Converter Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Secure CSV to JSON Converter Pro",
    description:
      "Parse and convert CSV to JSON securely in your browser. Features live analytics, syntax highlighting, and large file safeguards.",
    images: ["https://www.freetoolshop.com/images/csv-to-json-preview.png"],
  },
};

export default function CsvToJsonPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="csv-to-json-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "CSV to JSON Converter Pro",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "DeveloperApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Convert CSV text and files to JSON instantly",
              "100% Client-side processing for maximum data privacy",
              "IDE-like interface with JSON syntax highlighting and synced line numbers",
              "Real-time data analytics (Row count, File size)",
              "Auto-detect delimiters or choose custom (Comma, Tab, Pipe)",
              "Automatically parse numbers and booleans",
              "Smart performance safeguards for large file processing",
            ],
            url: "https://www.freetoolshop.com/csv-to-json",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "1342",
            },
          }),
        }}
      />

      <Script
        id="csv-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Is my CSV data uploaded to a server?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. This tool is built with 100% client-side technology. Your spreadsheet data is parsed entirely inside your local web browser, meaning it is never transmitted over the internet or saved to our servers. It is completely safe for sensitive company data.",
                },
              },
              {
                "@type": "Question",
                name: "Can this tool handle large CSV files?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Our engine uses an advanced parser that processes data directly in the browser. We also include smart performance safeguards that automatically adjust UI features (like disabling syntax highlighting on massive 10,000+ row files) to prevent your browser from freezing.",
                },
              },
              {
                "@type": "Question",
                name: "Can this convert Excel files to JSON?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, indirectly. First, open your file in Microsoft Excel or Google Sheets. Go to File > Save As (or Download) and select 'CSV (Comma delimited)'. You can then upload that CSV file directly into our tool to generate your JSON.",
                },
              },
              {
                "@type": "Question",
                name: "How does the 'Parse Numbers' setting work?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "By default, CSV files treat all data as text strings (e.g., '123' or 'true'). When you enable 'Parse Numbers/Booleans', our algorithm intelligently detects numerical values and booleans and outputs them as proper JSON data types (e.g., 123 or true) without quotation marks.",
                },
              },
            ],
          }),
        }}
      />

      {/* --- Main Content --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <div className="badge badge-primary badge-outline mb-4 px-4 py-3 font-semibold shadow-sm">
            📊 For Developers & Data Analysts
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-6 leading-tight">
            CSV to JSON Converter Pro
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Instantly convert your spreadsheets and CSV data into clean, formatted JSON. 
            Features an IDE-like interface with syntax highlighting, live analytics, and <strong>100% secure client-side processing</strong>. No data leaves your browser.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16">
          <ClientWrapper />
        </div>

        {/* 3-Step "How it Works" Grid */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-foreground">
            How to Convert Data Effectively
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">1</div>
                <h3 className="card-title text-lg">Input Your CSV</h3>
                <p className="text-foreground/70 text-sm">Drag and drop a `.csv` file, copy/paste data straight from Excel, or click &quot;Sample Data&quot; to test it out.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">2</div>
                <h3 className="card-title text-lg">Tweak Settings</h3>
                <p className="text-foreground/70 text-sm">Use the Advanced Settings to change your delimiter (comma, tab, pipe), enable dynamic typing, or minify the output.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">3</div>
                <h3 className="card-title text-lg">Export JSON</h3>
                <p className="text-foreground/70 text-sm">Instantly copy the highlighted JSON to your clipboard or download it directly as a `.json` file for your project.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Features */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              Enterprise-Grade Conversion
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Absolute Data Privacy</strong>
                  <span className="text-sm text-foreground/70">Whether it is customer lists, financial records, or secure API payloads, your data is parsed locally. We have zero backend databases connected to this tool.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">IDE-Level Interface</strong>
                  <span className="text-sm text-foreground/70">Stop staring at plain text. Enjoy beautiful JSON syntax highlighting, synced code gutters (line numbers), and a real-time analytics footer tracking your row count and file size.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Dynamic Typing Detection</strong>
                  <span className="text-sm text-foreground/70">Tired of seeing <code>&quot;age&quot;: &quot;25&quot;</code>? Enable our number parsing to output proper JSON integers and booleans like <code>&quot;age&quot;: 25</code> and <code>&quot;isActive&quot;: true</code>.</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Code Example */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              Array of Objects vs Arrays
            </h2>
            <div className="bg-base-200 p-6 rounded-xl border border-base-300 shadow-inner">
              <p className="text-sm text-foreground/80 mb-4">
                Use the <strong>&quot;Has Header Row&quot;</strong> toggle to change your data structure. If enabled, you get standard JSON objects. If disabled, you get a matrix.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="text-xs font-bold text-primary mb-1 block">With Headers (On)</span>
                  <pre className="bg-[#0F172A] text-emerald-400 p-3 rounded-lg text-xs font-mono">
[
  &#123;
    &quot;id&quot;: 1,
    &quot;name&quot;: &quot;John&quot;
  &#125;
]
                  </pre>
                </div>
                <div>
                  <span className="text-xs font-bold text-secondary mb-1 block">No Headers (Off)</span>
                  <pre className="bg-[#0F172A] text-emerald-400 p-3 rounded-lg text-xs font-mono">
[
  [
    1,
    &quot;John&quot;
  ]
]
                  </pre>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Interactive FAQ Section (DaisyUI Accordion) */}
        <section className="mb-20 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" defaultChecked />
              <div className="collapse-title text-lg font-medium text-primary">
                Is my CSV data uploaded to a server?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>No. This tool is built with 100% client-side technology (powered by PapaParse). Your spreadsheet data is parsed entirely inside your local web browser&apos;s memory, meaning it is never transmitted over the internet or saved to any database. It is completely safe for GDPR-sensitive or company data.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Can I convert Excel files (.xlsx) to JSON?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Directly uploading `.xlsx` files won&apos;t work because they are binary files, not text. However, the fix is easy: Open your file in Microsoft Excel or Google Sheets, click <strong>File &gt; Download &gt; Comma Separated Values (.csv)</strong>. You can then drop that CSV file directly into our tool.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                My data is separated by Tabs or Semicolons. Will this work?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Yes! We have an &quot;Auto-Detect&quot; feature that usually handles this perfectly. If it struggles, you can use the &quot;Delimiter&quot; dropdown in the advanced settings to manually force the tool to parse by Tabs (\t), Semicolons (;), or Pipes (|).</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 to-secondary/10 p-10 rounded-2xl text-center border border-primary/20 shadow-sm">
          <h2 className="text-2xl font-bold text-foreground mb-3">
            Stop Writing Custom Python Scripts
          </h2>
          <p className="text-foreground/80 max-w-2xl mx-auto mb-6">
            Convert your datasets into clean, typed JSON payloads instantly without touching the command line. Enjoy IDE-level features right in your browser.
          </p>
          <a href="#top" className="btn btn-primary px-8 rounded-full shadow-md hover:shadow-lg">
            Convert Your CSV Now
          </a>
        </section>

        <MoreToolsSection currentToolSlug="csv-to-json" />
      </div>
    </div>
  );
}