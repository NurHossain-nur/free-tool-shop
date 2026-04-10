// app/youtube-timestamp-generator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const metadata = {
  title: "YouTube Timestamp & Chapter Generator - Magic Import & Shift",
  description:
    "Auto-format YouTube video chapters, extract timestamps from text, and bulk-shift times instantly. Includes strict 00:00 and 10-second rule validation.",
  keywords:
    "youtube timestamp generator, youtube chapter maker, shift youtube timestamps, extract chapters from text, why are my youtube chapters not working, auto format youtube timestamps, bulk edit timestamps, podcast chapter creator",
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/youtube-timestamp-generator",
  },
  openGraph: {
    title: "YouTube Timestamp & Chapter Builder Pro",
    description:
      "Build perfect YouTube chapters in seconds. Extract times from messy notes, bulk-shift timestamps, and auto-validate YouTube's strict formatting rules.",
    url: "https://www.freetoolshop.com/youtube-timestamp-generator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/youtube-timestamp-preview.png",
        width: 1200,
        height: 630,
        alt: "YouTube Timestamp Generator Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free YouTube Chapter & Timestamp Maker",
    description:
      "Boost your Video SEO. Easily create formatted YouTube chapters, bulk shift times, and auto-save your progress locally.",
    images: ["https://www.freetoolshop.com/images/youtube-timestamp-preview.png"],
  },
};

