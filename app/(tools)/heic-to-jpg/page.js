// app/heic-to-jpg/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const metadata = {
  title: "HEIC to JPG Converter - Free & Secure Online Tool",
  description:
    "Convert Apple iPhone HEIC photos to JPG format instantly. 100% free, secure, and private in-browser conversion. Batch convert HEIC to JPEG with no software.",
  keywords:
    "heic to jpg, convert heic to jpg, heic to jpeg online, free heic converter, change heic to jpg on windows, open iphone photos on pc, batch heic conversion, secure image converter",
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/heic-to-jpg",
  },
  openGraph: {
    title: "HEIC to JPG Converter - Free & Secure Online Tool",
    description:
      "Convert Apple HEIC images to standard JPGs instantly. 100% free, browser-based processing guarantees your privacy. No uploads required.",
    url: "https://www.freetoolshop.com/heic-to-jpg",
    images: [
      {
        url: "https://www.freetoolshop.com/images/heic-to-jpg-preview.png",
        width: 1200,
        height: 630,
        alt: "HEIC to JPG Converter Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HEIC to JPG Converter - Free Online Tool",
    description:
      "Convert Apple HEIC images to standard JPGs instantly. 100% free, fast, and secure browser-based processing.",
    images: ["https://www.freetoolshop.com/images/heic-to-jpg-preview.png"],
  },
};

export default function HeicToJpgPage() {
  return (
    <div id="top" className="w-full bg-base-100 font-sans pb-16 text-black">
      {/* --- SEO Schemas --- */}
      <Script
        id="heic-to-jpg-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "HEIC to JPG Converter",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "UtilitiesApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Convert HEIC/HEIF files to standard JPG/JPEG",
              "Batch image conversion support",
              "100% Client-side processing directly in the browser",
              "Zero server uploads ensuring complete photo privacy",
              "No installation, registration, or software required",
            ],
            url: "https://www.freetoolshop.com/heic-to-jpg",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "1250",
            },
          }),
        }}
      />

      <Script
        id="heic-to-jpg-faq"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Are my personal photos safe and private?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, absolutely. Our tool uses client-side processing, meaning the HEIC to JPG conversion happens entirely inside your web browser. Your photos are never uploaded to our servers, ensuring 100% privacy.",
                },
              },
              {
                "@type": "Question",
                name: "How do I open HEIC files on Windows?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Windows does not natively support HEIC files without installing extensions. The easiest way to open them is to use our free online converter to change your HEIC files into standard JPGs, which can be opened on any device.",
                },
              },
              {
                "@type": "Question",
                name: "Can I convert multiple HEIC files at once?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes! Our tool supports batch conversion. You can drag and drop multiple HEIC photos into the upload zone and convert them all to JPG simultaneously.",
                },
              },
              {
                "@type": "Question",
                name: "What is a HEIC file?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "HEIC (High-Efficiency Image Container) is the default photo format used by Apple on iPhones and iPads. It saves space while maintaining high quality, but it is not widely supported on non-Apple devices or many web forms.",
                },
              },
              {
                "@type": "Question",
                name: "Is this HEIC converter truly free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, our HEIC to JPG converter is 100% free to use. There are no hidden fees, no watermarks added to your photos, and no account registration required.",
                },
              },
            ],
          }),
        }}
      />

      {/* --- Main Content --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 text-foreground">
        
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <div className="badge badge-primary badge-outline mb-4 px-4 py-3 font-semibold shadow-sm">
            🛡️ 100% Private Client-Side Processing
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-6 leading-tight">
            Convert HEIC to JPG Instantly
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Easily convert Apple iPhone photos (HEIC/HEIF) to standard, universally compatible JPG images. 
            <strong> Zero cloud uploads.</strong> Batch convert your images directly in your browser with no software installation required.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16">
          <ClientWrapper />
        </div>

        {/* 3-Step "How it Works" Grid */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-foreground">
            How to Convert HEIC to JPG Online
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Step 1 */}
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">1</div>
                <h3 className="card-title text-lg">Upload Files</h3>
                <p className="text-foreground/70 text-sm">Drag and drop your `.heic` or `.heif` files into the secure upload zone, or click to browse your device.</p>
              </div>
            </div>
            {/* Step 2 */}
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">2</div>
                <h3 className="card-title text-lg">Batch Convert</h3>
                <p className="text-foreground/70 text-sm">Click the &quot;Convert All&quot; button to process multiple images simultaneously without losing quality.</p>
              </div>
            </div>
            {/* Step 3 */}
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">3</div>
                <h3 className="card-title text-lg">Download ZIP</h3>
                <p className="text-foreground/70 text-sm">Save your universally compatible JPG photos to your computer instantly, packaged in a convenient ZIP file.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features & Use Cases Grid */}
        <section className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Features */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              Why Use Our Converter?
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">100% Privacy Guaranteed</strong>
                  <span className="text-sm text-foreground/70">No cloud uploads. Everything converts safely on your own device.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">No Software Needed</strong>
                  <span className="text-sm text-foreground/70">Forget downloading clunky Windows HEIC extensions; do it instantly in your browser.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Completely Free</strong>
                  <span className="text-sm text-foreground/70">No daily limits, no hidden paywalls, and absolutely no watermarks.</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Use Cases */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              Common Use Cases
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">🎯</span>
                <div>
                  <strong className="block text-foreground">Windows PC Users</strong>
                  <span className="text-sm text-foreground/70">Open and view iPhone photos on your Windows desktop or laptop without errors.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">🎯</span>
                <div>
                  <strong className="block text-foreground">Job Applications & Forms</strong>
                  <span className="text-sm text-foreground/70">Convert to JPG to successfully upload profile pictures or IDs to strict web portals.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">🎯</span>
                <div>
                  <strong className="block text-foreground">Cross-Platform Sharing</strong>
                  <span className="text-sm text-foreground/70">Share photos smoothly with Android users or older devices.</span>
                </div>
              </li>
            </ul>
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
                Are my personal photos safe and private?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Yes, absolutely. Our tool uses modern client-side processing algorithms. This means the actual conversion from HEIC to JPG happens entirely inside your web browser&apos;s memory. Your photos are <strong>never</strong> uploaded to our servers.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                How do I open HEIC files on Windows?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>By default, older versions of Windows cannot open HEIC files. Instead of paying for Microsoft Store extensions, simply drag your files into our converter above and download them as standard, viewable JPEGs.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Can I convert multiple HEIC files at once?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Yes! We fully support batch conversion. You can select multiple photos from your iPhone backup and convert them all simultaneously to save time. You can even download them all at once using the ZIP feature.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Why is the JPG file larger than the HEIC file?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>HEIC is a highly compressed, modern format designed specifically by Apple to save space. JPG is an older, universal format. When converting, it is completely normal for the file size to increase because JPG compression is less efficient than HEIC.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 to-secondary/10 p-10 rounded-2xl text-center border border-primary/20 shadow-sm">
          <h2 className="text-2xl font-bold text-foreground mb-3">
            Trusted by PC Users, Students & Professionals
          </h2>
          <p className="text-foreground/80 max-w-2xl mx-auto mb-6">
            Stop worrying about file compatibility. Whether you are submitting an application or organizing your Windows photo library, get fast, secure, and reliable conversions instantly.
          </p>
          <a href="#top" className="btn btn-primary px-8 rounded-full shadow-md hover:shadow-lg">
            Convert Your Photos Now
          </a>
        </section>

        <MoreToolsSection currentToolSlug="heic-to-jpg" />
      </div>
    </div>
  );
}