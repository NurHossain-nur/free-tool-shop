// app/svg-to-png/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const metadata = {
  title: "SVG to PNG, JPG & WEBP Converter - High-Res Export",
  description:
    "Convert SVG to PNG, JPEG, or modern WEBP instantly in your browser. 100% private client-side conversion. Scale up to 8x resolution and edit raw SVG code.",
  keywords:
    "svg to png converter, convert svg to png online, svg to webp, svg to jpg, high resolution svg to png, transparent background svg, vector to raster converter, edit svg code online, scale svg",
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/svg-to-png",
  },
  openGraph: {
    title: "SVG to PNG/WEBP Converter - Secure, High-Resolution Tool",
    description:
      "Transform your scalable vector graphics into high-quality images. Export to PNG, JPG, or WEBP. Customize dimensions, scale up to 8x, and edit raw code.",
    url: "https://www.freetoolshop.com/svg-to-png",
    images: [
      {
        url: "https://www.freetoolshop.com/images/svg-to-png-preview.png",
        width: 1200,
        height: 630,
        alt: "SVG to PNG Converter Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free SVG Converter Pro - Export PNG, JPG, WEBP",
    description:
      "Instantly render SVGs to multiple formats entirely in your browser. No server uploads. Scale vectors up to 8x without losing quality.",
    images: ["https://www.freetoolshop.com/images/svg-to-png-preview.png"],
  },
};

export default function SvgToPngPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="svg-to-png-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "SVG Converter Pro",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "DesignApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Convert SVG files to PNG, JPEG, or WEBP",
              "IDE-level Code Editor with SVG syntax highlighting",
              "100% Client-side canvas rendering for total privacy",
              "Maintain transparent backgrounds or set custom HEX colors",
              "Upscale vectors by 2x, 4x, or 8x without quality loss",
              "Live visual preview of the rendered graphic",
              "Smart fallback to white backgrounds for JPEG exports",
            ],
            url: "https://www.freetoolshop.com/svg-to-png",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "1420",
            },
          }),
        }}
      />

      <Script
        id="svg-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Can I convert an SVG to WebP or JPG?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes! While PNG is the default for preserving transparency, our export settings allow you to choose JPEG (for smaller file sizes) or WEBP (for modern web optimization) before you download.",
                },
              },
              {
                "@type": "Question",
                name: "Will the exported image have a transparent background?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "If you export as PNG or WEBP, yes. By default, our tool exports your SVG with a transparent background. Note: The JPEG format does not support transparency, so our tool will smartly apply a solid white background if you select JPG to prevent visual errors.",
                },
              },
              {
                "@type": "Question",
                name: "Does converting an SVG to PNG reduce its quality?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Because SVGs are vectors, they can be scaled infinitely. If you export it at a small size, the PNG might look pixelated. However, our tool includes a 'Quick Scale' multiplier, allowing you to export the image at up to 8x its original size, ensuring crystal-clear, high-resolution results.",
                },
              },
              {
                "@type": "Question",
                name: "Is my SVG file uploaded to your servers?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. This tool uses your browser's native HTML5 Canvas API to render the image locally. Your vector designs and code are never uploaded, stored, or processed on external servers, guaranteeing absolute privacy for your brand assets.",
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
            🎨 For Designers & Developers
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-6 leading-tight">
            SVG to PNG Converter Pro
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Transform scalable vector graphics into high-resolution <strong>PNG, JPG, or WEBP</strong> formats instantly. 
            Customize dimensions, scale up without losing quality, and edit raw code with <strong>100% secure client-side rendering</strong>.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16">
          <ClientWrapper />
        </div>

        {/* 3-Step "How it Works" Grid */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-foreground">
            How to Convert Vectors to Images
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">1</div>
                <h3 className="card-title text-lg">Upload or Paste Code</h3>
                <p className="text-foreground/70 text-sm">Drag and drop your `.svg` file, or switch to the Code tab to paste and edit raw <code>&lt;svg&gt;</code> HTML tags directly with syntax highlighting.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">2</div>
                <h3 className="card-title text-lg">Adjust Pro Settings</h3>
                <p className="text-foreground/70 text-sm">Set your desired width and height, apply a 4x or 8x resolution scale, and select your export format (PNG, JPG, WEBP).</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">3</div>
                <h3 className="card-title text-lg">Export Graphic</h3>
                <p className="text-foreground/70 text-sm">Check the live preview to ensure everything looks perfect, then click export to instantly save your high-res image.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features & Education Grid */}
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
                  <strong className="block text-foreground">Multi-Format Export</strong>
                  <span className="text-sm text-foreground/70">Don&apos;t settle for just PNGs. Export to WEBP for next-generation web performance, or JPEG for standard sharing. Our tool smartly handles transparency fallbacks for JPEGs.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Infinite Upscaling</strong>
                  <span className="text-sm text-foreground/70">Because SVGs are vectors, our tool allows you to multiply the scale by up to 8x before converting, resulting in ultra-crisp images for print or retina displays.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">100% Private Rendering</strong>
                  <span className="text-sm text-foreground/70">Your unreleased brand assets, icons, and illustrations are processed using your browser&apos;s local HTML5 Canvas. We never see your files.</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Vector vs Raster Explanation */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              Vector vs. Raster Graphics
            </h2>
            <div className="bg-base-200 p-6 rounded-xl border border-base-300 shadow-inner">
              <p className="text-sm text-foreground/80 mb-4">
                Understanding why you are converting helps you get the best results:
              </p>
              
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-bold text-primary mb-1 block uppercase tracking-wider">SVG (Scalable Vector Graphic)</span>
                  <p className="text-sm text-foreground/70">A text file containing mathematical formulas (lines, curves, shapes). It can be scaled to the size of a billboard without ever losing quality.</p>
                </div>
                <div>
                  <span className="text-xs font-bold text-secondary mb-1 block uppercase tracking-wider">PNG / WEBP / JPEG (Raster)</span>
                  <p className="text-sm text-foreground/70">A raster image made of a fixed grid of pixels. Raster formats are required by most social media platforms, presentation software, and non-web applications.</p>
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
                Can I convert an SVG to WebP or JPG?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Yes! While PNG is the default for preserving transparency, our export settings allow you to choose JPEG (for smaller file sizes) or WEBP (for modern web optimization) before you hit download.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Will my image keep its transparent background?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>If you export as PNG or WEBP, yes. By default, the tool sets the canvas to &quot;Transparent&quot;. <strong>Note:</strong> The JPEG format does not support transparency. If you choose JPEG, our tool will automatically apply a solid white background to prevent visual errors.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Why does my converted image look blurry?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>If your original SVG has very small dimensions (e.g., 24x24 pixels), exporting it at a 1x scale will create a tiny 24x24 raster image. To fix this, use the &quot;Quick Scale&quot; buttons in the settings panel to multiply the resolution by 4x or 8x before clicking export.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Is my design safe? Do you store my images?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Your designs are 100% safe. This tool operates entirely inside your web browser using client-side JavaScript. Your SVG file is never uploaded to any server, making it perfectly safe for proprietary company logos and brand assets.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 to-secondary/10 p-10 rounded-[2rem] text-center border border-primary/20 shadow-sm">
          <h2 className="text-2xl font-bold text-foreground mb-3">
            Ready to Convert Your Vectors?
          </h2>
          <p className="text-foreground/80 max-w-2xl mx-auto mb-6">
            Stop opening heavy design software just to export a simple asset. Get high-resolution PNGs, JPEGs, and WEBPs in seconds.
          </p>
          <a href="#top" className="btn btn-primary px-8 rounded-full shadow-md hover:shadow-lg">
            Upload Your SVG
          </a>
        </section>

        <MoreToolsSection currentToolSlug="svg-to-png" />
      </div>
    </div>
  );
}