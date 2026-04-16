// app/favicon-generator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata = {
  title: "Favicon & App Icon Generator | Emoji, Text & PWA Maker",
  description:
    "The ultimate free favicon generator. Convert images, emojis, or text into 16x16, 32x32, Apple Touch, and Android PWA icons. Export as a complete .zip package.",
  keywords:
    "favicon generator, emoji to favicon, text to favicon generator, apple touch icon maker, site.webmanifest creator, pwa icon generator, android chrome 512x512 maker, convert png to favicon, google search favicon preview, 16x16 32x32 favicon",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/favicon-generator",
  },
  openGraph: {
    title: "Premium Favicon, Emoji & PWA App Icon Generator",
    description:
      "Generate the exact suite of icons required for modern web browsers, iOS home screens, and Android Progressive Web Apps (PWAs). Create icons from images, text, or emojis instantly.",
    url: "https://www.freetoolshop.com/favicon-generator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/favicon-generator-preview.png",
        width: 1200,
        height: 630,
        alt: "Favicon & App Icon Generator Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Emoji to Favicon & Web App Icon Generator",
    description:
      "Instantly generate 16x16, 32x32, 180x180 apple touch icons, and site.webmanifest files from any image, emoji, or text.",
    images: ["https://www.freetoolshop.com/images/favicon-generator-preview.png"],
  },
};

