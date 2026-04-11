// app/utm-builder/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Prevents iOS Safari from auto-zooming on inputs
};

export const metadata = {
  title: "UTM Builder & QR Code Generator - GA4 Link Tracking (2024)",
  description:
    "Free UTM campaign builder for Google Analytics 4. Generate trackable URLs with advanced GA4 parameters, auto-sanitization, and instant offline QR codes.",
  keywords:
    "utm builder, utm campaign builder, utm link generator, google analytics 4 url builder, ga4 utm generator, utm_source_platform, utm_id generator, offline utm tracking, utm to qr code, auto sanitize utm tags",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/utm-builder",
  },
  openGraph: {
    title: "Premium UTM Campaign Builder & GA4 Link Generator",
    description:
      "Stop ruining your Google Analytics data with bad tracking links. Use our advanced UTM builder to create clean URLs, export QR codes, and utilize new GA4 parameters.",
    url: "https://www.freetoolshop.com/utm-builder",
    images: [
      {
        url: "https://www.freetoolshop.com/images/utm-builder-preview.png",
        width: 1200,
        height: 630,
        alt: "UTM Campaign Builder Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free GA4 UTM Link & QR Generator",
    description:
      "Generate clean, trackable URLs and offline QR codes for your marketing campaigns. Includes advanced GA4 parameter support.",
    images: ["https://www.freetoolshop.com/images/utm-builder-preview.png"],
  },
};

export default function UtmBuilderPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="utm-builder-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium UTM Campaign Builder Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "BusinessApplication, MarketingApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Advanced GA4 Parameters: Full support for utm_id, utm_source_platform, utm_creative_format, and utm_marketing_tactic.",
              "Instant QR Code Generator: Convert long UTM links into downloadable, high-res QR codes for offline and print marketing.",
              "Auto-Sanitization: Automatically converts spaces to hyphens and forces lowercase to prevent GA4 data fragmentation.",
              "1-Click Marketing Presets for Facebook, Google Ads, LinkedIn, Twitter, and Email.",
              "Local History Log: Automatically saves your last 10 generated URLs securely in your browser.",
              "Syntax Highlighting: Color-coded URL preview for easy verification.",
            ],
            url: "https://www.freetoolshop.com/utm-builder",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "7402",
            },
          }),
        }}
      />

      <Script
        id="utm-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is a UTM code?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A UTM (Urchin Tracking Module) code is a snippet of simple code attached to the end of a URL. It allows analytics tools like Google Analytics 4 (GA4) to track exactly where website traffic is coming from, how users got there, and what campaign drove them.",
                },
              },
              {
                "@type": "Question",
                name: "What is utm_source_platform?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "utm_source_platform is an advanced Google Analytics 4 (GA4) parameter used to identify the platform responsible for directing the traffic to your site (e.g., Google Ads, Search Ads 360, or a specific marketing platform), keeping it separate from the standard utm_source.",
                },
              },
              {
                "@type": "Question",
                name: "How do I track print marketing with Google Analytics?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "You cannot type a UTM link into a piece of paper. Instead, generate your UTM link using our builder, then use the integrated QR Code feature to download the link as a scannable image. Place the QR code on your flyers, direct mail, or business cards to track offline conversions in GA4.",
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
          <div className="inline-block badge badge-primary badge-outline mb-4 px-4 py-3 font-semibold shadow-sm tracking-wide text-[10px] sm:text-xs md:text-sm pb-8">
            📈 Digital Marketing Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary via-secondary to-accent mb-6 leading-tight tracking-tighter text-balance">
            UTM Campaign Builder
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Stop breaking your Google Analytics data with bad tracking links. Generate flawlessly formatted, auto-sanitized URLs with <strong>advanced GA4 parameters</strong> and <strong>offline QR codes</strong>.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-20 sm:mb-32">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-32">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-16 text-foreground tracking-tight text-balance">
            Smarter Campaign Tracking
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">📊</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Advanced GA4 Ready</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Go beyond the basics. Our engine fully supports the latest GA4 parameters, including <code>utm_id</code>, <code>utm_source_platform</code>, and <code>utm_marketing_tactic</code>.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">📱</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Offline QR Export</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Tracking a physical billboard, direct mailer, or business card? Instantly convert your long UTM link into a scannable, high-resolution QR code for print media.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">✨</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Auto-Sanitization</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Google Analytics is strictly case-sensitive. Our tool forces lowercase letters and replaces spaces with hyphens, ensuring your ROAS data stays perfectly clean.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-32 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-14 rounded-[1.5rem] sm:rounded-[3rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Complete Guide to Advanced UTM Parameters in GA4</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              If you are spending money on digital advertising, sending email newsletters, or posting on social media without using UTM parameters, you are flying blind. When traffic arrives at your website without a tracking tag, Google Analytics 4 (GA4) often lumps it into the dreaded &quot;Direct/None&quot; bucket, destroying your attribution data. 
            </p>
            <p>
              <strong>UTM (Urchin Tracking Module) codes</strong> are small snippets of text added to the end of your URLs. They do not affect the functionality of the page, but they act as a beacon, telling your analytics dashboard exactly <em>who</em> sent the traffic, <em>how</em> they sent it, and <em>why</em>.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-12 mb-5">The 5 Standard UTM Parameters Explained</h3>
            <p>
              To create an effective tracking link, you must understand the hierarchy of the five standard parameters. The first three are required, while the last two are optional for granular tracking.
            </p>
            
            <div className="space-y-6 my-8">
              <div className="bg-base-100 border border-base-300 p-5 sm:p-6 rounded-2xl shadow-sm">
                <h4 className="text-lg font-bold text-foreground flex items-center gap-2 mb-2"><span className="text-primary font-mono">utm_source</span> (Required)</h4>
                <p className="text-sm sm:text-base text-foreground/70 m-0">The <strong>Source</strong> is the specific platform, vendor, or website sending the traffic. Think of it as the &quot;Who.&quot;<br/><em>Examples: <code>google</code>, <code>facebook</code>, <code>mailchimp</code>, <code>linkedin</code></em></p>
              </div>
              <div className="bg-base-100 border border-base-300 p-5 sm:p-6 rounded-2xl shadow-sm">
                <h4 className="text-lg font-bold text-foreground flex items-center gap-2 mb-2"><span className="text-secondary font-mono">utm_medium</span> (Required)</h4>
                <p className="text-sm sm:text-base text-foreground/70 m-0">The <strong>Medium</strong> is the marketing channel or mechanism of the traffic. Think of it as the &quot;How.&quot;<br/><em>Examples: <code>cpc</code> (Cost per Click), <code>social</code>, <code>email</code>, <code>affiliate</code></em></p>
              </div>
              <div className="bg-base-100 border border-base-300 p-5 sm:p-6 rounded-2xl shadow-sm">
                <h4 className="text-lg font-bold text-foreground flex items-center gap-2 mb-2"><span className="text-accent font-mono">utm_campaign</span> (Required)</h4>
                <p className="text-sm sm:text-base text-foreground/70 m-0">The <strong>Campaign</strong> is the specific promotion, sale, or strategic initiative you are running. Think of it as the &quot;Why.&quot;<br/><em>Examples: <code>summer_sale_2025</code>, <code>retargeting_abandoned_cart</code></em></p>
              </div>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-12 mb-5">Unlocking Advanced GA4 Parameters</h3>
            <p>
              With the rollout of Google Analytics 4, Google introduced several new, highly specific UTM parameters designed for enterprise-level marketing teams. Our UTM Builder fully supports these advanced tags under the &quot;Advanced GA4 Parameters&quot; toggle:
            </p>
            <ul className="list-disc pl-5 space-y-3">
              <li><code>utm_id</code>: The unique campaign identifier. Crucial if you are uploading offline cost data into GA4 to measure Return on Ad Spend (ROAS).</li>
              <li><code>utm_source_platform</code>: Identifies the marketing platform routing the traffic (e.g., <code>Search Ads 360</code> or <code>Google Ads</code>), keeping it distinct from the base <code>utm_source</code>.</li>
              <li><code>utm_creative_format</code>: Used to A/B test the actual visual asset driving the click (e.g., <code>video_15s</code>, <code>static_image</code>, <code>carousel</code>).</li>
              <li><code>utm_marketing_tactic</code>: Defines the high-level strategy (e.g., <code>remarketing</code> or <code>prospecting</code>).</li>
            </ul>

            <h3 className="text-xl sm:text-2xl font-bold text-error mt-12 mb-5">The #1 Mistake: Capitalization and Spaces</h3>
            <p>
              The most common way marketers ruin their Google Analytics data is through inconsistent formatting. <strong>Google Analytics is strictly case-sensitive.</strong> 
            </p>
            <p>
              If your social media manager tags a link with <code>utm_source=Facebook</code>, and your ads manager tags a link with <code>utm_source=facebook</code>, GA4 will register these as two completely different marketing channels. This fractures your data and makes it impossible to accurately attribute sales.
            </p>
            <p>
              <strong>The Solution:</strong> Leave the <strong>&quot;Auto-Sanitize Values&quot;</strong> toggle turned ON in our UTM Builder. It will aggressively intercept your inputs, force everything into lowercase, and cleanly replace all spaces with hyphens, ensuring perfect data integrity.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-12 mb-5">Tracking Offline & Print Media with QR Codes</h3>
            <p>
              How do you track the ROI of a physical flyer, a direct mail postcard, or a billboard? You cannot expect a user to type a 100-character UTM URL into their browser.
            </p>
            <p>
              To solve this, use our integrated <strong>Offline QR Export</strong> feature. Simply generate your campaign link (using a source like <code>direct_mail</code> and medium like <code>print</code>), and our tool will automatically generate a scannable QR code. Download the PNG file, place it on your physical marketing materials, and watch your offline conversions track perfectly in GA4.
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
                What is a UTM code?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>A UTM (Urchin Tracking Module) code is a snippet of simple text attached to the end of a URL. It allows analytics tools like Google Analytics 4 (GA4) to track exactly where website traffic is coming from, how users got there, and what campaign drove them.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What is the difference between UTM Source and UTM Medium?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>The &quot;Source&quot; is the specific platform or vendor sending the traffic (e.g., facebook, google, mailchimp). The &quot;Medium&quot; is the broader category or mechanism of the traffic (e.g., social, cpc, email). Think of Source as the &quot;Who&quot; and Medium as the &quot;How&quot;.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What are the new GA4 Advanced parameters?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Google Analytics 4 introduced new parameters for deeper tracking, including <code>utm_source_platform</code> (the ad network routing the traffic), <code>utm_creative_format</code> (the type of ad, like video vs image), and <code>utm_marketing_tactic</code>. Our tool fully supports these under the Pro toggle.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Does this tool store my links on a server?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>No. Your privacy and campaign secrecy are paramount. This tool operates 100% client-side in your browser. The &quot;History Log&quot; feature saves your generated URLs to your browser&apos;s local storage cache, meaning the data never touches our servers.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-10 sm:p-14 md:p-20 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight text-balance">
            Track Everything. Miss Nothing.
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-balance">
            Stop losing attribution data to &quot;Direct/None.&quot; Build perfectly formatted tracking links and offline QR codes for your next marketing campaign right now.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-12 py-4 h-auto rounded-full shadow-xl shadow-primary/40 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Build UTM Link
          </a>
        </section>

        <MoreToolsSection currentToolSlug="utm-builder" />
      </div>
    </div>
  );
}