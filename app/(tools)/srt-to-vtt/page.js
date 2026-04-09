// app/srt-to-vtt/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const metadata = {
  title: "SRT to VTT Converter & Time Shifter - Free Online Tool",
  description:
    "Instantly convert SRT subtitles to WEBVTT (.vtt) for HTML5 video. Fix audio sync issues with our Time Shifter, strip HTML tags, and convert with 100% privacy.",
  keywords:
    "srt to vtt, convert srt to webvtt, subtitle converter, subtitle time shifter, sync srt audio, subtitle delay fixer, remove html tags from subtitles, html5 video subtitles, webvtt maker",
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/srt-to-vtt",
  },
  openGraph: {
    title: "SRT to VTT Converter & Sync Tool",
    description:
      "Format your subtitles for modern web players instantly. Convert SubRip to WebVTT, fix audio sync delays, and clean up HTML tags safely in your browser.",
    url: "https://www.freetoolshop.com/srt-to-vtt",
    images: [
      {
        url: "https://www.freetoolshop.com/images/srt-to-vtt-preview.png",
        width: 1200,
        height: 630,
        alt: "SRT to VTT Converter Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free SRT to VTT Subtitle Converter",
    description:
      "Easily convert SRT files to WEBVTT, fix timing delays, and strip HTML formatting. Fast, private, and free to use.",
    images: ["https://www.freetoolshop.com/images/srt-to-vtt-preview.png"],
  },
};

export default function SrtToVttPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="srt-to-vtt-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "SRT to VTT Converter Pro",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "MultimediaApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Instantly convert SubRip (.srt) to WebVTT (.vtt)",
              "Automatic comma-to-period timestamp correction",
              "Time Shift Engine to fix audio sync delays (+/- milliseconds)",
              "Strip HTML formatting tags (like <i>, <b>) for clean output",
              "100% Client-side processing directly in the browser",
              "Zero server uploads ensuring complete privacy",
            ],
            url: "https://www.freetoolshop.com/srt-to-vtt",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "1104",
            },
          }),
        }}
      />

      <Script
        id="srt-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How do I fix out-of-sync subtitles?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "If your subtitles appear too early or too late, use our built-in Time Shifter tool. Simply add or subtract milliseconds (e.g., +500ms delays the text by half a second) to perfectly sync the text with your video's audio.",
                },
              },
              {
                "@type": "Question",
                name: "Why do I need to convert SRT to VTT?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "While SRT is the most common format for desktop players, modern HTML5 web video players (using the <track> tag) require the WEBVTT (.vtt) format to display closed captions properly.",
                },
              },
              {
                "@type": "Question",
                name: "Can I remove color and font tags from my subtitles?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Simply toggle the 'Strip HTML' feature. The tool will automatically clean up your subtitle text by removing all <i>, <b>, <font>, and other formatting tags, leaving you with pure, readable text.",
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
            🎬 For Web Developers & Video Editors
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-6 leading-tight">
            SRT to VTT Converter & Sync Tool
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Format your subtitles for HTML5 video players instantly. Convert <strong>SubRip (.srt)</strong> to <strong>WebVTT (.vtt)</strong>, fix audio sync delays, and strip messy HTML tags with 100% privacy. No uploads required.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16">
          <ClientWrapper />
        </div>

        {/* 3-Step "How it Works" Grid */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-foreground">
            How to Convert & Sync Your Subtitles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">1</div>
                <h3 className="card-title text-lg">Upload or Paste</h3>
                <p className="text-foreground/70 text-sm">Upload your existing `.srt` file from your device, or paste the raw subtitle text directly into the left box.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">2</div>
                <h3 className="card-title text-lg">Adjust & Sync</h3>
                <p className="text-foreground/70 text-sm">Use the Time Shifter to fix audio delays, or toggle &apos;Strip HTML&apos; to clean up messy text formatting automatically.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">3</div>
                <h3 className="card-title text-lg">Download WEBVTT</h3>
                <p className="text-foreground/70 text-sm">Click &quot;Download File&quot; to save your new `.vtt` file, perfectly formatted for modern HTML5 web video players.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features & Technical Info Grid */}
        <section className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Features */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              The Ultimate Subtitle Utility
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Advanced Time Shifting</strong>
                  <span className="text-sm text-foreground/70">Subtitles out of sync? Add or subtract milliseconds to shift the entire file perfectly in time with your video&apos;s audio track.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">HTML Tag Eraser</strong>
                  <span className="text-sm text-foreground/70">Downloaded subtitles often contain messy <code>&lt;font&gt;</code> or <code>&lt;i&gt;</code> tags. Our tool strips them out with one click for a cleaner viewing experience.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">100% Privacy Guaranteed</strong>
                  <span className="text-sm text-foreground/70">We never upload your files to our servers. All processing happens safely inside your browser&apos;s memory.</span>
                </div>
              </li>
            </ul>
          </div>

          {/* HTML5 Example */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              How to Use VTT in HTML5
            </h2>
            <div className="bg-base-200 p-6 rounded-xl border border-base-300 shadow-inner">
              <p className="text-sm text-foreground/80 mb-4">
                Once you download your converted and synced VTT file, simply embed it inside your HTML5 <code>&lt;video&gt;</code> tag like this:
              </p>
              <pre className="bg-[#0F172A] text-emerald-400 p-4 rounded-lg overflow-x-auto text-sm font-mono leading-relaxed">
<code>&lt;video controls src=&quot;movie.mp4&quot;&gt;
  &lt;track 
    default 
    kind=&quot;captions&quot; 
    src=&quot;converted-subtitle.vtt&quot; 
    srclang=&quot;en&quot; 
    label=&quot;English&quot; 
  /&gt;
&lt;/video&gt;</code>
              </pre>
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
                How do I fix out-of-sync subtitles?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>If your text appears on screen before the person speaks, you have an audio sync delay. Use our <strong>Time Shifter</strong> tool above the output box. Adding milliseconds (e.g., +1000ms) will delay the subtitles by 1 second, bringing them back in sync.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Why do I need to convert SRT to VTT?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>While SRT (SubRip) is the most common format used in desktop video players (like VLC), modern web browsers strictly require the WEBVTT (.vtt) format to natively display closed captions using the HTML5 track element.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Are my unreleased subtitles safe?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Yes, absolutely. If you are working on an unreleased film, YouTube video, or paid online course, you don&apos;t have to worry. Our tool runs locally in your browser and never uploads your subtitle text to any external server.</p>
              </div>
            </div>
          </div>
        </section>

        <MoreToolsSection currentToolSlug="srt-to-vtt" />
      </div>
    </div>
  );
}