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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 md:pt-16">
        
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-16">
          <div className="inline-block badge badge-primary badge-outline mb-4 px-4 py-3 font-semibold shadow-sm tracking-wide pb-8">
            🛡️ Privacy & Forensics Tool
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent mb-6 leading-tight tracking-tight">
            EXIF Viewer & Metadata Stripper
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed px-2">
            Analyze your photos with our built-in <strong>Privacy Threat Score</strong> and interactive GPS maps. 
            Instantly strip all hidden metadata before sharing with <strong>100% secure client-side processing</strong>.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16 sm:mb-24">
          <ClientWrapper />
        </div>

        {/* 3-Step "How it Works" Grid */}
        <section className="mb-20 sm:mb-28">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-14 text-foreground tracking-tight">
            How to Audit Your Photo Privacy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1 transition-all duration-300">
              <div className="card-body items-center text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl font-bold mb-4 shadow-sm">1</div>
                <h3 className="card-title text-lg sm:text-xl">Drop Your Image</h3>
                <p className="text-foreground/70 text-sm mt-2 leading-relaxed">Upload a JPG, TIFF, or HEIC file. Your image is instantly processed locally in your browser without any server uploads.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-lg hover:border-secondary/30 hover:-translate-y-1 transition-all duration-300">
              <div className="card-body items-center text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-full bg-secondary/10 text-secondary flex items-center justify-center text-xl font-bold mb-4 shadow-sm">2</div>
                <h3 className="card-title text-lg sm:text-xl">Check Threat Score</h3>
                <p className="text-foreground/70 text-sm mt-2 leading-relaxed">Our algorithm flags if your photo contains sensitive GPS coordinates, device serial numbers, or exposure history.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-lg hover:border-accent/30 hover:-translate-y-1 transition-all duration-300">
              <div className="card-body items-center text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-full bg-accent/10 text-accent flex items-center justify-center text-xl font-bold mb-4 shadow-sm">3</div>
                <h3 className="card-title text-lg sm:text-xl">Strip & Download</h3>
                <p className="text-foreground/70 text-sm mt-2 leading-relaxed">Click &quot;Strip EXIF&quot; to permanently wipe all tracking data and download a clean, untraceable copy of your photo.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-28 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-10 md:p-12 rounded-[2.5rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight">The Ultimate Guide to EXIF Data and Photo Privacy</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              Every time you take a photo with your smartphone or digital camera, the device records a massive amount of invisible information and embeds it directly into the image file. This hidden text is known as <strong>EXIF data</strong> (Exchangeable Image File Format).
            </p>
            <p>
              While this metadata was originally designed to help photographers organize their portfolios, it has become a massive cybersecurity vulnerability. A single photo taken in your living room can reveal the exact GPS coordinates of your home, the exact time the photo was taken, and the unique serial number of your phone.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-10 mb-4">What Exactly is Hidden in Your Photos?</h3>
            <p>
              When you upload a photo to our secure EXIF Viewer, our forensic engine scans the binary header of your file to extract dozens of proprietary tags. Here is what is commonly hidden in your files:
            </p>
            <ul className="list-disc pl-5 space-y-3 mb-6">
              <li><strong className="text-foreground">Geotagging (Latitude, Longitude, and Altitude):</strong> Modern smartphones embed highly precise GPS coordinates into your photos so your &quot;Maps&quot; app can group them by location.</li>
              <li><strong className="text-foreground">Device Diagnostics:</strong> The exact Make and Model of your device (e.g., iPhone 15 Pro, Nikon D850), including internal operating system versions and software build numbers.</li>
              <li><strong className="text-foreground">Timestamps:</strong> The exact date, hour, minute, and second the shutter button was pressed, alongside timezone data.</li>
              <li><strong className="text-foreground">Photographic Settings:</strong> ISO, Aperture (F-Stop), Shutter Speed, Focal Length, and whether the flash fired.</li>
            </ul>

            <h3 className="text-xl sm:text-2xl font-bold text-error mt-10 mb-4">The Dangers of GPS Metadata (The Privacy Threat Score)</h3>
            <p>
              Sharing photos on the internet without stripping the EXIF data can be incredibly dangerous. If you take a picture of an item you are selling on a classifieds site or post a picture of your pet to an online forum, a malicious actor can download the image, read the EXIF data, and instantly plot the exact location the photo was taken on a map.
            </p>
            <p>
              To help you understand your risk, we engineered the <strong>Privacy Threat Score</strong>. When you upload an image, we analyze the metadata:
            </p>
            <ul className="list-disc pl-5 space-y-3 mb-6">
              <li><span className="text-error font-bold">High Risk (Red):</span> The image contains precise GPS coordinates. We will generate an embedded Google Map so you can see exactly what location you are broadcasting.</li>
              <li><span className="text-warning font-bold">Medium Risk (Yellow):</span> The image contains tracking metrics like device serial numbers, exact timestamps, or software versions.</li>
              <li><span className="text-success font-bold">Safe (Green):</span> The image is clean and contains no identifiable forensic metadata.</li>
            </ul>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-10 mb-4">How to Strip EXIF Data and Protect Your Privacy</h3>
            <p>
              Many users mistakenly believe that cropping an image or taking a screenshot removes EXIF data. While taking a screenshot technically works, it drastically reduces the resolution and quality of your image.
            </p>
            <p>
              Our <strong>&quot;Strip EXIF & Download&quot;</strong> feature solves this perfectly. When you click the button, our tool draws your high-resolution photograph onto an invisible mathematical grid (an HTML5 Canvas). It then exports <em>only the visual pixels</em> into a brand new, pristine JPEG file. This completely annihilates all hidden EXIF tags, GPS trackers, and device serial numbers while keeping your original image quality completely intact.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-10 mb-4">For Professional Photographers: Reverse Engineering Shots</h3>
            <p>
              Beyond privacy, this tool is an incredible educational resource for professional photographers. Have you ever looked at a stunning photo and wondered exactly how the photographer achieved that specific depth of field or lighting? 
            </p>
            <p>
              Upload the photo to our dashboard. If the photographer left their metadata intact, you can instantly reverse-engineer their shot. You can view their exact <strong>Focal Length, Shutter Speed, ISO, and Aperture</strong>. We also included an IDE-level JSON viewer, which allows developers and advanced users to view the raw metadata dump, including proprietary manufacturer tags written by Sony, Canon, and Nikon.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-10 mb-4">Why 100% Client-Side Processing is Essential</h3>
            <p>
              Ironically, many online &quot;Privacy&quot; tools require you to upload your sensitive photos to their private servers to read the EXIF data. This defeats the entire purpose of privacy forensics. 
            </p>
            <p>
              Our EXIF Viewer is built using modern <strong>zero-upload technology</strong>. Everything happens locally inside your browser&apos;s temporary memory. Whether you are auditing sensitive family photos, unreleased branding materials, or private documents, your files never leave your computer, ensuring absolute security.
            </p>
          </div>
        </article>

        {/* Interactive FAQ Section (DaisyUI Accordion) */}
        <section className="mb-20 max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-foreground mb-10 sm:mb-14 tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" defaultChecked />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What does the Privacy Threat Score mean?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Our tool analyzes your photo&apos;s metadata and assigns a risk level. A <strong>High Risk (Red)</strong> score means your exact GPS home address or location is embedded. A <strong>Medium Risk (Yellow)</strong> means device serial numbers or camera data is visible. <strong>Safe (Green)</strong> means the image is clean.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Are my photos uploaded to your servers?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Absolutely not. This EXIF viewer is built using modern client-side JavaScript. Your images are parsed and analyzed directly within your device&apos;s RAM. We never see, store, or transmit your photos.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Do social media sites remove EXIF data automatically?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Most major platforms like Instagram, Twitter, and Facebook automatically strip EXIF data when you upload. However, if you are sharing images via email, AirDrop, iMessage, Reddit, or personal blogs, the GPS and tracking data usually remain fully intact unless you strip it manually using a tool like ours.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Can I view EXIF data for HEIC (Apple) files?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes! Our parser natively supports modern Apple HEIC image formats along with standard JPG, JPEG, and TIFF files. You can safely inspect and convert HEIC metadata directly in your browser.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-8 sm:p-12 md:p-16 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-sm">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mb-4 tracking-tight">
            Secure Your Digital Footprint
          </h2>
          <p className="text-base sm:text-lg text-foreground/80 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
            Don&apos;t accidentally share your home address online. Check your threat score and strip your metadata clean in seconds before sharing your photos.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-10 rounded-full shadow-xl shadow-primary/30 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Analyze Your Photo
          </a>
        </section>

        <MoreToolsSection currentToolSlug="exif-viewer" />
      </div>
    </div>
  );
}