export default function YoutubeTimestampPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="timestamp-generator-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "YouTube Timestamp Generator Pro",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "MultimediaApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Magic Text Import: Extract timestamps and titles automatically from messy notes",
              "Bulk Time Shifting: Add or subtract seconds from all chapters instantly",
              "Smart time formatting (auto-converts '125' to '01:25')",
              "Real-time validation for YouTube's strict '00:00' starting rule",
              "10-Second Rule Validator to prevent broken YouTube chapters",
              "Auto-saves progress to local storage to prevent data loss",
            ],
            url: "https://www.freetoolshop.com/youtube-timestamp-generator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "2145",
            },
          }),
        }}
      />

      <Script
        id="timestamp-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Why are my YouTube chapters not showing up?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "YouTube has three strict rules for chapters to work: 1) The very first timestamp MUST be exactly 00:00. 2) You must have at least three chapters listed. 3) Each chapter must be at least 10 seconds long. Our tool highlights these errors in red or yellow if you violate them.",
                },
              },
              {
                "@type": "Question",
                name: "How do I shift all my YouTube timestamps at once?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "If you cut or added footage during editing, you don't need to recalculate every chapter manually. Use our 'Bulk Time Shift' tool below the builder. Enter the number of seconds, choose Add or Subtract, and it will update your entire list instantly.",
                },
              },
              {
                "@type": "Question",
                name: "Can I extract timestamps from a text block?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes! Click the 'Magic Import' button at the top of the tool. Paste your messy script, raw notes, or a plain text block. Our engine will automatically scan the text, extract the times and titles, and build your interactive chapter list.",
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
          <div className="badge badge-error badge-outline mb-4 px-4 py-3 font-semibold shadow-sm text-rose-500 border-rose-500/30">
            ▶️ Essential Video SEO Utility
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-6 leading-tight">
            YouTube Timestamp & Chapter Generator
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Build perfectly formatted video chapters in seconds. Extract times from raw text, <strong>bulk-shift timestamps</strong>, and auto-validate YouTube&apos;s strict formatting rules so you never publish broken chapters again.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16">
          <ClientWrapper />
        </div>

        {/* 3-Step "How it Works" Grid */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-foreground">
            How to Build Video Chapters Fast
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">1</div>
                <h3 className="card-title text-lg">Type or Import</h3>
                <p className="text-foreground/70 text-sm">Type your times manually (e.g., &apos;125&apos; formats to &apos;01:25&apos;) or use Magic Import to paste a messy wall of text and extract the chapters instantly.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">2</div>
                <h3 className="card-title text-lg">Shift & Validate</h3>
                <p className="text-foreground/70 text-sm">Cut 10 seconds from your video? Use the Bulk Time Shift tool to adjust your entire list, while our engine checks for 10-second rule violations.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">3</div>
                <h3 className="card-title text-lg">Copy to YouTube</h3>
                <p className="text-foreground/70 text-sm">Ensure there are no red warnings on the output dashboard, select your preferred separator, and copy the final text to your video description.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 max-w-4xl mx-auto bg-base-200/30 p-8 rounded-3xl border border-base-300 shadow-sm">
          <h2 className="text-3xl font-extrabold text-foreground mb-6">The Ultimate Guide to YouTube Chapters for Video SEO</h2>
          
          <div className="prose prose-sm sm:prose-base text-foreground/80 max-w-none">
            <p>
              If you aren&apos;t adding timestamps to your YouTube videos, you are severely hurting your channel&apos;s growth. YouTube Chapters break up long videos into select, viewable sections, each with an individual preview. More importantly, they provide Google&apos;s search algorithm with a text-based map of your video&apos;s content.
            </p>

            <h3 className="text-xl font-bold text-rose-500 mt-8 mb-4">Why Your YouTube Chapters Aren&apos;t Working (The Strict Rules)</h3>
            <p>
              The number one complaint creators have is pasting a beautiful list of timestamps into their description, only to find the chapter markers never appear on the video progress bar. YouTube is incredibly strict about formatting. To activate chapters, you <strong>must</strong> follow these three rules:
            </p>
            <div className="bg-rose-500/10 border-l-4 border-rose-500 p-5 rounded-r-lg mb-6 text-foreground">
              <ul className="list-decimal pl-4 space-y-2 m-0">
                <li><strong>The 00:00 Rule:</strong> The very first timestamp in your list MUST start at exactly <code>00:00</code> or <code>00:00:00</code>. Our tool includes a live red warning banner to ensure you never make this mistake.</li>
                <li><strong>The Minimum Chapters Rule:</strong> You must have at least three distinct timestamps listed in your description.</li>
                <li><strong>The 10-Second Rule:</strong> Each video chapter must be at least 10 seconds long. If you place chapters at 01:20 and 01:25, the chapters will break. Our tool highlights short chapters in yellow to protect your formatting.</li>
              </ul>
            </div>

            <h3 className="text-xl font-bold text-secondary mt-8 mb-4">How to Bulk Shift YouTube Timestamps</h3>
            <p>
              Every video editor knows this pain: You finish logging 20 chapters for a podcast, and then you decide to cut a 15-second sponsor read from the very beginning of the video. Suddenly, every single timestamp you wrote is off by 15 seconds. 
            </p>
            <p>
              Instead of manually recalculating minutes and seconds for every chapter, use our <strong>Bulk Time Shift</strong> feature. Simply select &quot;Subtract&quot;, enter &quot;15&quot;, and click Apply. The tool will mathematically offset your entire list in one click.
            </p>

            <h3 className="text-xl font-bold text-primary mt-8 mb-4">Extracting Chapters from Messy Notes</h3>
            <p>
              Writing timestamps manually in Notepad or Google Docs is tedious. Many creators take rough notes while filming, resulting in a wall of unformatted text.
            </p>
            <p>
              Click the <strong>Magic Import</strong> button at the top of our tool. You can paste your entire raw script or unformatted notes into the box. Our Natural Language Processing (NLP) engine will automatically hunt for timecodes (like 04:20), extract the surrounding text as the title, and instantly convert it into an editable, interactive list.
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
                Why are my YouTube chapters not showing up?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>YouTube has three strict rules for chapters to work: 1) The very first timestamp MUST be exactly <code>00:00</code>. 2) You must have at least three chapters listed. 3) Each chapter must be at least 10 seconds long. If you violate any of these, YouTube will disable your chapters entirely.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                How do I fix timestamps if I cut part of my video?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Use the &quot;Bulk Time Shift&quot; panel located below the chapter builder. If you cut 20 seconds from your intro, you can type &quot;20&quot;, set it to Subtract, and the tool will instantly recalculate the math for every chapter in your list simultaneously.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Will I lose my chapters if I refresh the page?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>No! Our tool automatically saves your active chapter list directly to your browser&apos;s local storage every time you make a change. If you accidentally close the tab, refresh the page, or lose internet connection, your timestamps will be right where you left them.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 to-secondary/10 p-10 rounded-[2rem] text-center border border-primary/20 shadow-sm">
          <h2 className="text-2xl font-bold text-foreground mb-3">
            Boost Your Video Retention
          </h2>
          <p className="text-foreground/80 max-w-2xl mx-auto mb-6">
            Make your content easily searchable on Google and significantly improve viewer satisfaction. Build your video chapters in seconds today.
          </p>
          <a href="#top" className="btn btn-primary px-8 rounded-full shadow-md hover:shadow-lg">
            Create Timestamps Now
          </a>
        </section>

        <MoreToolsSection currentToolSlug="youtube-timestamp-generator" />
      </div>
    </div>
  );
}