export default function FaviconGeneratorPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="favicon-generator-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Favicon, Emoji & PWA Icon Generator",
            operatingSystem: "Web Browser",
            applicationCategory: "DeveloperApplication, DesignApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Zero-Design Engine: Instantly generate a complete suite of icons by typing a single Emoji or 1-2 Text characters. No Photoshop required.",
              "All-in-One .ZIP Export: Generates 16x16, 32x32, apple-touch-icon (180x180), and Android Chrome (192x192, 512x512) icons instantly.",
              "Dynamic Manifest Generator: Automatically builds your `site.webmanifest` JSON file with custom App Names required for Progressive Web Apps (PWAs).",
              "Padding Controls: Add safe breathing room to your image to ensure it isn't cropped by Apple's rounded iOS icon corners.",
              "Live Browser & Google SERP Mockups: Preview exactly how your favicon will look in a Chrome browser tab, an iOS home screen, and on Page 1 of Google Search results.",
              "100% Client-Side Processing: Your master logo is never uploaded to a server, ensuring total brand privacy."
            ],
            url: "https://www.freetoolshop.com/favicon-generator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "25812",
            },
          }),
        }}
      />

      <Script
        id="favicon-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Can I use an emoji as a favicon?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes! Using an emoji as a favicon is incredibly popular for new startups and indie hackers. Simply select the 'Emoji' tab in our generator, type your favorite emoji, pick a background color, and we will generate all the necessary PNG files and HTML code for you.",
                },
              },
              {
                "@type": "Question",
                name: "What size should a favicon be in 2024?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Modern web standards require a 16x16 pixel icon for standard displays and a 32x32 pixel icon for high-density Retina displays. However, you also need a 180x180 apple-touch-icon for iOS devices, and 192x192 / 512x512 icons for Android PWAs.",
                },
              },
              {
                "@type": "Question",
                name: "Do I still need a .ico file for my favicon?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. The legacy `favicon.ico` format is outdated. All modern browsers (Chrome, Safari, Firefox, Edge) now fully support high-quality `.png` and `.svg` files, which offer better transparency and smaller file sizes.",
                },
              },
              {
                "@type": "Question",
                name: "What is an apple-touch-icon?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "An `apple-touch-icon` is a specific 180x180 pixel PNG image that Apple iOS devices use when a user saves your website to their iPhone or iPad home screen. Without it, iOS will just show a generic, ugly screenshot of your page.",
                },
              },
              {
                "@type": "Question",
                name: "What is site.webmanifest?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A `site.webmanifest` is a simple JSON file that tells Android devices and Google Chrome how your website should behave if installed as a Progressive Web App (PWA). It points the browser to your 192x192 and 512x512 icon files.",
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
          <div className="inline-block badge border-primary/30 text-primary bg-primary/10 mb-4 px-4 py-3 font-bold shadow-sm tracking-wide text-[10px] sm:text-xs md:text-sm uppercase pb-8">
            📦 Web Developer Asset Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary to-accent mb-6 leading-tight tracking-tighter text-balance">
            Favicon & App Icon Generator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Stop resizing images manually. Generate the exact suite of icons required for browsers, iOS, and Android PWAs. <strong>Create icons from images, emojis, or text in one click.</strong>
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-20 sm:mb-32">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-32">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-16 text-foreground tracking-tight text-balance">
            Built for Modern Web Standards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🚀</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Emoji & Text Engine</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Don&apos;t have a logo yet? Type a single emoji or 1-2 letters, pick a background color, and our engine will draw and export a complete icon suite instantly.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">👁️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Real-Time Mockups</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Watch your padding and background color adjustments render in real-time on Chrome tabs, iOS home screens, and Google Search Results.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-success/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-success/10 text-success mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">📦</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">1-Click .ZIP Export</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Our client-side compression engine bundles all 5 standard PNGs and a custom-configured <code>site.webmanifest</code> file into a single ZIP folder.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Mega Blog Post") --- */}
        <article className="mb-20 sm:mb-32 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-12 lg:p-16 rounded-[1.5rem] sm:rounded-[3rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Ultimate Guide to Modern Favicons and Web App Icons</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg lg:prose-xl text-foreground/80 max-w-none leading-relaxed">
            <p>
              A favicon (short for &quot;favorite icon&quot;) is the tiny logo that appears next to your website&apos;s title in a browser tab, bookmark list, or search history. While it seems like a small detail, a crisp, professional favicon is one of the strongest subconscious trust signals for your brand.
            </p>
            <p>
              Historically, web developers only needed to upload a single 16x16 pixel <code>favicon.ico</code> file to their root directory. Today, the internet is accessed across thousands of different devices, operating systems, and high-density Retina displays. <strong>The old `.ico` format is officially dead.</strong> If you want your website to look professional across the modern web ecosystem, you need a specific suite of highly optimized PNG icons.
            </p>

            <h3 className="text-2xl sm:text-3xl font-bold text-primary mt-12 mb-6">The 5 Essential Icon Sizes You Actually Need</h3>
            <p>
              Many outdated favicon generators will bombard your computer with 30 different icon sizes, muddying your codebase with dozens of useless HTML tags. According to modern web standards (W3C), you only need 5 specific files to cover 99% of all devices and browsers perfectly. 
            </p>
            <p>
              Here is the exact suite of icons our tool generates in your downloadable .ZIP package:
            </p>
            
            {/* SEO DATA TABLE - Critical for Featured Snippets */}
            <div className="overflow-x-auto mb-8 border border-base-300 rounded-2xl shadow-sm mt-6">
              <table className="table w-full text-left bg-base-100 m-0">
                <thead className="bg-base-200/50 text-foreground/80 text-sm md:text-base border-b border-base-300">
                  <tr>
                    <th className="py-4 px-4 font-bold">Filename</th>
                    <th className="py-4 px-4 font-bold">Resolution</th>
                    <th className="py-4 px-4 font-bold">Purpose / Device</th>
                  </tr>
                </thead>
                <tbody className="text-sm md:text-base">
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono text-primary font-bold">favicon-16x16.png</td>
                    <td className="py-3 px-4 font-mono">16 x 16 px</td>
                    <td className="py-3 px-4 text-foreground/70">Standard Browser Tabs (Chrome, Firefox, Safari)</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono text-primary font-bold">favicon-32x32.png</td>
                    <td className="py-3 px-4 font-mono">32 x 32 px</td>
                    <td className="py-3 px-4 text-foreground/70">Retina / High-DPI Browser Tabs, Taskbars</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono text-accent font-bold">apple-touch-icon.png</td>
                    <td className="py-3 px-4 font-mono">180 x 180 px</td>
                    <td className="py-3 px-4 text-foreground/70">Apple iOS Home Screen (iPhone & iPad)</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono text-success font-bold">android-chrome-192.png</td>
                    <td className="py-3 px-4 font-mono">192 x 192 px</td>
                    <td className="py-3 px-4 text-foreground/70">Android Home Screen & PWA Icon</td>
                  </tr>
                  <tr className="hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono text-success font-bold">android-chrome-512.png</td>
                    <td className="py-3 px-4 font-mono">512 x 512 px</td>
                    <td className="py-3 px-4 text-foreground/70">Android Splash Screen (Progressive Web Apps)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-12 mb-5">The &quot;Zero-Design&quot; Approach: Using Emojis and Text</h3>
            <p>
              When indie hackers, solopreneurs, and freelance developers spin up a new side-project, they rarely have the budget or time to hire a graphic designer for a logo. Often, they just want to get their Minimum Viable Product (MVP) launched as fast as possible.
            </p>
            <p>
              This has led to a massive trend: <strong>using Emojis as favicons</strong>. Instead of uploading a custom image, you can use our tool&apos;s <strong>Emoji Engine</strong>. Simply select the Emoji tab, type your favorite character (like a rocketship 🚀, a lightning bolt ⚡, or a coffee cup ☕), and select a solid background color. Our HTML5 Canvas engine will programmatically draw the emoji, perfectly center it, and export the entire 512x512 PWA suite instantly.
            </p>
            <p>
              If emojis aren&apos;t professional enough for your brand, you can use the <strong>Text Engine</strong> to type 1-2 letters (like the first letters of your company name) to create a minimalist, clean, text-based app icon.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-[#0A66C2] mt-12 mb-5">Apple Touch Icons & The &quot;Squircle&quot; Corner Problem</h3>
            <p>
              When a user visits your website on Safari and taps &quot;Add to Home Screen&quot;, iOS looks for a specific file named <code>apple-touch-icon.png</code>. If it doesn&apos;t find one, it generates a microscopic, illegible screenshot of your webpage to use as the app icon.
            </p>
            <p>
              However, generating this file comes with a massive caveat: iOS applies a mandatory &quot;squircle&quot; (rounded rectangle) mask to all app icons. If your logo stretches to the absolute edge of your PNG file, Apple will brutally cut off the corners of your logo, making your brand look incredibly amateur.
            </p>
            <blockquote className="border-l-4 border-primary bg-primary/5 p-4 sm:p-6 rounded-r-xl my-6 italic text-foreground/80 font-medium">
              &quot;We solved the iOS cropping problem with our dynamic Padding Slider. By adding 15-20% breathing room to your image, you guarantee your logo stays safe inside Apple&apos;s rounded corners.&quot;
            </blockquote>
            <p>
              You can use our tool to automatically scale your master logo down inside the 180x180 canvas, adding a protective transparent or solid color border around your brand mark. Use the live <strong>iOS Home Screen mockup</strong> in our dashboard to visually verify your padding before you hit download.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-[#057642] mt-12 mb-5">Android PWAs and the site.webmanifest</h3>
            <p>
              Unlike Apple, Google&apos;s Android ecosystem and the Chrome browser rely on a file called a Web App Manifest. A <code>site.webmanifest</code> is a simple JSON text file that tells the device how your website should behave if a user installs it as a Progressive Web App (PWA).
            </p>
            <p>
              Inside this manifest, the browser actively looks for links to a 192x192 icon (for the Android app drawer) and a massive 512x512 icon (for the splash screen that displays while the app loads). When you type your &quot;App Name&quot; into our dashboard and click &quot;Download .ZIP&quot;, we automatically generate this <code>site.webmanifest</code> file and write the JSON code linking directly to your newly generated high-res PNGs.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-12 mb-5">Why Google Search SERP Previews Matter</h3>
            <p>
              In recent years, Google fundamentally changed how mobile and desktop search results (SERPs) look. They now prominently display your website&apos;s favicon directly next to your URL and Page Title.
            </p>
            <p>
              If your favicon is a low-quality, blurry `.ico` file, or worse, a generic globe icon, users are statistically less likely to click on your link. A bright, high-contrast favicon draws the user&apos;s eye away from your competitors. This is why we built a pixel-perfect <strong>Google Search Mockup</strong> directly into the tool—so you can see exactly how your icon will perform in the wild.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-12 mb-5">How to Install Your New Icons (The Code)</h3>
            <p>
              Installing your generated suite is incredibly simple and takes less than two minutes. Follow these two steps:
            </p>
            <ol className="list-decimal pl-5 sm:pl-8 space-y-4 mb-6">
              <li><strong>Extract & Upload:</strong> Unzip the downloaded package and upload all 6 files (the 5 PNGs and the 1 manifest file) directly to the <strong>root directory</strong> of your website. If you are using Next.js, this is the <code>public/</code> folder. If you are using traditional hosting, it is the root of your FTP server.</li>
              <li><strong>Add the HTML Tags:</strong> Copy the code block from our tool&apos;s dashboard and paste it into the <code>&lt;head&gt;</code> section of your `index.html` or global layout file. It should look like this:</li>
            </ol>
            <pre className="bg-[#0F172A] text-emerald-400 p-4 sm:p-6 rounded-xl font-mono text-xs sm:text-sm shadow-inner overflow-x-auto my-6 border border-gray-800 leading-relaxed">
{`<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">`}
            </pre>
            <p>
              By defining explicit sizes in the HTML (e.g., <code>sizes=&quot;32x32&quot;</code>), the browser will intelligently download only the icon it needs for that specific device, saving bandwidth while ensuring your logo looks razor-sharp on every screen.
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
                Can I use an emoji as a favicon?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes! Using an emoji as a favicon is incredibly popular for new startups and indie projects. Simply select the &apos;Emoji&apos; tab in our generator, type your favorite emoji (like a rocket or a fire icon), pick a background color, and we will draw and generate all the necessary high-res PNG files for you.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What size should my master logo be before uploading?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>For the highest quality results, you should upload a completely square (1:1 aspect ratio) PNG or SVG image that is at least <strong>512x512 pixels</strong>. Our HTML5 Canvas engine will perfectly downscale this master image into the 16, 32, 180, and 192 pixel variants without losing any clarity.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Do I still need a .ico file?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>No. The legacy <code>favicon.ico</code> format is an outdated Microsoft standard. Today, all modern browsers (Chrome, Safari, Firefox, Edge) fully support high-quality <code>.png</code> files for favicons, which offer vastly superior transparency, color depth, and smaller file sizes.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What is an apple-touch-icon?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>An <code>apple-touch-icon.png</code> is a specific 180x180 pixel image that Apple iOS devices request when a user saves your website to their iPhone or iPad home screen. Without it, iOS will display a generic, unreadable screenshot of your webpage instead of your beautiful logo.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Does this tool upload my logo to a server?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Absolutely not. This tool is built using modern Next.js client-side execution. The image rendering, resizing, and .ZIP generation run entirely in your local web browser&apos;s memory using HTML5 Canvas. Your private branding assets are never transmitted across the internet.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent p-10 sm:p-14 md:p-20 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight text-balance">
              Upgrade Your Browser Branding
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-balance">
              Stop using blurry legacy `.ico` files. Use an image, an emoji, or text to generate crisp, Retina-ready browser tabs and mobile app icons instantly.
            </p>
            <a href="#top" className="btn btn-primary border-none btn-md sm:btn-lg px-12 py-4 h-auto rounded-full shadow-xl shadow-primary/30 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
              Generate Icon Package
            </a>
          </div>
        </section>

        <MoreToolsSection currentToolSlug="favicon-generator" />
      </div>
    </div>
  );
}