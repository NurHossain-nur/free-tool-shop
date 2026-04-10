// app/base64-encode-decode/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const metadata = {
  title: "Base64 Encoder & Decoder - UTF-8, URL-Safe & Data URIs",
  description:
    "Free premium Base64 encoder and decoder. Safely encode UTF-8 emojis, generate URL-safe Base64 strings, and convert images to Data URIs with HTML/CSS snippets.",
  keywords:
    "base64 encoder, base64 decoder, url safe base64 encoder, base64url, base64 image encoder, base64 to image, base64 to pdf, data uri generator, embed base64 in css, utf-8 base64 encode, decode base64 file",
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/base64-encode-decode",
  },
  openGraph: {
    title: "Premium Base64 Encoder & Decoder (URL-Safe & UTF-8)",
    description:
      "Instantly encode and decode text or files to Base64. Features robust UTF-8 support, URL-safe toggles, and an interactive Image Data URI generator.",
    url: "https://www.freetoolshop.com/base64-encode-decode",
    images: [
      {
        url: "https://www.freetoolshop.com/images/base64-converter-preview.png",
        width: 1200,
        height: 630,
        alt: "Base64 Encoder and Decoder Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Base64 Text & File Converter",
    description:
      "Convert text, images, and PDFs to Base64 securely in your browser. Generates HTML/CSS snippets instantly. 100% private.",
    images: ["https://www.freetoolshop.com/images/base64-converter-preview.png"],
  },
};

export default function Base64Page() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="base64-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Base64 Converter Pro",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "DeveloperApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Encode and decode plain text to Base64 in real-time",
              "URL-Safe Base64 mode for passing strings securely through web URLs",
              "UTF-8 Safe Engine: Flawlessly encodes emojis and Unicode characters",
              "Convert images and PDFs into Base64 Data URIs via Drag & Drop",
              "Generate ready-to-use HTML <img> and CSS background-image snippets",
              "Live file size bloat analytics to track performance impact",
              "100% Client-side processing ensures complete data privacy",
            ],
            url: "https://www.freetoolshop.com/base64-encode-decode",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "8204",
            },
          }),
        }}
      />

      <Script
        id="base64-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is the difference between standard Base64 and URL-Safe Base64?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Standard Base64 uses the '+' and '/' characters, which can break web URLs because they are reserved URL characters. URL-Safe Base64 (Base64url) replaces '+' with '-' and '/' with '_', and strips the trailing '=' padding, making the string completely safe to pass in a URL parameter.",
                },
              },
              {
                "@type": "Question",
                name: "Why do emojis cause a DOMException error in standard Base64 tools?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Standard JavaScript tools use the btoa() function, which only supports basic Latin1 characters. If you paste an emoji or Unicode character, it throws an error. Our tool uses a modern TextEncoder API to safely convert any UTF-8 character into Base64 without crashing.",
                },
              },
              {
                "@type": "Question",
                name: "How do I embed a Base64 image in HTML or CSS?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Upload your image into our 'File Mode' tab. Under the output box, select 'HTML' to generate an <img src='...'> tag, or 'CSS' to generate a background-image property. Click 'Copy Code' and paste it directly into your project.",
                },
              },
            ],
          }),
        }}
      />

      {/* --- Main Content --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 md:pt-16">
        
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-16">
          <div className="inline-block badge badge-primary badge-outline mb-4 px-4 py-3 font-semibold shadow-sm tracking-wide pb-8">
            👨‍💻 Premium Developer Utility
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary via-secondary to-accent mb-6 leading-tight tracking-tighter">
            Base64 Encode & Decode
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed px-2 font-medium">
            Instantly convert text or files to Base64. Features a <strong>URL-Safe & UTF-8 engine</strong> for complex data, and a powerful File Mode to generate <strong>HTML/CSS Snippets</strong> securely in your browser.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16 sm:mb-24">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-28">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-14 text-foreground tracking-tight">
            Pro Features Built for Engineers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🔗</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">URL-Safe Engine</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Passing tokens in a URL? Toggle &quot;URL Safe&quot; to instantly format your Base64 string for secure web transit without breaking your routing.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">💻</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">HTML & CSS Snippets</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Don&apos;t just copy raw Data URIs. Switch to File Mode and instantly generate fully formatted HTML image tags and CSS backgrounds.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🔒</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">100% Local Privacy</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Encoding sensitive API keys or private PDF documents? Everything happens inside your browser&apos;s RAM. Zero files are uploaded.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-28 max-w-4xl mx-auto bg-base-200/30 p-6 sm:p-10 md:p-12 rounded-[2.5rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight">The Definitive Guide to Base64 Encoding</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              Base64 is a binary-to-text encoding scheme used to represent binary data (like images or compiled documents) in an ASCII string format. It is a fundamental concept in modern web development, used heavily for embedding images to reduce HTTP requests, sending attachments via JSON APIs, and encoding Basic Authentication headers.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-10 mb-4">Standard Base64 vs. URL-Safe Base64 (Base64url)</h3>
            <p>
              One of the most common mistakes developers make is placing a standard Base64 string directly into a URL parameter. Standard Base64 uses the <code>+</code> and <code>/</code> characters. Web browsers interpret <code>+</code> as a space and <code>/</code> as a directory separator, which immediately breaks the URL routing and corrupts the data.
            </p>
            <p>
              Our tool features a built-in <strong>URL Safe</strong> toggle. When activated, it generates a <em>Base64url</em> string based on RFC 4648. It safely replaces the <code>+</code> with a hyphen (<code>-</code>) and the <code>/</code> with an underscore (<code>_</code>), while also removing the trailing <code>=</code> padding.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-10 mb-4">How to Embed Base64 Images in HTML and CSS</h3>
            <p>
              A Data URI allows you to embed files directly into your frontend code. This eliminates the need for the browser to make extra network requests to fetch small icons or logos, significantly boosting your page speed scores.
            </p>
            <p>
              When you upload an image to our <strong>File Mode</strong>, you can use our snippet generator to instantly copy the exact code you need:
            </p>
            <ul className="list-disc pl-5 space-y-3 mb-6">
              <li>
                <strong>HTML Snippet:</strong> Generates a fully formed <code>&lt;img src=&quot;data:image/png;base64,...&quot; alt=&quot;...&quot; /&gt;</code> tag.
              </li>
              <li>
                <strong>CSS Snippet:</strong> Generates a ready-to-paste <code>background-image: url(&quot;data:image/png;base64,...&quot;);</code> property for your stylesheets.
              </li>
            </ul>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-10 mb-4">Why Do Basic Base64 Tools Crash on Emojis?</h3>
            <p>
              If you have ever tried to encode a string containing an emoji (like &quot;Hello 😊&quot;) in a standard web tool, you likely encountered this notorious error:
            </p>
            <div className="bg-error/10 border-l-4 border-error p-4 rounded-r-lg mb-6 font-mono text-sm text-error font-bold shadow-inner">
              Uncaught DOMException: Failed to execute &apos;btoa&apos; on &apos;Window&apos;: The string to be encoded contains characters outside of the Latin1 range.
            </div>
            <p>
              This happens because the native browser function <code>btoa()</code> treats strings as raw binary, and a multi-byte emoji breaks the algorithm. Our Premium Converter utilizes the modern <code>TextEncoder</code> API to properly convert UTF-8 characters into a Uint8Array byte stream <em>before</em> applying Base64 encoding. <strong>This guarantees your text will encode flawlessly every time.</strong>
            </p>
          </div>
        </article>

        {/* Interactive FAQ Section */}
        <section className="mb-20 sm:mb-28 max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-foreground mb-10 sm:mb-14 tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3 sm:space-y-4">
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" defaultChecked />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Are my files safe when converting to Base64?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Absolutely. This tool operates entirely within your web browser using client-side JavaScript and the local FileReader API. Whether you paste text or drop a private PDF document, the data never leaves your computer&apos;s RAM. We guarantee 100% privacy.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Why is the Base64 file larger than the original image?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Base64 encoding mathematically increases file sizes by approximately 33%. Every 3 bytes of binary data is converted into 4 bytes of text. Our tool features a &quot;Live Size Analytics&quot; dashboard in File Mode so you can monitor this bloat in real-time. Because of this expansion, it is only recommended to convert small images or icons into Base64 Data URIs.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Can I decode an image or PDF back into a file?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes. Go to the &quot;File Mode&quot; tab and click &quot;Base64 to File&quot;. Paste your raw Base64 string or Data URI into the box. If it&apos;s a valid image, an interactive preview will appear on the right side, along with a massive button to download the original binary file back to your hard drive.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-8 sm:p-12 md:p-16 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-foreground mb-4 tracking-tight">
            Encode Without the Errors
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-medium">
            Stop dealing with DOMExceptions, broken URLs, and corrupt characters. Bookmark our UTF-8 safe encoder to handle your critical data conversions securely.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-10 rounded-full shadow-xl shadow-primary/40 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Start Converting
          </a>
        </section>

        <MoreToolsSection currentToolSlug="base64-encode-decode" />
      </div>
    </div>
  );
}