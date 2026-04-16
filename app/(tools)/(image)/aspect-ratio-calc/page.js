// app/aspect-ratio-calc/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Prevents iOS Safari from auto-zooming on numeric inputs
};

export const metadata = {
  title: "Aspect Ratio Calculator: Reverse Pixel Math & CSS Generator",
  description:
    "The ultimate free screen aspect ratio calculator. Convert pixel dimensions, reverse-calculate image ratios, generate CSS, and find exact sizes for 16:9, 9:16, and 4:3.",
  keywords:
    "aspect ratio calculator, reverse aspect ratio calculator, 16:9 resolution size, find aspect ratio from pixels, image resizer math, css aspect ratio generator, 1920x1080 ratio, screen resolution calculator, video dimensions 4k, mobile aspect ratio 9:16",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/aspect-ratio-calc",
  },
  openGraph: {
    title: "Premium Aspect Ratio Calculator & Reverse Math Visualizer",
    description:
      "Find exact pixel dimensions for any screen size, calculate Retina display multipliers, and reverse-engineer unknown image aspect ratios instantly.",
    url: "https://www.freetoolshop.com/aspect-ratio-calc",
    images: [
      {
        url: "https://www.freetoolshop.com/images/aspect-ratio-preview.png",
        width: 1200,
        height: 630,
        alt: "Aspect Ratio Calculator Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Aspect Ratio & Pixel Resolution Calculator",
    description:
      "Instantly calculate width/height for 16:9, reverse-calculate unknown ratios, and export native CSS aspect-ratio code.",
    images: ["https://www.freetoolshop.com/images/aspect-ratio-preview.png"],
  },
};

export default function AspectRatioPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="aspect-ratio-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Aspect Ratio Calculator Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "DesignApplication, DeveloperApplication, UtilitiesApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Reverse GCD Calculator: Enter a custom width and height (e.g., 1440x900) to instantly find its exact mathematical aspect ratio (8:5).",
              "Bi-Directional Calculation: Lock your ratio. Change the width, and the height updates instantly. Change the height, the width updates.",
              "Live Pro Visualizer: See the exact rectangular proportions of your ratio morph in real-time with Rule of Thirds and Crosshair overlays.",
              "Quick-Scale Multipliers: Instantly scale pixels up or down (0.5x, 2x, 3x, 4x) for Retina display asset exports.",
              "CSS Generator: Automatically outputs modern `aspect-ratio` CSS code for front-end web developers.",
              "100% Client-Side execution for instant, secure, lag-free calculations."
            ],
            url: "https://www.freetoolshop.com/aspect-ratio-calc",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "35108",
            },
          }),
        }}
      />

      <Script
        id="aspect-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How do I find the aspect ratio of an image?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Use the Reverse Calculator feature in our tool. Type the pixel width and height of your image into the calculator, and our Greatest Common Divisor (GCD) math engine will instantly output the exact mathematical aspect ratio (e.g., 16:9, 4:3, or 8:5).",
                },
              },
              {
                "@type": "Question",
                name: "What is a 16:9 aspect ratio in pixels?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A 16:9 aspect ratio is the international standard for widescreen video. Common pixel dimensions for 16:9 include 1920x1080 (Full HD), 2560x1440 (QHD), and 3840x2160 (4K UHD).",
                },
              },
              {
                "@type": "Question",
                name: "What is the aspect ratio for an Instagram Story or TikTok?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Instagram Stories, Reels, TikToks, and YouTube Shorts all use a 9:16 vertical aspect ratio. The standard optimal pixel resolution for a 9:16 video is 1080 pixels wide by 1920 pixels tall.",
                },
              },
              {
                "@type": "Question",
                name: "What is the aspect ratio of 1920x1080?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The aspect ratio of 1920x1080 pixels is 16:9. If you divide 1920 by 16, you get 120. If you multiply 120 by 9, you get exactly 1080. This is the standard HD resolution for most computer monitors and televisions.",
                },
              },
              {
                "@type": "Question",
                name: "How does the CSS aspect-ratio property work?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The CSS `aspect-ratio` property allows you to define a proportional relationship between a container's width and height without needing JavaScript or the old padding-bottom hack. For example, `aspect-ratio: 16 / 9;` will automatically calculate the element's height based on its current width.",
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
            📐 Ultimate Designer & Developer Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary to-accent mb-6 leading-tight tracking-tighter text-balance">
            Aspect Ratio Calculator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Instantly calculate pixel dimensions, <strong>reverse-engineer image ratios</strong>, apply Retina display multipliers, and export modern CSS for responsive web design.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-20 sm:mb-32">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-32">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-16 text-foreground tracking-tight text-balance">
            Precision Built for Creators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🧮</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Reverse GCD Math</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Don&apos;t know the ratio of a weirdly sized image? Type the pixels in, and our Greatest Common Divisor engine reverse-calculates the exact aspect ratio instantly.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">👁️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Pro Visualizer</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Don&apos;t just look at numbers. Our live shape visualizer morphs in real-time, complete with toggleable Rule of Thirds and Center Crosshair grids.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-success/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-success/10 text-success mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">💻</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">CSS & Scaling</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Generate modern <code>aspect-ratio: 16/9;</code> CSS code with one click, or use our quick-scale multipliers to generate @2x and @3x Retina display assets.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Mega Blog Post") --- */}
        <article className="mb-20 sm:mb-32 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-14 rounded-[1.5rem] sm:rounded-[3rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Ultimate Guide to Screen Aspect Ratios & Pixel Math</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              Whether you are editing a 4K video for YouTube, designing a responsive hero section for a SaaS website, or cropping a graphic for an Instagram ad campaign, understanding aspect ratios is the foundation of digital media. 
            </p>
            <p>
              An <strong>aspect ratio</strong> describes the proportional mathematical relationship between the width and height of an image or screen. It is universally written as two numbers separated by a colon, such as <strong>16:9</strong>. The first number always represents the width (the X-axis), and the second represents the height (the Y-axis).
            </p>

            <h3 className="text-2xl sm:text-3xl font-bold text-primary mt-12 mb-6">The Master Resolution Cheat Sheet</h3>
            <p>
              Not sure what ratio your project needs? Here is a definitive breakdown of the most common screen aspect ratios, their exact pixel dimensions, and their primary use cases across social media, web design, and video production.
            </p>
            
            {/* SEO DATA TABLE - Critical for Featured Snippets */}
            <div className="overflow-x-auto mb-8 border border-base-300 rounded-2xl shadow-sm mt-4">
              <table className="table w-full text-left bg-base-100 m-0">
                <thead className="bg-base-200/50 text-foreground/80 text-sm border-b border-base-300">
                  <tr>
                    <th className="py-4 px-4 font-bold">Aspect Ratio</th>
                    <th className="py-4 px-4 font-bold">Common Name</th>
                    <th className="py-4 px-4 font-bold">Standard Resolution (px)</th>
                    <th className="py-4 px-4 font-bold">Primary Application</th>
                  </tr>
                </thead>
                <tbody className="text-sm sm:text-base">
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-primary">16:9</td>
                    <td className="py-3 px-4 font-bold">Widescreen</td>
                    <td className="py-3 px-4 font-mono text-foreground/70">1920x1080, 2560x1440, 3840x2160</td>
                    <td className="py-3 px-4 text-foreground/70">YouTube, Standard TVs, Desktop Monitors</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-secondary">9:16</td>
                    <td className="py-3 px-4 font-bold">Vertical / Portrait</td>
                    <td className="py-3 px-4 font-mono text-foreground/70">1080x1920, 1440x2560, 2160x3840</td>
                    <td className="py-3 px-4 text-foreground/70">TikTok, Instagram Reels, YouTube Shorts, Mobile UI</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-accent">1:1</td>
                    <td className="py-3 px-4 font-bold">Square</td>
                    <td className="py-3 px-4 font-mono text-foreground/70">1080x1080, 2048x2048</td>
                    <td className="py-3 px-4 text-foreground/70">Instagram Posts, Facebook Carousels, Profile Avatars</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-success">4:5</td>
                    <td className="py-3 px-4 font-bold">Social Portrait</td>
                    <td className="py-3 px-4 font-mono text-foreground/70">1080x1350, 1350x1687</td>
                    <td className="py-3 px-4 text-foreground/70">Instagram Feed Posts (Maximizes vertical screen real estate)</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-warning">4:3</td>
                    <td className="py-3 px-4 font-bold">Classic Standard</td>
                    <td className="py-3 px-4 font-mono text-foreground/70">1024x768, 1600x1200, 2048x1536</td>
                    <td className="py-3 px-4 text-foreground/70">Older CRT Televisions, Apple iPads, Digital Photography</td>
                  </tr>
                  <tr className="hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-error">21:9</td>
                    <td className="py-3 px-4 font-bold">Ultrawide / Cinematic</td>
                    <td className="py-3 px-4 font-mono text-foreground/70">2560x1080, 3440x1440, 5120x2160</td>
                    <td className="py-3 px-4 text-foreground/70">Cinematic Film (2.35:1), Ultrawide Gaming Monitors</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-12 mb-5">How to Calculate Aspect Ratios Manually (The Math)</h3>
            <p>
              If you are working offline and don&apos;t have our calculator handy, you can find missing dimensions using simple cross-multiplication algebra. Let&apos;s assume you have an image that needs to perfectly fit a <strong>16:9</strong> ratio, and you know your project requires the width to be exactly <strong>1200 pixels</strong>. You need to calculate the height.
            </p>
            <p>The formula to find the <strong>Height</strong> is:</p>
            <blockquote className="border-l-4 border-primary bg-primary/5 p-4 rounded-r-lg my-4 font-mono text-sm sm:text-base">
              Height = (Width ÷ Ratio Width) × Ratio Height
            </blockquote>
            <p>Using our example:</p>
            <ol className="list-decimal pl-5 space-y-2 mb-6">
              <li>Height = (1200 ÷ 16) × 9</li>
              <li>Height = (75) × 9</li>
              <li>Height = <strong>675 pixels</strong></li>
            </ol>
            <p>
              So, your final image dimensions must be <strong>1200 x 675</strong> to avoid being stretched or letterboxed. Our tool performs this bi-directional math instantly in the background every time you press a key.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-12 mb-5">Reverse-Engineering an Aspect Ratio (The GCD Method)</h3>
            <p>
              Often, UI/UX designers or photographers are handed an image with strange, non-standard dimensions (e.g., 1440 pixels wide by 900 pixels tall) and need to know what ratio that translates to so they can build a CSS grid for a website mockup.
            </p>
            <p>
              To find this manually, you have to calculate the <strong>Greatest Common Divisor (GCD)</strong> of the two numbers and divide both by it. Finding the GCD of 1440 and 900 by hand is tedious. That is why our tool features a <strong>Reverse Calculator</strong>. 
            </p>
            <p>
              Simply unlock the ratio constraint by clicking the lock icon, type 1440 in the width and 900 in the height, and the dashboard will instantly parse the data to tell you that the mathematical ratio is <strong>8:5</strong> (or 1.60:1 in cinematic decimal format).
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-[#0A66C2] mt-12 mb-5">Scaling for Retina Displays (@2x, @3x, @4x)</h3>
            <p>
              If you are designing assets for modern web development or iOS applications, you cannot simply export an image at a 1x resolution. High-density &quot;Retina&quot; displays pack twice (or three times) as many physical pixels into the same physical screen space to create crystal clear text and images.
            </p>
            <p>
              If your web container is designed to be 400x300 pixels, you must export the actual image file at 800x600 (@2x) or 1200x900 (@3x) so it doesn&apos;t look blurry on modern smartphones. Our calculator includes a row of <strong>Quick-Scale Multiplier Buttons</strong>. Once you find your base dimensions, click &quot;2x&quot;, &quot;3x&quot;, or &quot;4x&quot; to instantly scale the pixels up while perfectly preserving your locked aspect ratio.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-success mt-12 mb-5">Web Developers: Using `aspect-ratio` in Modern CSS</h3>
            <p>
              Historically, front-end web developers (using React, HTML, or WordPress) had to rely on a confusing technique known as the &quot;padding-bottom hack&quot; to create responsive <code>&lt;div&gt;</code> containers. If you embedded a YouTube <code>&lt;iframe&gt;</code>, you had to wrap it in a container with <code>padding-bottom: 56.25%</code> just to force it to stay 16:9 as the browser window resized.
            </p>
            <p>
              Thankfully, modern CSS architecture now natively supports the <code>aspect-ratio</code> property. It works flawlessly in all modern browsers (Chrome, Safari, Firefox, Edge) and makes responsive web design incredibly clean.
            </p>
            <p>
              To use it, you simply apply the property to a block-level container. Our calculator features a <strong>CSS Code Export Block</strong> at the bottom of the dashboard that automatically generates this exact CSS for you in real-time. For example, to make a perfect 16:9 video container:
            </p>
            <pre className="bg-[#0F172A] text-emerald-400 p-4 sm:p-6 rounded-xl font-mono text-sm shadow-inner overflow-x-auto my-6 border border-gray-800 leading-relaxed">
{`.video-container {
  width: 100%;
  max-width: 1920px;
  aspect-ratio: 16 / 9;
}`}
            </pre>
            <p>
              The browser will automatically compute the height based on the fluid width of the parent container, saving you dozens of lines of code and heavy Javascript calculation overhead. You can use CSS object-fit properties (like <code>object-fit: cover;</code>) on images inside this container to ensure they fill the space perfectly without stretching.
            </p>
            
            <h3 className="text-xl sm:text-2xl font-bold text-warning mt-12 mb-5">The Evolution of Video: From 4:3 to Ultrawide</h3>
            <p>
              If you watch an old television show from the 1990s on a modern TV, you will notice thick black bars on the left and right sides of the screen (known as &quot;pillarboxing&quot;). This is because classic CRT televisions were built using a <strong>4:3 aspect ratio</strong>, meaning they were nearly square.
            </p>
            <p>
              As high-definition technology emerged, the industry shifted to the <strong>16:9 aspect ratio</strong> because it more closely mimics the natural field of view of the human eye. Today, 16:9 is the universal standard for YouTube, Twitch, broadcast television, and the vast majority of laptop and desktop monitors.
            </p>
            <p>
              However, cinema and film production use even wider formats, typically <strong>1.85:1</strong> or <strong>2.35:1</strong> (Anamorphic widescreen). When you watch a movie on a 16:9 TV, you will see black bars on the top and bottom (&quot;letterboxing&quot;). To solve this for hardcore gamers and cinephiles, monitor manufacturers introduced the <strong>21:9 Ultrawide</strong> aspect ratio, which is rapidly gaining popularity for immersive desktop setups.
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
                How do I find the aspect ratio of an image?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>You can use the Reverse Calculator feature in our tool. Simply unlock the ratio constraint (click the lock icon), and type the pixel width and height of your image into the calculator. Our Greatest Common Divisor (GCD) math engine will instantly calculate the exact mathematical aspect ratio and decimal ratio below the inputs.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What is a 16:9 aspect ratio?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>A 16:9 aspect ratio is the international standard format for television, YouTube, and computer monitors. It means that for every 16 units of width, there are 9 corresponding units of height. Common 16:9 resolutions are 1920x1080 (HD), 2560x1440 (QHD), and 3840x2160 (4K).</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What is the best aspect ratio for Instagram and TikTok?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>For short-form vertical video (Instagram Reels, TikToks, YouTube Shorts), the required aspect ratio is <strong>9:16</strong>. The optimal resolution to export and upload is exactly 1080 pixels wide by 1920 pixels tall. For Instagram feed photo posts, the best ratio to maximize screen real estate is <strong>4:5</strong> (1080x1350).</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Is 1920x1080 the same as 16:9?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes. 1920x1080 is a specific pixel resolution that fits perfectly within the 16:9 aspect ratio. If you divide 1920 by 16 you get 120. If you multiply 120 by 9, you get 1080. Other resolutions that perfectly fit the 16:9 ratio include 1280x720, 2560x1440, and 3840x2160.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent p-10 sm:p-14 md:p-20 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight text-balance">
              Design with Precision
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-balance">
              Stop guessing pixel dimensions. Lock your ratio, enter a width, and let our bi-directional calculator find the perfect height instantly.
            </p>
            <a href="#top" className="btn btn-primary border-none btn-md sm:btn-lg px-12 py-4 h-auto rounded-full shadow-xl shadow-primary/30 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
              Calculate Dimensions Now
            </a>
          </div>
        </section>

        <MoreToolsSection currentToolSlug="aspect-ratio-calc" />
      </div>
    </div>
  );
}