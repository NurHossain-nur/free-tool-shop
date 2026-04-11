// app/discord-asset-resizer/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata = {
  title: "Discord Image Resizer - Server Icon, Banner & Emoji Maker",
  description:
    "Free Discord image resizer. Crop and compress your server icon, banner, emojis (128x128), and stickers (320x320) to exact pixel requirements and file size limits.",
  keywords:
    "discord image resizer, discord server icon maker, discord banner dimensions, discord emoji resizer 128x128, discord sticker size 320x320, discord role icon resizer, compress image for discord, bypass discord 8mb limit, webp discord converter",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/discord-asset-resizer",
  },
  openGraph: {
    title: "Premium Discord Server Asset & Emoji Maker",
    description:
      "Stop guessing Discord dimensions and fighting file size limits. Crop your server icon, banner, and emojis to exact pixel requirements with live UI previews.",
    url: "https://www.freetoolshop.com/discord-asset-resizer",
    images: [
      {
        url: "https://www.freetoolshop.com/images/discord-resizer-preview.png",
        width: 1200,
        height: 630,
        alt: "Discord Asset Resizer Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Discord Image & Emoji Resizer",
    description:
      "Crop server icons (512x512), banners (960x540), and custom emojis (128x128). Compress as WebP to beat Discord's strict file size limits.",
    images: ["https://www.freetoolshop.com/images/discord-resizer-preview.png"],
  },
};

export default function DiscordResizerPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="discord-resizer-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Discord Asset Resizer Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "DesignApplication, MultimediaApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Exact Pixel Export: Forces 512px for Icons, 960x540 for Banners, 128px for Emojis, 320px for Stickers, and 64px for Role Icons.",
              "Smart File Compression: Export as PNG, JPEG, or WebP with a custom quality slider to beat Discord's strict 256kb and 8MB upload limits.",
              "Live Discord UI Preview: See exactly how your cropped image will look inside a mock Discord chat log or server sidebar before downloading.",
              "100% Client-Side Canvas Engine: Images are processed entirely in your browser for absolute privacy and zero upload lag.",
            ],
            url: "https://www.freetoolshop.com/discord-asset-resizer",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "32405",
            },
          }),
        }}
      />

      <Script
        id="discord-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What size is a Discord Custom Emoji?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Discord custom emojis must be exactly 128x128 pixels (a 1:1 square ratio) and under 256KB in file size. If your image is too large, export it as a WebP file using our tool to reduce the file size without losing quality.",
                },
              },
              {
                "@type": "Question",
                name: "What size is a Discord Server Banner?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The required Discord Server Banner size is 960x540 pixels with a 16:9 aspect ratio. The top 48 pixels are covered by the server name text, so avoid putting important logos at the very top of your design.",
                },
              },
              {
                "@type": "Question",
                name: "How do I fix 'File is too large' on Discord?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Discord has strict file limits (256KB for emojis, 8MB for icons). To fix this, use our resizer to crop the image to the exact required dimensions, and select 'WebP' as the export format. Adjust the quality slider until the file is small enough to upload.",
                },
              },
            ],
          }),
        }}
      />

      {/* --- Main Content --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 md:pt-20">
        
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-20 px-2">
          <div className="inline-block badge border-[#5865F2]/30 text-[#5865F2] bg-[#5865F2]/10 mb-4 px-4 py-3 font-bold shadow-sm tracking-wide text-[10px] sm:text-xs md:text-sm uppercase pb-8">
            👾 The Ultimate Community Manager Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-[#5865F2] to-accent mb-6 leading-tight tracking-tighter text-balance">
            Discord Asset & Emoji Resizer
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Stop uploading images that get weirdly cropped or rejected for file size limits. Use our live UI preview to perfectly crop your <strong>Server Icon, Banner, Emojis, and Stickers</strong> to exact pixel requirements.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-20 sm:mb-32">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-32">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-16 text-foreground tracking-tight text-balance">
            Designed for Server Admins
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-[#5865F2]/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#5865F2]/10 text-[#5865F2] mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🎯</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Exact Dimensions</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">No more guessing. Our canvas engine automatically locks your aspect ratio and exports exactly at 512x512, 960x540, or 128x128 for emojis.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">👁️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Live App Preview</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">See your image exactly how it will look inside a mock Discord chat log or channel header before you even download it.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-success/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-success/10 text-success mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🗜️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">WebP Compression</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Bypass Discord&apos;s strict 256kb upload limits for emojis and stickers by exporting your assets natively in the highly compressed WebP format.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-32 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-14 rounded-[1.5rem] sm:rounded-[3rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Complete Guide to Discord Image Dimensions & File Limits (2024)</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              As a Discord server admin, your community&apos;s visual branding is the first thing new members see. If your Server Icon is pixelated, your Server Banner has your logo awkwardly chopped off at the top, or your custom emojis are rejected for being &quot;too large,&quot; it makes managing the community frustrating.
            </p>
            <p>
              Generic photo editors allow you to crop images, but they don&apos;t enforce the strict pixel dimensions, aspect ratios, and file size limits that Discord&apos;s backend requires. Here are the exact specifications you need to know to create the perfect server.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-12 mb-5">Master Discord Asset Cheat Sheet</h3>
            <p>
              Ensure your branding assets match these exact sizes before uploading them to your Server Settings. Our tool handles all of this math for you automatically.
            </p>
            
            {/* SEO DATA TABLE - Critical for Featured Snippets */}
            <div className="overflow-x-auto mb-8 border border-base-300 rounded-2xl shadow-sm">
              <table className="table w-full text-left bg-base-100 m-0">
                <thead className="bg-base-200/50 text-foreground/80 text-sm border-b border-base-300">
                  <tr>
                    <th className="py-4 px-4 font-bold">Asset Type</th>
                    <th className="py-4 px-4 font-bold">Optimal Pixels</th>
                    <th className="py-4 px-4 font-bold">Aspect Ratio</th>
                    <th className="py-4 px-4 font-bold">Max File Size</th>
                  </tr>
                </thead>
                <tbody className="text-sm sm:text-base">
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#5865F2]">Server Icon</td>
                    <td className="py-3 px-4 font-mono font-bold">512 x 512</td>
                    <td className="py-3 px-4 font-mono text-foreground/70">1:1</td>
                    <td className="py-3 px-4 text-error font-bold">8 MB</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#5865F2]">Server Banner</td>
                    <td className="py-3 px-4 font-mono font-bold">960 x 540</td>
                    <td className="py-3 px-4 font-mono text-foreground/70">16:9</td>
                    <td className="py-3 px-4 text-error font-bold">10 MB</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#5865F2]">Invite Splash</td>
                    <td className="py-3 px-4 font-mono font-bold">1920 x 1080</td>
                    <td className="py-3 px-4 font-mono text-foreground/70">16:9</td>
                    <td className="py-3 px-4 text-error font-bold">10 MB</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#5865F2]">Custom Emoji</td>
                    <td className="py-3 px-4 font-mono font-bold">128 x 128</td>
                    <td className="py-3 px-4 font-mono text-foreground/70">1:1</td>
                    <td className="py-3 px-4 text-error font-bold">256 KB</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#5865F2]">Server Sticker</td>
                    <td className="py-3 px-4 font-mono font-bold">320 x 320</td>
                    <td className="py-3 px-4 font-mono text-foreground/70">1:1</td>
                    <td className="py-3 px-4 text-error font-bold">512 KB</td>
                  </tr>
                  <tr className="hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#5865F2]">Role Icon</td>
                    <td className="py-3 px-4 font-mono font-bold">64 x 64</td>
                    <td className="py-3 px-4 font-mono text-foreground/70">1:1</td>
                    <td className="py-3 px-4 text-error font-bold">256 KB</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-12 mb-5">Beating Discord&apos;s Strict File Size Limits</h3>
            <p>
              The most frustrating part of managing a Discord server is seeing the dreaded <em>&quot;File cannot be larger than 256.0 kb&quot;</em> error when trying to upload a Custom Emoji or Role Icon. 
            </p>
            <p>
              Because emojis are so small (128x128 pixels), highly detailed images exported as standard PNGs will easily exceed the 256KB weight limit. To bypass this, you should use our tool&apos;s <strong>Export Settings</strong> to save the image as a <strong>WebP</strong> file. WebP is a next-generation image format natively supported by Discord that provides vastly superior compression. You can use the Quality Slider to compress the image until it safely fits under the limit, without losing visual fidelity.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-12 mb-5">The Server Banner Safe Zone</h3>
            <p>
              To unlock a Server Banner, your community needs to reach <strong>Server Boost Level 2</strong>. It sits at the very top of your channel list and requires a 960x540 (16:9) image.
            </p>
            <p>
              <strong>The Safe Zone:</strong> Discord lays your Server&apos;s Name (e.g., &quot;My Awesome Server&quot;) in white text directly over the top of the banner image. Furthermore, the top 48 pixels of the banner are darkened with a subtle shadow gradient to ensure that text is readable. Therefore, you should never place important logos or text in the top 20% of your banner image. Use our <strong>Live UI Preview</strong> to see exactly how your specific server name text will overlay your cropped image.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-success mt-12 mb-5">The Server Icon Mask Trap</h3>
            <p>
              Even though Discord requires you to upload a <code>1:1 Square</code> image for your Server Icon (512x512), the app will apply a circular mask over it in the UI. If you have text or a logo near the corners of your image, it will be completely cut off in the chat log and server list. 
            </p>
            <p>
              <em>Pro Tip:</em> Select the &quot;Server Icon&quot; tab in our resizer. The cropping tool will automatically overlay a circular guide over your square canvas. Adjust the zoom slider on the left to ensure your logo sits perfectly inside the circle.
            </p>
          </div>
        </article>

        {/* Interactive FAQ Section */}
        <section className="mb-20 sm:mb-32 max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-foreground mb-10 sm:mb-14 tracking-tight text-balance">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3 sm:space-y-4">
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" defaultChecked />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What size is a Discord Custom Emoji?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Discord custom emojis must be exactly 128x128 pixels (a 1:1 square ratio) and under 256KB in file size. If your image is too large, use the WebP export option in our tool to compress the file size without losing quality.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What are the Discord Server Banner dimensions?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Discord Server Banners require a resolution of 960x540 pixels (a 16:9 aspect ratio). The top 48 pixels are covered by the server name text, so avoid putting important logos at the very top. This feature requires Server Boost Level 2.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Why is my Discord banner blurry?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>If you upload an image that is not exactly a 16:9 aspect ratio or is significantly larger than 960x540, Discord&apos;s automated server compression will forcefully shrink it to fit, resulting in a blurry image. Use our tool to crop it to the exact pixel size before uploading to bypass Discord&apos;s aggressive compression.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Does this tool steal or save my images?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Absolutely not. This tool is built entirely on client-side HTML5 Javascript. When you upload an image, it is loaded into your web browser&apos;s local memory. The cropping and compression happen on your device&apos;s CPU. No files are ever sent to our servers.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-[#5865F2]/10 via-primary/5 to-transparent p-10 sm:p-14 md:p-20 rounded-[2rem] sm:rounded-[3rem] text-center border border-[#5865F2]/20 shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight text-balance">
              Make Your Server Stand Out
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-balance">
              Stop guessing dimensions and fighting file limits. Crop your assets to the exact pixel requirements and see a live preview of how they will look in the Discord app right now.
            </p>
            <a href="#top" className="btn bg-[#5865F2] hover:bg-[#4752C4] text-white border-none btn-md sm:btn-lg px-12 py-4 h-auto rounded-full shadow-xl shadow-[#5865F2]/30 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
              Start Cropping Now
            </a>
          </div>
        </section>

        <MoreToolsSection currentToolSlug="discord-asset-resizer" />
      </div>
    </div>
  );
}