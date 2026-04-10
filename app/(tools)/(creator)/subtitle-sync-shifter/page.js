// app/subtitle-sync-shifter/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const metadata = {
  title: "Subtitle Sync Shifter - Delay SRT & VTT Files (Hrs/Mins/Secs)",
  description:
    "Fix out-of-sync subtitles instantly. Shift, delay, or hasten SRT and VTT files by hours, minutes, or milliseconds. Features synced scrolling and 100% local privacy.",
  keywords:
    "subtitle sync shifter, fix out of sync subtitles, delay srt file, shift vtt file online, shift subtitles by minutes, subtitle resync tool, subtitle offset calculator, free subtitle editor, sync subtitles side by side",
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/subtitle-sync-shifter",
  },
  openGraph: {
    title: "Secure Subtitle Sync Shifter Pro",
    description:
      "Easily fix audio sync issues by shifting subtitle timestamps forward or backward. Supports SRT and VTT formats with synced scrolling and zero server uploads.",
    url: "https://www.freetoolshop.com/subtitle-sync-shifter",
    images: [
      {
        url: "https://www.freetoolshop.com/images/subtitle-shifter-preview.png",
        width: 1200,
        height: 630,
        alt: "Subtitle Sync Shifter Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Subtitle Resync Tool",
    description:
      "Fix subtitle delays instantly in your browser. 100% private, features dual-pane synced scrolling, and handles massive movie files effortlessly.",
    images: ["https://www.freetoolshop.com/images/subtitle-shifter-preview.png"],
  },
};

export default function SubtitleShifterPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="subtitle-shifter-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Subtitle Sync Shifter Pro",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "UtilitiesApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Shift SRT and VTT subtitle files forward (delay) or backward (hasten)",
              "Full time-scale precision: Adjust by Hours, Minutes, Seconds, and Milliseconds",
              "Synced Dual-Pane Scrolling: Left and right text areas scroll in perfect unison",
              "Drag and drop file upload support for massive text files",
              "100% Client-side processing ensures complete file privacy",
              "Smart flooring prevents negative timestamp corruption",
            ],
            url: "https://www.freetoolshop.com/subtitle-sync-shifter",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "5812",
            },
          }),
        }}
      />

      <Script
        id="subtitle-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Can I shift subtitles by several minutes or hours?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Unlike basic tools that only allow millisecond adjustments, our Pro Shifter includes dedicated inputs for Hours, Minutes, Seconds, and Milliseconds. This is perfect for syncing Director's Cut or Extended Edition subtitle files.",
                },
              },
              {
                "@type": "Question",
                name: "How do I fix subtitles that appear before the audio?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "If the text appears before the characters speak, you need to delay the subtitles. Use the 'Delay (+)' button in our tool, enter the time offset, and download the fixed file to push the text later into the video.",
                },
              },
              {
                "@type": "Question",
                name: "Are my subtitle files uploaded to your server?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Our Subtitle Sync Shifter is built entirely with client-side JavaScript. When you upload an SRT or VTT file, it is parsed locally within your browser's memory. No network requests are made, guaranteeing absolute privacy.",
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
          <div className="inline-block badge badge-primary badge-outline mb-4 px-4  py-3 font-semibold shadow-sm tracking-wide pb-8">
            🎬 Video Utility Tool
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent mb-6 leading-tight tracking-tight">
            Subtitle Sync Shifter
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed px-2">
            Fix out-of-sync audio and text instantly. Shift, delay, or hasten your SRT and VTT files by <strong>hours, minutes, or milliseconds</strong> directly in your browser with zero server uploads.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16 sm:mb-24">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-28">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-14 text-foreground tracking-tight">
            Pro Features Built for Editors
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">⏱️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Full Time-Scale Precision</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Most tools only allow second adjustments. We support Hours, Minutes, Seconds, and Milliseconds for massive Director&apos;s Cut syncing.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-lg hover:border-secondary/30 hover:-translate-y-1 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🖱️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Synced Dual-Scrolling</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Scroll through your 5,000-line original text file on the left, and watch the shifted output on the right scroll in perfect unison to compare lines easily.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-lg hover:border-accent/30 hover:-translate-y-1 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🔒</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">100% Local Privacy</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">We use the browser&apos;s native FileReader API. Your subtitle files are processed in your local RAM and never uploaded to an external server.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-28 max-w-4xl mx-auto bg-base-200/30 p-6 sm:p-10 md:p-12 rounded-[2.5rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight">The Ultimate Guide to Fixing Out-of-Sync Subtitles</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              Nothing ruins a movie night faster than subtitles that appear three seconds before the character actually speaks. Audio desynchronization is incredibly common when downloading subtitle files from the internet, as different video releases have different framerates or introductory studio logos that offset the timing.
            </p>
            <p>
              Instead of manually editing thousands of lines in Notepad, you can use our Subtitle Sync Shifter to mathematically offset every timestamp in the file instantly.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-10 mb-4">Delay vs. Hasten: How to Offset Subtitle Timings</h3>
            <p>
              Figuring out which direction to shift your file is the hardest part. Here is a simple cheat sheet:
            </p>
            <div className="grid sm:grid-cols-2 gap-6 my-6">
              <div className="bg-base-100 p-5 rounded-xl border border-base-300 shadow-inner">
                <strong className="text-primary block mb-2 text-lg">Use Delay (+)</strong>
                <p className="text-sm m-0">If the subtitle text appears on screen <strong>before</strong> you hear the character speak, you need to delay the text. Adding time pushes the subtitles later into the video.</p>
              </div>
              <div className="bg-base-100 p-5 rounded-xl border border-base-300 shadow-inner">
                <strong className="text-secondary block mb-2 text-lg">Use Hasten (-)</strong>
                <p className="text-sm m-0">If you hear the character speak, but the text appears a few seconds <strong>after</strong>, you need to hasten the text. Subtracting time pulls the subtitles earlier into the video.</p>
              </div>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-10 mb-4">Shifting by Minutes and Hours (For Director&apos;s Cuts)</h3>
            <p>
              Many basic online tools only allow you to shift subtitles by a few seconds or milliseconds. But what if you download a subtitle file intended for the standard theatrical release of a movie, and you are watching the Extended Director&apos;s Cut? 
            </p>
            <p>
              Often, new scenes are inserted in the middle of the movie, causing everything after that point to be delayed by several minutes. Our tool features dedicated inputs for <strong>Hours and Minutes</strong>, allowing you to select the specific block of text that is out of sync and push it forward by exactly <code>15 minutes</code> and <code>30 seconds</code> in a single click.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-10 mb-4">SRT vs. VTT Formats Explained</h3>
            <p>
              Our Regular Expression (Regex) engine seamlessly handles the two most dominant subtitle formats on the web, automatically detecting their strict punctuation rules:
            </p>
            <ul className="list-disc pl-5 space-y-4 mb-8">
              <li>
                <strong>SRT (SubRip Subtitle):</strong> The oldest and most widely supported format for desktop video players like VLC. It uses a comma to separate milliseconds (e.g., <code>00:01:20,500</code>).
              </li>
              <li>
                <strong>VTT (Web Video Text Tracks):</strong> The modern standard for HTML5 video players on websites. It requires the header &quot;WEBVTT&quot; at the top of the file and uses a period to separate milliseconds (e.g., <code>00:01:20.500</code>).
              </li>
            </ul>
            <p>
              Our engine ensures that when you download your shifted file, the original comma or period formatting is perfectly preserved, preventing video player crash errors.
            </p>
          </div>
        </article>

        {/* Interactive FAQ Section */}
        <section className="mb-20 sm:mb-28 max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-foreground mb-10 sm:mb-14 tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3 sm:space-y-4">
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl">
              <input type="radio" name="faq-accordion" defaultChecked />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Are my subtitle files safe and private?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Absolutely. This tool operates entirely within your web browser using client-side JavaScript. Whether you paste text or upload a file, the data never leaves your computer&apos;s RAM. We do not have servers processing your files, ensuring 100% privacy.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What happens if I subtract too much time?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>If you use the Hasten (-) feature and accidentally pull a timestamp into negative numbers (e.g., trying to subtract 10 seconds from a subtitle that appears at the 5-second mark), our engine automatically floors the timestamp to <code>00:00:00,000</code>. This prevents the file from generating negative values and crashing your video player.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Can I use this tool on my mobile phone?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes. The interface is fully responsive. While it is easier to manage raw subtitle text on a desktop computer with a mouse, you can easily copy and paste SRT data from your phone&apos;s clipboard into the input box to shift the timing on the go.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-8 sm:p-12 md:p-16 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-sm">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mb-4 tracking-tight">
            Fix Your Movie Night Instantly
          </h2>
          <p className="text-base sm:text-lg text-foreground/80 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
            Stop dealing with frustrating audio delays. Drag your subtitle file into the engine above and perfectly sync the dialogue in seconds.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-10 rounded-full shadow-xl shadow-primary/30 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Sync Subtitles Now
          </a>
        </section>

        <MoreToolsSection currentToolSlug="subtitle-sync-shifter" />
      </div>
    </div>
  );
}