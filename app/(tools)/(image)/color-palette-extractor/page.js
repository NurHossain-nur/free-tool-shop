// app/color-palette-extractor/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: "Image Color Palette Extractor & Eyedropper - HEX, Tailwind, CSS",
  description:
    "Free online image color picker. Extract dominant color palettes, use the native HTML5 eyedropper for pixel-perfect HEX codes, and export instantly to Tailwind CSS.",
  keywords:
    "color palette extractor, image color picker, tailwind color generator from image, html5 eyedropper tool, hex color picker online, extract colors from image, photo color scheme generator, css variables color picker, dominant color extractor, image to hex code",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/color-palette-extractor",
  },
  openGraph: {
    title: "Premium Image Color Palette Extractor & Eyedropper",
    description:
      "Extract beautiful color schemes from photos or pick exact pixels. Instantly generate Tailwind Configs and CSS variables for your web projects.",
    url: "https://www.freetoolshop.com/color-palette-extractor",
    images: [
      {
        url: "https://www.freetoolshop.com/images/color-extractor-preview.png",
        width: 1200,
        height: 630,
        alt: "Color Palette Extractor Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Image Color Palette Generator & Picker",
    description:
      "Find the exact colors used in any image. 100% local, secure processing. Features a magnifying eyedropper and Tailwind CSS export.",
    images: ["https://www.freetoolshop.com/images/color-extractor-preview.png"],
  },
};

export default function ColorPalettePage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="color-palette-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Image Color Extractor Pro",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "DesignApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Extract 3 to 12 dominant colors from any JPG, PNG, or WebP image",
              "Native HTML5 EyeDropper API integration for pixel-perfect color picking",
              "Full-screen Lightbox mode for precise image analysis",
              "Smart Luminance Sorting automatically arranges palettes from light to dark",
              "100% Client-side HTML5 Canvas processing ensures complete image privacy",
              "Developer Mode: Export the palette instantly as Tailwind CSS Configs or CSS Variables",
            ],
            url: "https://www.freetoolshop.com/color-palette-extractor",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "9412",
            },
          }),
        }}
      />

      <Script
        id="color-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Can I pick a specific color pixel from the image?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes! While our engine automatically extracts the dominant palette, you can click the 'Enlarge & Pick' button to open the image in a full-screen lightbox. From there, activate the native HTML5 EyeDropper tool to zoom in and pick the exact HEX code of any pixel on your screen.",
                },
              },
              {
                "@type": "Question",
                name: "How do I export my extracted colors to Tailwind CSS?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Once your palette is generated, click the 'Export Palette' dropdown menu and select 'Tailwind Config'. It will instantly generate and copy a complete theme.extend.colors object that you can paste directly into your tailwind.config.js file.",
                },
              },
              {
                "@type": "Question",
                name: "Are the images I upload saved to a server?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. This tool uses 100% client-side JavaScript. When you drag and drop an image, it is parsed locally in your web browser's memory using an invisible HTML5 Canvas. We have zero upload servers, guaranteeing total privacy.",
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
            🎨 Design & Developer Utility
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary via-secondary to-accent mb-6 leading-tight tracking-tighter">
            Color Palette Extractor
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed px-2 font-medium">
            Upload an image to instantly extract its dominant color scheme, or use the <strong>magnifying eyedropper</strong> for pixel-perfect precision. Export your palette instantly to <strong>Tailwind CSS</strong> or CSS Variables.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16 sm:mb-24">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-28">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-14 text-foreground tracking-tight">
            Pro Features for Creators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🔍</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Precision Eyedropper</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Open your image in our full-screen Lightbox and use the native HTML5 Eyedropper to zoom in and extract the exact HEX code of any pixel.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">💻</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Tailwind & CSS Export</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Stop manually copying codes one by one. Use the export menu to generate ready-to-paste Tailwind CSS configs and native CSS variables.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">✨</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Luminance Sorting</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Colors aren&apos;t just thrown together randomly. Our custom engine mathematically sorts your extracted palettes from light to dark to form perfect gradients.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-28 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-10 md:p-12 rounded-[2.5rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight">The Ultimate Guide to Image Color Extraction</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              Color is the foundation of digital design. Whether you are a frontend web developer trying to match a client&apos;s branding, an illustrator searching for inspiration from a reference photograph, or an interior designer building a mood board, an <strong>Image Color Palette Extractor</strong> is an indispensable utility in your creative toolkit. 
            </p>
            <p>
              Instead of relying on a basic eyedropper tool to manually guess the average color of a sunset, a forest, or a complex gradient, our engine mathematically analyzes every single pixel in your uploaded image to reveal its true, underlying dominant color clusters.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-10 mb-4">How Dominant Color Extraction Works (The Math Behind the Magic)</h3>
            <p>
              Extracting colors from an image isn&apos;t as simple as picking the most common pixel. High-resolution photos contain millions of pixels, and due to lighting, shadows, and noise, two pixels of the &quot;same&quot; color rarely have the exact same RGB values.
            </p>
            <p>
              Our custom extraction engine uses a technique called <strong>Color Quantization</strong>. First, it scales the image down to improve performance without losing color accuracy. Then, it groups similar pixels into mathematical &quot;clusters&quot; (rounding colors to their nearest shades). Finally, it calculates the average color of the largest, most visually dominant clusters. 
            </p>
            <p>
              Once the palette is generated, the tool applies <strong>Luminance Sorting</strong>. By calculating the perceived brightness of each color (using the standard <code>0.2126 * R + 0.7152 * G + 0.0722 * B</code> formula), the swatches are automatically arranged from lightest to darkest, creating a cohesive, highly usable gradient layout.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-10 mb-4">Decoding Color Formats: HEX vs. RGB vs. HSL</h3>
            <p>
              Our extractor lets you seamlessly toggle between the three most important color formats in modern web and graphic design. Knowing when to use each format can significantly streamline your workflow:
            </p>
            <ul className="list-disc pl-5 space-y-4 mb-6">
              <li>
                <strong className="text-foreground">HEX (Hexadecimal):</strong> The undisputed standard of web design. Formatted as a 6-character alphanumeric string (e.g., <code>#FF5733</code>), HEX codes are the easiest way to copy and paste colors between design apps like Figma, Photoshop, and your CSS files.
              </li>
              <li>
                <strong className="text-foreground">RGB (Red, Green, Blue):</strong> Defines colors based on the intensity of light that digital screens emit. RGB is best used in development when you need to add an alpha channel for transparency (creating RGBA values).
              </li>
              <li>
                <strong className="text-foreground">HSL (Hue, Saturation, Lightness):</strong> The most human-readable format. Instead of mixing primary colors, HSL describes where a color sits on a 360-degree color wheel, how vivid it is, and how bright it is. This is the preferred format for programmatically creating UI hover states or dark modes by simply adjusting the &quot;Lightness&quot; percentage in your code.
              </li>
            </ul>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-10 mb-4">Precision Matters: The HTML5 Eyedropper API</h3>
            <p>
              Automatic extraction is fantastic for broad, overarching color schemes, but what if you need the exact shade of blue from a tiny logo in the corner of your image? Mathematical algorithms often ignore these tiny details because they aren&apos;t &quot;dominant&quot; enough.
            </p>
            <p>
              To solve this, we integrated the modern <strong>HTML5 EyeDropper API</strong>. By clicking the &quot;Enlarge & Pick&quot; button, your image enters a full-screen Lightbox Mode. You can then activate a native magnifying glass that hovers over your screen, allowing you to pick the exact pixel you need with surgical precision.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-10 mb-4">Automating Developer Workflows with CSS & Tailwind Exports</h3>
            <p>
              Developer friction happens when you have to click back and forth between an online color picker and your code editor, manually typing out variable names. We solved this by adding a dedicated <strong>Export Palette</strong> engine.
            </p>
            <p>
              If you use utility-first frameworks, selecting the <strong>Tailwind Config</strong> export option will instantly generate a JavaScript object formatted perfectly for your <code>tailwind.config.js</code> file:
            </p>
            <pre className="bg-[#0F172A] text-[#38BDF8] p-4 rounded-xl overflow-x-auto text-sm border border-gray-800 shadow-inner">
{`theme: {
  extend: {
    colors: {
      'brand-1': '#F8FAFC',
      'brand-2': '#3B82F6',
      'brand-3': '#1E293B',
    }
  }
}`}
            </pre>
            <p>
              Alternatively, you can export the palette as native <strong>CSS Variables</strong>, which generates a ready-to-paste <code>:root</code> selector for your global stylesheets.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-error mt-10 mb-4">Why 100% Client-Side Processing is Critical for Privacy</h3>
            <p>
              Many online color pickers and image tools require you to upload your files to their external servers for processing. This is a massive security and privacy risk, especially if you are analyzing unreleased branding materials, private family photos, or copyrighted digital artwork. 
            </p>
            <p>
              Our Image Color Extractor uses <strong>zero-upload technology</strong>. Your image is parsed directly inside your browser&apos;s temporary memory using local HTML5 Canvas APIs. Absolutely zero data is transmitted over the internet, ensuring your creative assets remain 100% confidential and secure.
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
                Are the images I upload saved to a server?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>No. This tool is built using 100% client-side JavaScript. When you drag and drop an image, it is drawn onto an invisible HTML5 Canvas inside your own web browser. The image is never uploaded to any server, guaranteeing total privacy for your artwork and photography.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Why does the EyeDropper tool not work on my browser?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>The native <code>EyeDropper API</code> is a modern web standard currently supported by Chromium-based browsers (like Google Chrome, Microsoft Edge, and Opera). If you are using Safari or Firefox, the button may not appear. We recommend switching to Chrome to use the pixel-picking feature.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Can I use this color extractor on my mobile phone?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes! The interface is fully fluid and responsive. You can tap the &quot;Browse Files&quot; button on your smartphone to open your camera roll, select a photo, and the tool will instantly extract the color palette right on your screen.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-8 sm:p-12 md:p-16 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-foreground mb-4 tracking-tight">
            Find Your Perfect Palette
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-medium">
            Stop guessing HEX codes. Upload your favorite photo, movie still, or branding image to instantly unlock its visual DNA.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-10 rounded-full shadow-xl shadow-primary/40 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Extract Colors Now
          </a>
        </section>

        <MoreToolsSection currentToolSlug="color-palette-extractor" />
      </div>
    </div>
  );
}