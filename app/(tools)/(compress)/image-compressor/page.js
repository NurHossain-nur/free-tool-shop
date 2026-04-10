// app/image-compressor/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const metadata = {
  title: "Bulk Image Compressor & WebP Converter - 100% Free",
  description:
    "Compress and convert JPG, PNG, and WEBP images instantly. Reduce file size by 90% securely in your browser. Batch resize and download as a ZIP.",
  keywords:
    "bulk image compressor, convert jpg to webp, batch image format converter, compress images for wordpress, reduce image size online, secure photo compressor, client-side image compression, webp converter online, shopify image optimizer",
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/image-compressor",
  },
  openGraph: {
    title: "Secure Bulk Image Compressor & WebP Converter Pro",
    description:
      "Shrink massive images by up to 90% and convert them to next-gen WebP formats. Bulk process files in your browser and download them instantly in a ZIP.",
    url: "https://www.freetoolshop.com/image-compressor",
    images: [
      {
        url: "https://www.freetoolshop.com/images/image-compressor-preview.png",
        width: 1200,
        height: 630,
        alt: "Bulk Image Compressor and Converter Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Client-Side Image Compressor & Converter",
    description:
      "Optimize images for your website instantly. Convert PNGs to WebP. Zero server uploads. Absolute data privacy. Bulk download as ZIP.",
    images: ["https://www.freetoolshop.com/images/image-compressor-preview.png"],
  },
};

export default function ImageCompressorPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="image-compressor-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Bulk Image Compressor & Converter Pro",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "MultimediaApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Bulk compress JPG, PNG, and WEBP files simultaneously",
              "Convert legacy image formats into next-gen WebP",
              "Adjust compression quality with a live real-time slider",
              "Resize images by setting a maximum width or height",
              "100% Client-side processing ensures photos are never uploaded to a server",
              "Live 'Total Bandwidth Saved' analytics dashboard",
              "Download all compressed files bundled in a single ZIP archive",
            ],
            url: "https://www.freetoolshop.com/image-compressor",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "5102",
            },
          }),
        }}
      />

      <Script
        id="image-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Are my images uploaded to your servers?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Our Image Compressor uses modern Web Worker technology to compress your photos directly inside your browser. Your files never leave your device, guaranteeing 100% absolute privacy.",
                },
              },
              {
                "@type": "Question",
                name: "Why should I convert my images to WebP?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "WebP is a modern image format developed by Google that provides superior lossless and lossy compression. WebP images are typically 25% to 35% smaller than standard JPEGs or PNGs, leading to significantly faster website load times.",
                },
              },
              {
                "@type": "Question",
                name: "How do I compress multiple images at once?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Simply drag and drop multiple files into the upload zone. Our engine will process them simultaneously. Once finished, click the 'Download ZIP' button to get all your optimized images in one file.",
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
            ⚡ Web Performance & SEO Utility
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-6 leading-tight">
            Bulk Image Compressor & WebP Converter
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Shrink massive images by up to 90% and convert them to modern WebP formats without losing visible quality. 
            Process unlimited files locally in your browser and download them as a ZIP. <strong>Zero server uploads, 100% privacy.</strong>
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16">
          <ClientWrapper />
        </div>

        {/* 3-Step "How it Works" Grid */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-foreground">
            How to Compress & Convert Images in Bulk
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">1</div>
                <h3 className="card-title text-lg">Drop Your Files</h3>
                <p className="text-foreground/70 text-sm">Drag and drop dozens of JPG, PNG, or WEBP images at once. The tool processes them directly in your browser&apos;s memory.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">2</div>
                <h3 className="card-title text-lg">Tweak Settings</h3>
                <p className="text-foreground/70 text-sm">Choose your output format (like WebP), adjust the live Quality Slider, or set a Max Width. Watch the file sizes update in real-time.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">3</div>
                <h3 className="card-title text-lg">Download ZIP</h3>
                <p className="text-foreground/70 text-sm">Download images individually, or click &quot;Download ZIP&quot; to grab all your newly optimized photos in a single bundled archive.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 max-w-4xl mx-auto bg-base-200/30 p-8 rounded-3xl border border-base-300">
          <h2 className="text-3xl font-extrabold text-foreground mb-6">The Ultimate Guide to Image Compression for SEO</h2>
          
          <div className="prose prose-sm sm:prose-base text-foreground/80 max-w-none">
            <p>
              In today&apos;s digital landscape, website speed is no longer just a luxury—it is a mandatory requirement for ranking on Google. According to Google&apos;s Core Web Vitals guidelines, heavy, unoptimized images are the leading cause of slow page load times. If your website takes longer than 3 seconds to load, over 50% of your mobile visitors will abandon the page before ever seeing your content.
            </p>

            <h3 className="text-xl font-bold text-foreground mt-8 mb-4">Why You Must Convert JPG and PNG to WebP</h3>
            <p>
              You may have noticed that Google PageSpeed Insights constantly warns you to &quot;Serve images in next-gen formats.&quot; What exactly does that mean?
            </p>
            <p>
              Traditional formats like JPEG (created in 1992) and PNG (created in 1996) are incredibly outdated. Google developed the <strong>WebP</strong> format specifically to fix the bloat of the modern web. WebP images are significantly smaller than their JPEG and PNG counterparts while retaining the exact same visual fidelity. 
            </p>
            <ul className="list-disc pl-5 space-y-2 mt-4 mb-6">
              <li><strong>Compared to PNG:</strong> WebP lossless images are 26% smaller in size.</li>
              <li><strong>Compared to JPEG:</strong> WebP lossy images are 25-34% smaller at comparable SSIM quality indices.</li>
              <li><strong>Transparency Support:</strong> Unlike JPEGs, WebP supports full alpha-channel transparency at a fraction of the file size of a PNG.</li>
            </ul>
            <p>
              By using our bulk image compressor to automatically convert your legacy files to WebP, you instantly satisfy Google&apos;s strict performance audits.
            </p>

            <h3 className="text-xl font-bold text-foreground mt-8 mb-4">Lossy vs. Lossless Compression: Which Should You Use?</h3>
            <p>
              When optimizing images for e-commerce platforms like Shopify, WordPress, or Webflow, understanding how compression works is vital.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 mt-4 mb-6">
              <div className="bg-base-100 p-5 rounded-xl border border-base-300">
                <strong className="text-primary block mb-2">Lossless Compression (100% Quality)</strong>
                <p className="text-sm">Lossless compression reduces file size by rewriting the underlying code of the file more efficiently without deleting any pixel data. However, the file size reduction is usually minimal.</p>
              </div>
              <div className="bg-base-100 p-5 rounded-xl border border-base-300">
                <strong className="text-secondary block mb-2">Lossy Compression (~75% Quality)</strong>
                <p className="text-sm">Lossy compression permanently removes minor pixel data that the human eye cannot detect. This is the industry standard for websites, as it can reduce a 5MB image to just 150KB with zero noticeable blurriness.</p>
              </div>
            </div>

            <h3 className="text-xl font-bold text-foreground mt-8 mb-4">How to Prepare Images for Shopify and WordPress</h3>
            <p>
              If you are uploading product images to an e-commerce store or featured images to a blog, follow this golden rule: <strong>Never upload an image wider than the screen it will be viewed on.</strong>
            </p>
            <p>
              If you take a photo with an iPhone, the image will likely be over 4000 pixels wide and weigh 4MB. If your website&apos;s content container is only 1000 pixels wide, forcing the browser to load that massive 4000px image will destroy your load times. 
            </p>
            <p>
              To fix this, use the <strong>&quot;Max Width&quot;</strong> setting in our tool above. Set the Max Width to `1920` (the standard width of a 1080p monitor), set your quality to `75%`, and select `WebP`. You will routinely see file sizes drop by 90% or more, resulting in lightning-fast load times and higher SEO rankings.
            </p>
          </div>
        </article>

        {/* Interactive FAQ Section */}
        <section className="mb-20 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" defaultChecked />
              <div className="collapse-title text-lg font-medium text-primary">
                Are my images uploaded to your servers?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>No. Our Image Compressor uses modern Web Worker technology to compress your photos directly inside your browser&apos;s RAM. Your files never leave your device, guaranteeing 100% absolute privacy.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Why should I convert my images to WebP?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>WebP is a modern image format developed by Google. WebP images are typically 25% to 35% smaller than standard JPEGs or PNGs, leading to significantly faster website load times and better Google PageSpeed Insights scores.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Is there a limit to how many files I can upload?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Because everything runs on your local computer&apos;s hardware, there is no hard server limit or paywall. However, uploading hundreds of massive files at once might slow down your web browser. For the best experience, process batches of 50 to 100 images at a time.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 to-secondary/10 p-10 rounded-[2rem] text-center border border-primary/20 shadow-sm">
          <h2 className="text-2xl font-bold text-foreground mb-3">
            Speed Up Your Website Today
          </h2>
          <p className="text-foreground/80 max-w-2xl mx-auto mb-6">
            Stop losing traffic due to slow load times. Drag your heavy photos into the compressor, shrink them by 90%, and grab the ZIP file instantly.
          </p>
          <a href="#top" className="btn btn-primary px-8 rounded-full shadow-md hover:shadow-lg">
            Compress Images Now
          </a>
        </section>

        <MoreToolsSection currentToolSlug="image-compressor" />
      </div>
    </div>
  );
}