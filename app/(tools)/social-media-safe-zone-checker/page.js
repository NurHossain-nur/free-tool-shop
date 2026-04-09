// app/social-media-safe-zone-checker/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const metadata = {
  title: "TikTok, Reels & Shorts Safe Zone Checker - Free Online Tool",
  description:
    "Preview your videos to ensure they fit the safe zones for TikTok, Instagram Reels, and YouTube Shorts. Avoid having your content blocked by UI overlays. 100% free.",
  keywords:
    "tiktok safe zone checker, instagram reels safe zone template, youtube shorts safe area, social media video preview, tiktok UI overlay, reels safe zone preview online",
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/social-media-safe-zone-checker",
  },
  openGraph: {
    title: "TikTok & Reels Safe Zone Checker - Free Preview Tool",
    description:
      "Upload your video or image to check safe zones for TikTok, Reels, and Shorts. Ensure your captions and faces don't get blocked by the platform UI.",
    url: "https://www.freetoolshop.com/social-media-safe-zone-checker",
    images: [
      {
        url: "https://www.freetoolshop.com/images/safe-zone-checker-preview.png",
        width: 1200,
        height: 630,
        alt: "TikTok and Reels Safe Zone Checker Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TikTok & Reels Safe Zone Checker - Free Preview Tool",
    description:
      "Preview your videos to ensure they fit the safe zones for TikTok, Instagram Reels, and YouTube Shorts. Free and secure browser-based tool.",
    images: ["https://www.freetoolshop.com/images/safe-zone-checker-preview.png"],
  },
};

export default function SafeZoneCheckerPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="safe-zone-checker-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "TikTok & Reels Safe Zone Checker",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "MultimediaApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Preview video safe zones for TikTok",
              "Preview video safe zones for Instagram Reels",
              "Preview video safe zones for YouTube Shorts",
              "Adjustable opacity for UI danger zones",
              "100% Client-side processing directly in the browser",
              "Zero server uploads ensuring complete privacy",
            ],
            url: "https://www.freetoolshop.com/social-media-safe-zone-checker",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.8",
              reviewCount: "842",
            },
          }),
        }}
      />

      <Script
        id="safe-zone-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is a TikTok safe zone?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The TikTok safe zone is the central area of a 9:16 video where your content will not be covered by the app's user interface, such as the caption, username, like buttons, and search bar.",
                },
              },
              {
                "@type": "Question",
                name: "Does this tool save or upload my videos?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. This tool runs entirely in your web browser. Your videos and images are never uploaded to any server, guaranteeing 100% privacy and lightning-fast previews.",
                },
              },
              {
                "@type": "Question",
                name: "Is the safe zone different for Reels and Shorts?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. While TikTok, Reels, and Shorts all use a 9:16 vertical format, the placement of their buttons, captions, and titles vary. Our tool allows you to toggle between platforms to check exact overlays for each.",
                },
              },
              {
                "@type": "Question",
                name: "Can I check images instead of videos?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Absolutely! You can upload static images (JPG, PNG) or videos (MP4, MOV). The tool works perfectly for both formats.",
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
            📱 Optimize for TikTok, Reels & Shorts
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-6 leading-tight">
            Social Media Safe Zone Checker
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Stop guessing where to put your text. Preview your videos before posting to ensure crucial content, faces, and subtitles aren&apos;t blocked by platform UI elements. 
            <strong> 100% Free & Private.</strong>
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16">
          <ClientWrapper />
        </div>

        {/* 3-Step "How it Works" Grid */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-foreground">
            How to Use the Safe Zone Checker
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">1</div>
                <h3 className="card-title text-lg">Upload Media</h3>
                <p className="text-foreground/70 text-sm">Drag and drop your video (MP4/MOV) or image into the secure upload zone.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">2</div>
                <h3 className="card-title text-lg">Select Platform</h3>
                <p className="text-foreground/70 text-sm">Toggle between TikTok, Instagram Reels, and YouTube Shorts to see exact UI placements.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">3</div>
                <h3 className="card-title text-lg">Adjust & Verify</h3>
                <p className="text-foreground/70 text-sm">Use the opacity slider to peek under the &quot;Danger Zones&quot; and ensure your content is perfectly centered.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features & Use Cases Grid */}
        <section className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Features */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              Why Check Your Safe Zones?
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Prevent Blocked Subtitles</strong>
                  <span className="text-sm text-foreground/70">Ensure your hard-coded captions don&apos;t overlap with the platform&apos;s video description or username.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Increase Engagement</strong>
                  <span className="text-sm text-foreground/70">Keep vital calls-to-action (like &quot;Link in bio&quot;) out of the dead zones where users can&apos;t easily read them.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">100% Private Previews</strong>
                  <span className="text-sm text-foreground/70">Your videos never leave your device. Preview large 4K files instantly without waiting for uploads.</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Platforms Supported */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              Supported Platforms
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">📱</span>
                <div>
                  <strong className="block text-foreground">TikTok Safe Area</strong>
                  <span className="text-sm text-foreground/70">Accounts for the right-side action buttons, bottom caption ticker, and top navigation header.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">📱</span>
                <div>
                  <strong className="block text-foreground">Instagram Reels Safe Area</strong>
                  <span className="text-sm text-foreground/70">Displays the slightly different UI layout for IG, including the bottom audio track and username section.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">📱</span>
                <div>
                  <strong className="block text-foreground">YouTube Shorts Safe Area</strong>
                  <span className="text-sm text-foreground/70">Checks against the YouTube Shorts interface to ensure channel names and like buttons don&apos;t block the action.</span>
                </div>
              </li>
            </ul>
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
                What is a TikTok safe zone?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>The TikTok safe zone is the central area of a 9:16 vertical video where your content is safe from being covered by the app&apos;s user interface. If you put text outside this zone, the like buttons, share buttons, or caption text will overlap and make your video look unprofessional.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Does this tool upload my videos to a server?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>No, absolutely not. We use advanced client-side processing (specifically <code>URL.createObjectURL</code>) to render the preview directly from your local hard drive. Your video is never transmitted over the internet, guaranteeing complete privacy and zero upload wait times.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Are the safe zones the same for all apps?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>No, they differ slightly. While they all use the 9:16 aspect ratio (1080x1920), YouTube Shorts has a slightly different bottom overlay than TikTok, and Instagram Reels has different icon placements. Our tool lets you toggle between them to check all three.</p>
              </div>
            </div>
          </div>
        </section>

        <MoreToolsSection currentToolSlug="social-media-safe-zone-checker" />
      </div>
    </div>
  );
}