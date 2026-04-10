// app/json-to-csv/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const metadata = {
  title: "JSON to CSV Converter - Auto-Flatten & Table Preview",
  description:
    "Convert JSON to CSV instantly. 100% secure client-side processing. Auto-detects arrays, recursively flattens nested objects, and features a live spreadsheet table preview.",
  keywords:
    "json to csv converter, convert nested json to csv, json to csv table view, view json as spreadsheet online, json array to csv, flatten json to csv, json syntax highlighter, client-side json parser, convert api response to csv, excel json converter",
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/json-to-csv",
  },
  openGraph: {
    title: "JSON to CSV Converter - Smart Engine & Table Preview",
    description:
      "Stop getting [object Object] in your CSVs. Our smart engine automatically flattens nested JSON data, highlights syntax, and lets you preview the output as a spreadsheet.",
    url: "https://www.freetoolshop.com/json-to-csv",
    images: [
      {
        url: "https://www.freetoolshop.com/images/json-to-csv-preview.png",
        width: 1200,
        height: 630,
        alt: "JSON to CSV Converter Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free JSON to CSV Converter Pro",
    description:
      "Convert complex, nested JSON APIs into clean CSV files instantly. View live table previews and real-time data analytics. Absolute data privacy.",
    images: ["https://www.freetoolshop.com/images/json-to-csv-preview.png"],
  },
};

export default function JsonToCsvPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="json-to-csv-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "JSON to CSV Converter Pro",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "DeveloperApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Recursively flatten deeply nested JSON objects into flat CSV columns",
              "Live visual Spreadsheet Table Preview of parsed data",
              "IDE-level JSON syntax highlighting and code gutters",
              "Real-time analytics for row count, column count, and file size",
              "Intelligently auto-detect data arrays inside API responses",
              "100% Client-side processing ensures sensitive data is never uploaded",
            ],
            url: "https://www.freetoolshop.com/json-to-csv",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "2150",
            },
          }),
        }}
      />

      <Script
        id="json-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How do you convert nested JSON to CSV?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Standard converters fail on nested JSON by outputting '[object Object]'. Our tool features an 'Auto-Flatten' toggle that recursively scans your JSON. If it finds an object like { user: { name: 'John' } }, it automatically creates a new CSV column called 'user.name'.",
                },
              },
              {
                "@type": "Question",
                name: "Can I preview the CSV data before downloading?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes! Above the output box, click the 'Table View' toggle. This renders your converted CSV data into a clean, easy-to-read spreadsheet format directly in your browser so you can verify column alignment before exporting.",
                },
              },
              {
                "@type": "Question",
                name: "Is my JSON data uploaded to your servers?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. This tool is built entirely with client-side JavaScript. Your JSON data is parsed and converted to CSV directly inside your web browser's memory. We do not have databases and cannot see your data, making it perfectly safe for proprietary company APIs and customer lists.",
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
            👨‍💻 For Developers & Data Analysts
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-6 leading-tight">
            JSON to CSV Converter
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Convert messy API responses into clean spreadsheets instantly. 
            Our smart engine <strong>auto-flattens nested objects</strong>, features a live <strong>Table Preview</strong>, and processes everything locally with <strong>100% client-side privacy</strong>.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16">
          <ClientWrapper />
        </div>

        {/* 3-Step "How it Works" Grid */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-foreground">
            How to Convert & Preview JSON Data
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">1</div>
                <h3 className="card-title text-lg">Input Your JSON</h3>
                <p className="text-foreground/70 text-sm">Drag and drop a `.json` file, paste your raw API response into the IDE-style editor, or click &quot;Sample API&quot; to test.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">2</div>
                <h3 className="card-title text-lg">Flatten & Preview</h3>
                <p className="text-foreground/70 text-sm">Use the &quot;Flatten Objects&quot; toggle to clean up nested data, then switch to &quot;Table View&quot; to verify your columns visually.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">3</div>
                <h3 className="card-title text-lg">Export Data</h3>
                <p className="text-foreground/70 text-sm">Check the live analytics footer for your total row count, then instantly download it directly as a `.csv` file for Excel.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features & Education Grid */}
        <section className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Features */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              Why Our Converter is the Best
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Interactive Spreadsheet Preview</strong>
                  <span className="text-sm text-foreground/70">Stop guessing what your data will look like. Toggle the &quot;Table View&quot; to instantly render your parsed JSON into a clean, scrollable data table right in your browser.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Recursive Object Flattening</strong>
                  <span className="text-sm text-foreground/70">The biggest headache with JSON to CSV conversion is nested data. Our algorithm recursively scans down into your JSON tree, converting nested objects into dot-notation columns (e.g., <code>user.address.city</code>).</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">IDE-Level Syntax Highlighting</strong>
                  <span className="text-sm text-foreground/70">Your raw JSON input is rendered with custom syntax highlighting and synced line numbers, making it incredibly easy to spot formatting errors or missing brackets.</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Code Example Explanation */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              How Flattening Works
            </h2>
            <div className="bg-base-200 p-6 rounded-xl border border-base-300 shadow-inner">
              <p className="text-sm text-foreground/80 mb-4">
                Watch how our engine handles nested objects compared to standard, basic converters:
              </p>
              
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-bold text-primary mb-1 block uppercase tracking-wider">Original JSON</span>
                  <pre className="text-xs font-mono bg-[#0F172A] text-emerald-400 p-3 rounded-lg overflow-x-auto">
{`{
  "id": 1,
  "user": {
    "name": "John",
    "city": "NY"
  }
}`}
                  </pre>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs font-bold text-rose-500 mb-1 block uppercase tracking-wider">Other Tools</span>
                    <pre className="text-xs font-mono bg-rose-500/10 text-rose-500 p-3 rounded-lg overflow-x-auto border border-rose-500/20">
id,user
1,[object Object]
                    </pre>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-emerald-500 mb-1 block uppercase tracking-wider">Our Tool (Flattened)</span>
                    <pre className="text-xs font-mono bg-emerald-500/10 text-emerald-600 p-3 rounded-lg overflow-x-auto border border-emerald-500/20">
id,user.name,user.city
1,John,NY
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive FAQ Section */}
        <section className="mb-20 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" defaultChecked />
              <div className="collapse-title text-lg font-medium text-primary">
                Is my JSON data uploaded to your servers?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>No. This tool is built entirely with client-side technology. Your JSON data is parsed and converted to CSV directly inside your web browser&apos;s memory. We do not have databases and cannot see your data, making it perfectly safe for proprietary company APIs and GDPR-sensitive data.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Why does my CSV only have one row?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>CSV files require an <strong>Array of Objects</strong> to create multiple rows. If you paste a single JSON object instead of an array (e.g., you forgot the `[...]` brackets), the tool will convert it into a single row of columns. Make sure your root data structure is an array.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Can I convert this CSV to Microsoft Excel?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Yes! Simply click the &quot;Download&quot; button to save the output as a <code>.csv</code> file. You can then double-click this file to open it directly in Microsoft Excel, Google Sheets, or Apple Numbers.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 to-secondary/10 p-10 rounded-[2rem] text-center border border-primary/20 shadow-sm">
          <h2 className="text-2xl font-bold text-foreground mb-3">
            Stop Writing Custom Python Scripts
          </h2>
          <p className="text-foreground/80 max-w-2xl mx-auto mb-6">
            Convert messy, deeply nested API payloads into beautiful, flat spreadsheets instantly. Check the table preview and download your data in seconds.
          </p>
          <a href="#top" className="btn btn-primary px-8 rounded-full shadow-md hover:shadow-lg">
            Convert Your JSON
          </a>
        </section>

        <MoreToolsSection currentToolSlug="json-to-csv" />
      </div>
    </div>
  );
}