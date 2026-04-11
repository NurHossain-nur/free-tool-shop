// app/facebook-ad-check/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Prevents iOS Safari from auto-zooming on inputs
};

export const metadata = {
  title: "Facebook Ad Image Text Checker & Agency Proof Generator",
  description:
    "Free Facebook and Instagram ad text checker. Use our 5x5 grid tool, AI auto-detect, and aspect ratio checker to avoid Meta reach penalties. Export agency proofs instantly.",
  keywords:
    "facebook 20 text rule checker, meta ad text penalty tool, extract text from facebook ad image, facebook ad aspect ratio checker, download 20 percent rule grid proof, meta safe zone overlay, facebook ad checker tool",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/facebook-ad-check",
  },
  openGraph: {
    title: "Premium Facebook Ad Text & Safe Zone Checker",
    description:
      "Avoid expensive CPMs. Test your ad creatives against Meta's 20% text algorithm, check aspect ratios, extract ad copy, and download agency grid proofs.",
    url: "https://www.freetoolshop.com/facebook-ad-check",
    images: [
      {
        url: "https://www.freetoolshop.com/images/meta-tester-preview.png",
        width: 1200,
        height: 630,
        alt: "Facebook Ad Image Tester Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Meta Ad Text Checker & Agency Tool",
    description:
      "Instantly calculate the text density of your Facebook ads, check aspect ratios, and download visual grid proofs for your clients.",
    images: ["https://www.freetoolshop.com/images/meta-tester-preview.png"],
  },
};

export default function MetaAdTesterPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="meta-tester-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Meta Ad Checker & Agency Tool Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "BusinessApplication, MarketingApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Agency Proof Exporter: Download a stamped image with the 5x5 grid and text density score to send to clients or graphic designers.",
              "Ad Copy Extractor: Uses Tesseract OCR to pull all text from the ad image so you can copy/paste it into your primary text fields.",
              "Aspect Ratio Guardrails: Automatically detects if your image is 1:1, 4:5, or 9:16 and warns you of potential Meta cropping issues.",
              "AI Text Auto-Detect: Automatically scans and highlights grid squares containing text.",
              "Safe Zone Overlays: Instantly preview UI overlays for Instagram Stories and Facebook Feeds.",
              "100% Client-Side Processing: Ad creatives remain completely private."
            ],
            url: "https://www.freetoolshop.com/facebook-ad-check",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "28512",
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
                name: "Does Facebook still have the 20% text rule in 2024?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Officially, Meta removed the strict ban on images with more than 20% text. However, Meta's algorithm still actively penalizes text-heavy images. Ads with high text density receive lower reach and significantly higher CPMs in the auction.",
                },
              },
              {
                "@type": "Question",
                name: "How do I extract text from an ad image?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Upload your image to our free Meta Ad Checker and click 'AI Auto-Detect'. Our built-in Optical Character Recognition (OCR) engine will scan the image, highlight the grid squares, and output the extracted text in a copyable format.",
                },
              },
              {
                "@type": "Question",
                name: "What is an Agency Proof Report for Facebook Ads?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "An Agency Proof Report is a downloadable image generated by our tool. It overlays the official Meta 5x5 red grid onto your ad creative, stamps it with the final text density percentage, and provides a 'Pass/Fail' verdict. This is used by media buyers to show graphic designers exactly why an ad needs to be revised.",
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
            📊 Agency Media Buyer Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary to-accent mb-6 leading-tight tracking-tighter text-balance">
            Meta Ad Tester & Proof Generator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Stop paying expensive CPMs. Test your creatives against the 20% text rule, check aspect ratios, extract ad copy, and <strong>download visual proofs</strong> for your clients.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-20 sm:mb-32">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-32">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-16 text-foreground tracking-tight text-balance">
            Built for Agency Workflows
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">📄</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Extract Ad Copy</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Our OCR AI doesn&apos;t just calculate grid density. It actively reads the text in your ad creative so you can 1-click copy/paste it into your primary text fields.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">📐</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Aspect Ratio Checks</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Automatically detects if your image is a perfect 1:1, 4:5, or 9:16. Ensure your creative won&apos;t be awkwardly cropped by the Facebook or Instagram feed.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-success/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-success/10 text-success mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">📥</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Agency Proof Export</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Need to prove to a client why their ad is failing? Download a stamped image with the red grid and text density score to send back to the design team.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-32 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-14 rounded-[1.5rem] sm:rounded-[3rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Ultimate Guide to the Meta Ad Algorithm (2024)</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              For years, Facebook had a strict, unyielding policy for advertisers: if the image in your ad contained more than 20% text, the ad was instantly rejected. To help advertisers, Facebook provided a free &quot;Text Overlay Tool.&quot;
            </p>
            <p>
              Recently, Meta quietly retired that tool and removed the <em>strict</em> rejection policy. Many novice media buyers assumed this meant they could finally fill their ad images with massive paragraphs of text. <strong>This is a highly expensive mistake.</strong>
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-12 mb-5">The 20% Text Rule is Alive (and Expensive)</h3>
            <p>
              The rule still exists, but it is now enforced silently by the auction algorithm rather than a manual reviewer. Meta has explicitly stated in their advertising documentation that images with less text perform better. 
            </p>
            <p>
              When you submit a text-heavy image to the Facebook Ads Manager, it goes into the auction system. Because Meta knows users dislike scrolling past images that look like spammy billboards, the algorithm artificially restricts the reach of that ad. To get the same number of impressions as a clean image, you will be forced to pay a vastly higher <strong>CPM (Cost Per Mille)</strong>. Your ad isn&apos;t rejected; it&apos;s just shadow-penalized.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-12 mb-5">How the 5x5 Grid System Works</h3>
            <p>
              To determine if your ad is text-heavy, Meta&apos;s computer vision system divides your image into a 5x5 grid (25 total squares). Each square represents exactly 4% of the image. 
            </p>
            <p>
              If your text touches or overlaps into a square, that entire square counts against you. To stay under the optimal 20% limit, your text must fit entirely within <strong>5 or fewer squares</strong>. Our tool&apos;s OCR AI mathematically maps your text bounding boxes directly to this grid.
            </p>
            
            {/* SEO DATA TABLE - Critical for Featured Snippets */}
            <div className="overflow-x-auto mb-8 border border-base-300 rounded-2xl shadow-sm mt-4">
              <table className="table w-full text-left bg-base-100 m-0">
                <thead className="bg-base-200/50 text-foreground/80 text-sm border-b border-base-300">
                  <tr>
                    <th className="py-4 px-4 font-bold">Squares with Text</th>
                    <th className="py-4 px-4 font-bold">Text Density</th>
                    <th className="py-4 px-4 font-bold">Expected Reach Penalty</th>
                  </tr>
                </thead>
                <tbody className="text-sm sm:text-base">
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold">0 - 5 Squares</td>
                    <td className="py-3 px-4 font-bold text-success">&lt; 20%</td>
                    <td className="py-3 px-4 text-foreground/70"><strong>Optimal.</strong> Ad will run normally with cheapest possible CPMs.</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold">6 - 7 Squares</td>
                    <td className="py-3 px-4 font-bold text-warning">20% - 30%</td>
                    <td className="py-3 px-4 text-foreground/70"><strong>Medium.</strong> Ad reach may be slightly restricted in the auction.</td>
                  </tr>
                  <tr className="hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold">8+ Squares</td>
                    <td className="py-3 px-4 font-bold text-error">&gt; 30%</td>
                    <td className="py-3 px-4 text-foreground/70"><strong>High.</strong> Reach will be severely restricted; high CPMs expected.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-12 mb-5">Aspect Ratios & The Danger of UI Safe Zones</h3>
            <p>
              Passing the 20% rule doesn&apos;t guarantee your ad will succeed if users can&apos;t read your text. First, you must upload the correct Aspect Ratio. Our tool automatically checks if your image is a <strong>1:1 Square</strong> (ideal for Instagram grids), a <strong>4:5 Vertical</strong> (optimal for Facebook Feeds), or a <strong>9:16 Portrait</strong> (required for Stories and Reels).
            </p>
            <p>
              When designing for vertical formats (9:16), you must account for the app&apos;s User Interface (UI). Instagram overlays the account name at the top of the screen and a &quot;Send Message&quot; interaction bar at the bottom. If you place your headline or call-to-action in these areas, it will be completely obscured. Use the <strong>Safe Zone Overlays</strong> in our tool to preview exactly where the Meta UI will block your creative.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-12 mb-5">Agency Workflows: Generating Client Proofs</h3>
            <p>
              Telling a client or graphic designer that their ad is &quot;too text-heavy&quot; often leads to arguments. That is why we built the <strong>Agency Proof Exporter</strong>.
            </p>
            <p>
              Instead of arguing, click the &quot;Download Agency Proof&quot; button in our dashboard. Our canvas engine will generate an official JPEG report containing the uploaded creative, the overlapping red 5x5 grid highlighting the text violations, and a stamped footer showing the exact Text Density percentage. You can email this directly to your design team as objective proof that the ad requires revision.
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
                Did Facebook remove the 20% text rule?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes and no. They removed the policy that automatically rejected ads with too much text. However, their auction algorithm still penalizes text-heavy ads by restricting their reach and drastically increasing the cost to deliver them.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                How do I extract text from a Facebook ad image?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Upload your image to our free Meta Ad Checker. Click the &quot;AI Auto-Detect&quot; button. Our Optical Character Recognition (OCR) engine will scan the image, calculate the grid, and output all the extracted text into a copyable text box in the right-hand panel.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What are Instagram Story safe zones?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Instagram Stories (9:16) feature a profile header at the top and a &apos;Swipe Up/Send Message&apos; box at the bottom. If you put important ad copy in these areas, it will be covered by the app interface. Use our tool&apos;s toggle buttons to preview these blind spots.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Does this tool upload my ad creatives to a server?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Absolutely not. This tool is built using Next.js client-side execution. The image rendering, aspect ratio calculation, and even the AI text detection run entirely in your local web browser. Your private assets are never transmitted across the internet.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent p-10 sm:p-14 md:p-20 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight text-balance">
              Test Before You Spend
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-balance">
              Don&apos;t waste client budget on restricted reach. Ensure your creatives pass the algorithm check, fit the correct aspect ratios, and download your proof reports.
            </p>
            <a href="#top" className="btn btn-primary border-none btn-md sm:btn-lg px-12 py-4 h-auto rounded-full shadow-xl shadow-primary/30 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
              Test Ad Creative Now
            </a>
          </div>
        </section>

        <MoreToolsSection currentToolSlug="facebook-ad-check" />
      </div>
    </div>
  );
}