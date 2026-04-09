// app/exif-viewer/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const metadata = {
  title: "EXIF Viewer & Stripper - Photo Privacy Score & GPS Map",
  description:
    "Check your photo's Privacy Threat Score, view hidden GPS coordinates on an interactive map, and strip EXIF metadata instantly. 100% private client-side tool.",
  keywords:
    "exif viewer, photo privacy score, online exif reader, remove photo metadata, embedded map exif, strip exif data, check image location, read heic exif, safe photo metadata viewer",
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/exif-viewer",
  },
  openGraph: {
    title: "EXIF Metadata Viewer & Privacy Threat Analyzer",
    description:
      "Extract hidden data from your images. View interactive GPS maps, assess your Privacy Threat Score, and securely strip EXIF data before sharing.",
    url: "https://www.freetoolshop.com/exif-viewer",
    images: [
      {
        url: "https://www.freetoolshop.com/images/exif-viewer-preview.png",
        width: 1200,
        height: 630,
        alt: "EXIF Metadata Viewer and Stripper Tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free EXIF Data Viewer & Privacy Analyzer",
    description:
      "Read image metadata or remove it completely to protect your privacy. Features an interactive GPS map and dynamic threat scoring.",
    images: ["https://www.freetoolshop.com/images/exif-viewer-preview.png"],
  },
};

export default function ExifViewerPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="exif-viewer-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "EXIF Viewer & Privacy Forensics Pro",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "SecurityApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Dynamic Privacy Threat Score (Red/Yellow/Green)",
              "Embedded interactive Google Maps for GPS coordinates",
              "Extract EXIF data including Camera Make, Model, and Lens",
              "IDE-level JSON syntax highlighting for raw metadata dumps",
              "100% Client-side processing ensures photos are never uploaded",
              "Strip and remove all metadata via Canvas rendering",
              "Supports JPG, JPEG, TIFF, and Apple HEIC formats",
            ],
            url: "https://www.freetoolshop.com/exif-viewer",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "3412",
            },
          }),
        }}
      />

      <Script
        id="exif-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What does the Privacy Threat Score mean?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Our tool analyzes your photo's metadata and assigns a risk level. A 'High Risk' (Red) score means your exact GPS home address or location is embedded. A 'Medium Risk' (Yellow) means device serial numbers or camera data is visible. 'Safe' (Green) means the image is clean.",
                },
              },
              {
                "@type": "Question",
                name: "Are my photos uploaded to your servers?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Absolutely not. This EXIF viewer is built using modern client-side JavaScript. Your images are parsed and analyzed directly within your device's web browser. We never see, store, or transmit your photos.",
                },
              },
              {
                "@type": "Question",
                name: "How does the 'Strip EXIF' feature work?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "When you click 'Strip EXIF & Download', our tool redraws your image onto an invisible HTML5 Canvas and exports it as a brand new JPEG. This effectively destroys all hidden metadata, leaving you with a visually identical but completely untraceable image.",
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
            🛡️ Privacy & Forensics Tool
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-6 leading-tight">
            EXIF Viewer & Metadata Stripper
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Analyze your photos with our built-in <strong>Privacy Threat Score</strong> and interactive GPS maps. 
            Instantly strip all hidden metadata before sharing with <strong>100% secure client-side processing</strong>.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16">
          <ClientWrapper />
        </div>

        {/* 3-Step "How it Works" Grid */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-foreground">
            How to Audit Your Photo Privacy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">1</div>
                <h3 className="card-title text-lg">Drop Your Image</h3>
                <p className="text-foreground/70 text-sm">Upload a JPG, TIFF, or HEIC file. Your image is instantly processed locally in your browser without any server uploads.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">2</div>
                <h3 className="card-title text-lg">Check Threat Score</h3>
                <p className="text-foreground/70 text-sm">Our algorithm flags if your photo contains sensitive GPS coordinates, device serial numbers, or exposure history.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">3</div>
                <h3 className="card-title text-lg">Strip & Download</h3>
                <p className="text-foreground/70 text-sm">Click &quot;Strip EXIF&quot; to permanently wipe all tracking data and download a clean, untraceable copy of your photo.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features & Education Grid */}
        <section className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Features */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              Advanced Forensic Features
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Interactive Embedded Maps</strong>
                  <span className="text-sm text-foreground/70">If your photo contains latitude and longitude data, we don&apos;t just give you the numbers. Our tool embeds a live, interactive Google Map directly in the dashboard so you can see exactly where the photo was taken.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Dynamic Threat Scoring</strong>
                  <span className="text-sm text-foreground/70">Instantly know your risk level. Our dashboard issues a Red &quot;High Risk&quot; warning if GPS data is found, a Yellow warning for camera serial numbers, and a Green badge if the image is clean.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Canvas-Based Data Destruction</strong>
                  <span className="text-sm text-foreground/70">Our &quot;Strip EXIF&quot; button doesn&apos;t just hide data; it destroys it. By redrawing the image on a virtual HTML5 canvas, the resulting file is guaranteed to be mathematically free of any tracking tags.</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Raw Data vs Formatted Explanation */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              For Professional Photographers
            </h2>
            <div className="bg-base-200 p-6 rounded-xl border border-base-300 shadow-inner">
              <p className="text-sm text-foreground/80 mb-4">
                Beyond privacy, this tool acts as a powerful analytical dashboard for photographers looking to reverse-engineer their shots.
              </p>
              
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-bold text-primary mb-1 block uppercase tracking-wider">Exposure Breakdown</span>
                  <p className="text-sm text-foreground/70">Instantly retrieve your ISO, F-Stop (Aperture), Shutter Speed, and Focal Length to understand exactly how a specific lighting effect was achieved.</p>
                </div>
                <div>
                  <span className="text-xs font-bold text-secondary mb-1 block uppercase tracking-wider">IDE-Level JSON Export</span>
                  <p className="text-sm text-foreground/70">Need to dump metadata into a database or script? Switch to the &quot;Raw Metadata&quot; tab to view every single proprietary tag written by Sony, Canon, or Nikon with full developer syntax highlighting.</p>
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
                What does the Privacy Threat Score mean?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Our tool analyzes your photo&apos;s metadata and assigns a risk level. A <strong>High Risk (Red)</strong> score means your exact GPS home address or location is embedded. A <strong>Medium Risk (Yellow)</strong> means device serial numbers or camera data is visible. <strong>Safe (Green)</strong> means the image is clean.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Are my photos uploaded to your servers?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Absolutely not. This EXIF viewer is built using modern client-side JavaScript. Your images are parsed and analyzed directly within your device&apos;s RAM. We never see, store, or transmit your photos.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Do social media sites remove EXIF data?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Most major platforms like Instagram, Twitter, and Facebook automatically strip EXIF data when you upload. However, if you are sharing images via email, AirDrop, iMessage, Reddit, or personal blogs, the GPS and tracking data usually remain fully intact unless you strip it manually.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Can I view EXIF data for HEIC (Apple) files?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Yes! Our parser natively supports modern Apple HEIC image formats along with standard JPG, JPEG, and TIFF files.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 to-secondary/10 p-10 rounded-[2rem] text-center border border-primary/20 shadow-sm">
          <h2 className="text-2xl font-bold text-foreground mb-3">
            Secure Your Digital Footprint
          </h2>
          <p className="text-foreground/80 max-w-2xl mx-auto mb-6">
            Don&apos;t accidentally share your home address online. Check your threat score and strip your metadata clean in seconds.
          </p>
          <a href="#top" className="btn btn-primary px-8 rounded-full shadow-md hover:shadow-lg">
            Analyze Your Photo
          </a>
        </section>

        <MoreToolsSection currentToolSlug="exif-viewer" />
      </div>
    </div>
  );
}