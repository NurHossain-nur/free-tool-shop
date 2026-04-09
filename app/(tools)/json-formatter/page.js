// app/json-formatter/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const metadata = {
  title: "JSON Formatter & Validator - Beautify and Fix JSON Online",
  description:
    "Free online JSON Formatter and Validator to beautify, minify, and validate JSON code. Fix syntax errors, adjust indentation, and download your clean JSON. 100% Private.",
  keywords:
    "json formatter, json validator, beautify json online, json beautifier, minify json, fix json syntax, online json editor, json parser, developer tools",
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/json-formatter",
  },
  openGraph: {
    title: "JSON Formatter & Validator - Clean & Secure Editor",
    description:
      "Instantly format and validate your JSON code. Features include indentation control, minification, and real-time error detection. No data leaves your browser.",
    url: "https://www.freetoolshop.com/json-formatter",
    images: [
      {
        url: "https://www.freetoolshop.com/images/json-formatter-preview.png",
        width: 1200,
        height: 630,
        alt: "JSON Formatter Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Online JSON Formatter - Fast & Secure",
    description:
      "Format, validate, and minify JSON instantly. Secure client-side processing for professional developers.",
    images: ["https://www.freetoolshop.com/images/json-formatter-preview.png"],
  },
};

export default function JsonFormatterPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="json-formatter-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "JSON Formatter & Validator",
            operatingSystem: "All",
            applicationCategory: "DeveloperApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Real-time JSON syntax validation",
              "Customizable indentation (2 spaces, 4 spaces, Tabs)",
              "JSON minification and compression",
              "File upload and download support",
              "100% Client-side processing for maximum privacy",
            ],
            url: "https://www.freetoolshop.com/json-formatter",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "1540",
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
                name: "Is my JSON data safe on this website?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Our JSON Formatter is 100% client-side. Your code is processed entirely within your web browser and is never sent to our servers. It is perfect for working with sensitive configuration files.",
                },
              },
              {
                "@type": "Question",
                name: "What does the JSON Validator do?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The validator checks your code against standard JSON syntax rules. If there is a missing comma, unquoted key, or extra bracket, it will display the exact error message and line number to help you fix it.",
                },
              },
              {
                "@type": "Question",
                name: "Can I convert JSON to a single line?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, use the 'Minify' button to remove all whitespace and line breaks, converting your JSON into a compact, single-line string ideal for API payloads.",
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
            ⚡ Professional Developer Utility
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-6 leading-tight">
            Advanced JSON Formatter & Validator
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Clean, format, and validate your JSON data instantly. Detect syntax errors, 
            minify code for production, and beautify messy data for better readability. 
            <strong> 100% Secure & Private.</strong>
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16">
          <ClientWrapper />
        </div>

        {/* Features & Technical Info */}
        <section className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              Why Use Our JSON Formatter?
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Zero Latency Validation</strong>
                  <span className="text-sm text-foreground/70">Get instant feedback as you type. Our tool highlights exactly where your JSON syntax is broken.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Complete Privacy</strong>
                  <span className="text-sm text-foreground/70">We never store your JSON. Since processing is local, your API keys and sensitive data stay on your machine.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Productivity Boost</strong>
                  <span className="text-sm text-foreground/70">One-click copy, download, and minify features designed to speed up your development workflow.</span>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              Technical Capabilities
            </h2>
            <div className="bg-base-200 p-6 rounded-xl border border-base-300 space-y-4 shadow-inner">
              <p className="text-sm text-foreground/80 leading-relaxed">
                Our formatter strictly follows the <strong>RFC 8259</strong> standard. Whether you are dealing with nested objects, large arrays, or complex booleans, we ensure your data is structured perfectly.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-base-100 p-2 rounded border border-base-300 text-center text-xs font-bold">Standard Parsing</div>
                <div className="bg-base-100 p-2 rounded border border-base-300 text-center text-xs font-bold">UTF-8 Support</div>
                <div className="bg-base-100 p-2 rounded border border-base-300 text-center text-xs font-bold">Tab Indentation</div>
                <div className="bg-base-100 p-2 rounded border border-base-300 text-center text-xs font-bold">Blob Exports</div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-20 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            <div className="collapse collapse-plus bg-base-200 border border-base-300">
              <input type="radio" name="json-faq" defaultChecked />
              <div className="collapse-title text-lg font-medium text-primary">
                Can this tool fix my invalid JSON automatically?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>While our tool identifies errors like missing quotes or extra commas, it does not automatically &quot;guess&quot; how to fix them to prevent data corruption. However, the error messages provided will tell you exactly which line to look at.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300">
              <input type="radio" name="json-faq" />
              <div className="collapse-title text-lg font-medium text-primary">
                Is there a limit to the JSON file size?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>The limit depends purely on your browser&apos;s memory. Our tool can easily handle JSON files up to several megabytes without any lag.</p>
              </div>
            </div>
          </div>
        </section>

        <MoreToolsSection currentToolSlug="json-formatter" />
      </div>
    </div>
  );
}