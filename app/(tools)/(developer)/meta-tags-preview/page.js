// app/meta-tags-preview/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Prevents iOS Safari from auto-zooming on inputs
};

export const metadata = {
  title: "Meta Tags & Open Graph Previewer | Discord & Local OG Tester",
  description:
    "Free Open Graph and Meta Tags generator. Preview links on Google, Twitter, Facebook, and Discord in Dark Mode. Test local images & favicons before deploying.",
  keywords:
    "meta tags generator, open graph previewer, discord link preview tester, test og:image locally, facebook link preview tester, twitter card validator, twitter summary_large_image, next js metadata export, google title length checker, test local favicon, seo health score",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/meta-tags-preview",
  },
  openGraph: {
    title: "Premium Meta Tags, Discord & Open Graph Tester",
    description:
      "Stop deploying broken link previews. Test your SEO meta tags, preview local Open Graph images in Dark Mode, and export modern Next.js metadata code instantly.",
    url: "https://www.freetoolshop.com/meta-tags-preview",
    images: [
      {
        url: "https://www.freetoolshop.com/images/meta-tags-preview.png",
        width: 1200,
        height: 630,
        alt: "Meta Tags Preview Tool Dashboard",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Open Graph Tester, Discord Mockups & Next.js Generator",
    description:
      "Preview how your links appear on Google, Discord, and social media. Drag and drop local images and favicons to test your layout before hosting.",
    images: ["https://www.freetoolshop.com/images/meta-tags-preview.png"],
  },
};

export default function MetaTagsPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="meta-tags-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Open Graph & Meta Tags Previewer Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "DeveloperApplication, SEOApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Live Discord & Slack Mockups: See exactly how your links will unfold in web3 and developer communities.",
              "Light & Dark Mode Toggles: Preview your Open Graph cards in both themes.",
              "Local Image & Favicon Testing: Drag and drop local files to preview your OG image and Google Search Favicon before deploying.",
              "Live SEO Health Score: Gamified 0-100 grading engine that evaluates title length, description truncation, and image presence.",
              "Twitter Card Toggles: Instantly switch between `summary` and `summary_large_image` to see the formatting difference.",
              "Next.js App Router Export: Automatically generates the modern `export const metadata = {}` object for React developers."
            ],
            url: "https://www.freetoolshop.com/meta-tags-preview",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "28412",
            },
          }),
        }}
      />

      <Script
        id="meta-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is the difference between Twitter summary and summary_large_image?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The `summary` card displays a small, square thumbnail image next to your text. The `summary_large_image` card displays a massive, full-width image spanning the entire tweet. For maximum engagement and click-through rates, marketers strongly prefer `summary_large_image`.",
                },
              },
              {
                "@type": "Question",
                name: "How do I test how my link will look in Discord?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Discord uses the Open Graph protocol to generate rich embeds. You can use our tool, select the 'Discord' tab, and toggle 'Dark Mode' to see a pixel-perfect mockup of how your link will appear in a Discord server chat.",
                },
              },
              {
                "@type": "Question",
                name: "Can I test a Favicon before making my website live?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes! Google Search results now prominently feature your website's Favicon next to the URL. Our tool allows you to upload a local Favicon image from your computer to preview exactly how it looks in the Google SERP mockup.",
                },
              },
              {
                "@type": "Question",
                name: "What size should my Open Graph (og:image) be?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The optimal size for an Open Graph image is 1200 x 630 pixels (a 1.91:1 aspect ratio). This ensures the image displays perfectly without cropping across Facebook, Twitter, and LinkedIn.",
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
            🌐 Technical SEO & Web Dev Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary to-accent mb-6 leading-tight tracking-tighter text-balance">
            Meta Tags & Open Graph Tester
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Stop deploying broken link previews. Test your titles, <strong>local Open Graph images</strong>, and favicons across Google, Twitter, and Discord in real-time.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-20 sm:mb-32">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-32">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-16 text-foreground tracking-tight text-balance">
            The Ultimate Link Preview Workflow
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🎯</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Live SEO Health Score</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Don&apos;t guess if your tags are good. Our live 0-100 grading engine evaluates title lengths, description truncation, and image presence instantly.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🌓</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Discord & Dark Mode</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Preview your links exactly how they will appear in web3 and dev communities. Toggle Dark Mode to ensure your logos and transparent PNGs look perfect.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-success/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-success/10 text-success mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">⚡</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Next.js App Router Export</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Tired of writing HTML meta tags? Toggle the developer export to instantly generate the modern <code>export const metadata</code> object for React.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Mega Blog Post") --- */}
        <article className="mb-20 sm:mb-32 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-14 rounded-[1.5rem] sm:rounded-[3rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Complete Guide to Meta Tags and Open Graph (2024)</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              When you paste a URL into a Slack channel, a Discord server, or a Twitter post, a beautiful &quot;rich card&quot; usually appears containing an image, a bold title, and a brief description. 
            </p>
            <p>
              This isn&apos;t magic; it is powered by hidden lines of code in your website&apos;s <code>&lt;head&gt;</code> section known as <strong>Meta Tags</strong> and the <strong>Open Graph Protocol</strong>. If your website lacks these tags, your shared links will look like spammy, bare URLs, resulting in drastically lower click-through rates (CTR).
            </p>

            <h3 className="text-2xl sm:text-3xl font-bold text-primary mt-12 mb-6">What is the Open Graph Protocol?</h3>
            <p>
              Originally created by Facebook in 2010, the Open Graph (OG) protocol was designed to allow any webpage to have the same rich functionality as a native Facebook object. Today, nearly every major platform—including LinkedIn, Twitter (X), iMessage, and Discord—reads Open Graph tags to generate link previews.
            </p>
            <p>The core tags required for a functioning rich card are:</p>
            <ul className="list-disc pl-5 space-y-2 mb-6">
              <li><code>og:title</code> - The bold title of your page.</li>
              <li><code>og:description</code> - A 1-2 sentence summary of the content.</li>
              <li><code>og:image</code> - The URL of the image you want to display in the card.</li>
              <li><code>og:site_name</code> - The overarching name of your brand or website.</li>
            </ul>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-12 mb-5">Optimal Image Sizes & Aspect Ratios</h3>
            <p>
              The most common mistake web developers make is using a square image (1:1) or an image that is too small for their <code>og:image</code>. If the image doesn&apos;t meet the platform&apos;s requirements, the social network will aggressively crop it or shrink it into a tiny thumbnail, killing your engagement.
            </p>
            <p>
              Our tool includes a <strong>Smart Aspect Ratio Checker</strong>. If you upload an image that isn&apos;t formatted correctly, it will throw a warning. The universal safe zone for Open Graph images is <strong>1200x630 pixels (a 1.91:1 ratio)</strong>.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-[#1DA1F2] mt-12 mb-5">Twitter Cards: Summary vs. Summary_Large_Image</h3>
            <p>
              Twitter (X) handles link previews slightly differently. They use their own proprietary tags (e.g., <code>twitter:card</code>). The biggest mistake marketers make is leaving this tag set to the default <code>summary</code>.
            </p>
            <p>
              A <code>summary</code> card forces your beautiful 1200x630 image to be aggressively cropped into a tiny square thumbnail aligned to the left of your text. By changing this tag to <code>summary_large_image</code>, Twitter will display a massive, full-width billboard image that takes up significant screen real estate. Use the toggle in our tool&apos;s Twitter tab to see this dramatic difference in real-time.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-[#5865F2] mt-12 mb-5">The Discord & Slack Ecosystem (Dark Mode)</h3>
            <p>
              Many modern SaaS tools, web3 projects, and gaming startups don&apos;t get their primary traffic from Facebook—they get it from Discord and Slack.
            </p>
            <p>
              These developer-centric platforms almost exclusively run in <strong>Dark Mode</strong>. If your Open Graph image is a transparent PNG with black text, it will completely disappear against Discord&apos;s dark gray background (#313338). Our tool is one of the only previewers on the internet that allows you to toggle a true Dark Mode and view a native Discord Rich Embed mockup.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-12 mb-5">Avoiding Google Truncation & Managing SEO Health</h3>
            <p>
              While Open Graph tags control social media, your standard <code>&lt;title&gt;</code> and <code>&lt;meta name=&quot;description&quot;&gt;</code> tags control how you appear in Google Search Results.
            </p>
            <p>
              Google only provides a limited amount of pixel width for your text. If you write a title or description that is too long, Google will cut it off and replace the end with an ellipsis (...), ruining the impact of your copywriting. 
            </p>
            <p>To fix this, we built a <strong>Live SEO Health Score</strong> into the dashboard. It gamifies your copywriting by checking:</p>
            <ul className="list-disc pl-5 space-y-2 mb-6">
              <li><strong>SEO Title Limit:</strong> Ensures your title is between 30 and 60 characters.</li>
              <li><strong>Meta Description Limit:</strong> Ensures your description is between 120 and 155 characters.</li>
              <li><strong>Favicon Presence:</strong> Google Search results now prominently feature your website&apos;s Favicon next to the URL. Our tool lets you upload a local favicon to ensure your branding is perfect.</li>
            </ul>

            <h3 className="text-xl sm:text-2xl font-bold text-success mt-12 mb-5">Exporting Metadata for Next.js App Router</h3>
            <p>
              If you are building a modern React application using the Next.js App Router (Next.js 13+), you no longer write HTML meta tags manually in a <code>_document.js</code> file. Instead, Next.js relies on a Javascript configuration object.
            </p>
            <p>
              Our tool features a Developer Export engine specifically for this. Simply toggle the code export block from &quot;HTML Tags&quot; to &quot;Next.js App Router&quot;. We will automatically format your inputs into the exact <code>export const metadata = &#123; ... &#125;</code> object required by Next.js, ready for you to copy and paste at the top of your `page.js` or `layout.js` files.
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
                What is the difference between Twitter summary and summary_large_image?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>The <code>summary</code> card displays a small, square thumbnail image next to your text. The <code>summary_large_image</code> card displays a massive, full-width image spanning the entire tweet. For maximum engagement and click-through rates, marketers strongly prefer <code>summary_large_image</code>. You can toggle between these two views in our Twitter mockups.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                How do I test how my link will look in Discord?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Discord uses the Open Graph protocol to generate rich embeds. You can use our tool, select the &apos;Discord&apos; tab, and toggle &apos;Dark Mode&apos; to see a pixel-perfect mockup of how your link will appear in a Discord server chat.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Can I test an Open Graph image without uploading it to my server?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes! Most OG testers on the internet require a live, hosted URL. Our tool utilizes local browser memory (HTML5 File API), allowing you to drag and drop an image file directly from your computer to preview exactly how it will look before you deploy it.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                How do I add meta tags in Next.js?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>If you are using the Next.js App Router, you do not write HTML tags manually. You export a <code>metadata</code> object from your page or layout file. Use the export toggle on our code block below to instantly generate the exact Javascript object required by Next.js.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent p-10 sm:p-14 md:p-20 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight text-balance">
              Stop Deploying Broken Previews
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-balance">
              Test your titles, descriptions, and local OG images in real-time. Hit 100/100 on your SEO score and export flawless Next.js code instantly.
            </p>
            <a href="#top" className="btn btn-primary border-none btn-md sm:btn-lg px-12 py-4 h-auto rounded-full shadow-xl shadow-primary/30 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
              Optimize Meta Tags Now
            </a>
          </div>
        </section>

        <MoreToolsSection currentToolSlug="meta-tags-preview" />
      </div>
    </div>
  );
}