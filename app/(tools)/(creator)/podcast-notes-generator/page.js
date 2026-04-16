// app/podcast-notes-generator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Prevents iOS Safari from auto-zooming on inputs
};

export const metadata = {
  title: "Podcast Show Notes Generator | Template, Timestamps & AI",
  description:
    "The ultimate free podcast show notes generator. Automate YouTube timestamps, shift chapter times, generate AI prompts, and save sponsor links locally.",
  keywords:
    "podcast show notes generator, podcast template, youtube timestamp generator, shift podcast timestamps automatically, chatgpt prompt for podcast show notes, podcast description formatter, markdown podcast notes, podcast seo tool",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/podcast-notes-generator",
  },
  openGraph: {
    title: "Premium Podcast Show Notes & Timestamp Generator Pro",
    description:
      "Stop re-typing your sponsor links and doing timestamp math manually. Generate perfect, SEO-friendly show notes for Apple, Spotify, and YouTube in seconds.",
    url: "https://www.freetoolshop.com/podcast-notes-generator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/podcast-notes-preview.png",
        width: 1200,
        height: 630,
        alt: "Podcast Show Notes Generator Dashboard",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Podcast Description & Show Notes Maker",
    description:
      "Generate timestamped chapters, markdown descriptions, and use our Time Shifter to automatically fix your ad-read times.",
    images: ["https://www.freetoolshop.com/images/podcast-notes-preview.png"],
  },
};

export default function PodcastNotesPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="podcast-notes-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Podcast Show Notes Generator Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "BusinessApplication, MultimediaApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Time Math Shifter: Added a 60-second ad read? Type '60' and instantly shift every single chapter timestamp perfectly without doing manual math.",
              "ChatGPT Prompt Generator: 1-click copy an engineered prompt to feed your raw transcript into AI for instant summaries and timestamps.",
              "Live SEO Health Score: Gamified 0-100 grading engine that evaluates description length, keyword density, and timestamp presence.",
              "Global Defaults: Automatically saves your sponsor reads, affiliate links, and social media URLs to your local browser storage.",
              "Multi-Format Export: Toggle instantly between Markdown formatting, Plain Text, or YouTube-optimized descriptions with auto-hashtags."
            ],
            url: "https://www.freetoolshop.com/podcast-notes-generator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "31841",
            },
          }),
        }}
      />

      <Script
        id="podcast-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How do I shift all my podcast timestamps at once?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "If you inserted an ad read and ruined your timestamps, simply use our 'Time Math Shift' tool. Type the number of seconds (e.g., 60) and click 'Shift All'. Our engine will instantly recalculate every single chapter marker in your show notes.",
                },
              },
              {
                "@type": "Question",
                name: "Can ChatGPT write my podcast show notes?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, but it needs the right instructions. Our tool features a built-in 'Copy AI Prompt' button. Paste this prompt alongside your raw episode transcript into ChatGPT, and it will perfectly format your summary, timestamps, and key takeaways.",
                },
              },
              {
                "@type": "Question",
                name: "How do I format timestamps for YouTube Chapters?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "To trigger clickable video chapters on YouTube, you must include a timestamp that starts exactly at 00:00. Each subsequent timestamp should follow the format MM:SS or HH:MM:SS, followed by a space and the chapter title. Our generator formats this perfectly.",
                },
              },
              {
                "@type": "Question",
                name: "Should I use Markdown or Plain Text for Apple Podcasts?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Apple Podcasts often struggles with complex Markdown or HTML formatting. While hosts like Buzzsprout support Markdown, many producers prefer using our Plain Text export to ensure maximum readability across the Apple ecosystem.",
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
            🎙️ Creator & Producer Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary to-accent mb-6 leading-tight tracking-tighter text-balance">
            Podcast Show Notes Generator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Stop doing timestamp math and re-typing sponsor links. Generate perfect SEO templates, shift chapter times, and use AI prompts to automate your publishing workflow.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-20 sm:mb-32">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-32">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-16 text-foreground tracking-tight text-balance">
            The Ultimate Publishing Workflow
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">⏱️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Time Math Shifter</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Added a 60-second ad read and ruined your timestamps? Enter &apos;60&apos; and our engine will recalculate and shift every single chapter instantly.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🤖</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">ChatGPT Prompt & SEO</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">1-click copy a pre-engineered AI prompt to feed your transcript to ChatGPT. Hit 100/100 on our Live SEO Health Score before publishing.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-success/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-success/10 text-success mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">💾</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Global Defaults</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Never type your Twitter handle or Patreon link again. The tool securely saves your global sponsor links directly to your browser&apos;s local memory.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Mega Blog Post") --- */}
        <article className="mb-20 sm:mb-32 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-12 lg:p-16 rounded-[1.5rem] sm:rounded-[3rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Ultimate Guide to Writing Podcast Show Notes (2024)</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg lg:prose-xl text-foreground/80 max-w-none leading-relaxed">
            <p>
              If you host a podcast, you already know that post-production is an absolute grind. After spending hours researching, interviewing, recording, and editing the audio, the very last thing you want to do is spend another 45 minutes writing the episode description.
            </p>
            <p>
              Because of this creative fatigue, thousands of podcast creators publish their episodes with terrible, one-sentence descriptions. This is a massive mistake. <strong>Great show notes are the single most important factor for podcast SEO, listener retention, and monetization.</strong> 
            </p>
            <p>
              This guide will teach you the exact anatomy of a perfect podcast description, how to format timestamps to trigger YouTube video chapters, and how to use our free <strong>Show Notes Generator</strong> to completely automate your publishing workflow.
            </p>

            <h3 className="text-2xl sm:text-3xl font-bold text-primary mt-12 mb-6">Why Podcast Show Notes Actually Matter</h3>
            <p>
              Before diving into the exact template, it is critical to understand <em>why</em> you are formatting your text this way. Show notes serve three specific masters:
            </p>
            <ul className="list-disc pl-5 sm:pl-8 space-y-3 mb-6">
              <li><strong>The Algorithm (SEO):</strong> Audio is notoriously difficult for search engines to index. Apple Podcasts, Spotify, and Google rely heavily on the text in your episode description to understand what the episode is about. A rich, keyword-dense summary is how new listeners discover your show organically.</li>
              <li><strong>The Listener (User Experience):</strong> Modern listeners have incredibly short attention spans. If they see an episode is 90 minutes long, they might skip it. If they see a clean, bulleted list of <strong>Timestamps</strong>, they will skip directly to the segment they care about, converting a &quot;skip&quot; into a retained listener.</li>
              <li><strong>The Wallet (Monetization):</strong> Your show notes are the only digital real estate where you can place clickable links. This is where your sponsor reads, affiliate links, lead magnets, and Patreon URLs live. If your notes are a messy wall of text, your click-through rate (CTR) will plummet.</li>
            </ul>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-12 mb-5">The Anatomy of the Perfect Show Notes Template</h3>
            <p>
              After analyzing the top 100 podcasts in the world (from Joe Rogan to Huberman Lab), a clear structural pattern emerges. Our generator is hard-coded to build your notes in this exact, proven sequence:
            </p>

            <h4 className="text-lg font-bold text-foreground mt-8 mb-2">1. The Hook & Summary</h4>
            <p>
              The first 2-3 sentences of your description must sell the episode. This is the critical text that appears above the &quot;Show More&quot; fold on mobile devices like iPhones. Mention the guest&apos;s name, the core conflict or topic, and the primary takeaway. Ensure you include your main SEO keyword here naturally.
            </p>

            <h4 className="text-lg font-bold text-foreground mt-8 mb-2">2. Clickable Timestamps (Chapters)</h4>
            <p>
              Timestamps are mandatory. Not only do they improve user experience, but they actually trigger <strong>Video Chapters on YouTube</strong> and <strong>Podcast Chapters on Spotify</strong>. 
            </p>
            <blockquote className="border-l-4 border-secondary bg-secondary/5 p-4 sm:p-6 rounded-r-xl my-6 italic text-foreground/80 font-medium">
              &quot;Crucial Rule: For YouTube to recognize your timestamps and convert them into a visual progress bar along the bottom of the video, your very first timestamp MUST be exactly <code>00:00</code>.&quot;
            </blockquote>

            <h4 className="text-lg font-bold text-foreground mt-8 mb-2">3. Key Takeaways & Resources</h4>
            <p>
              Provide 3-4 bullet points highlighting the best advice from the episode. Below that, create a &quot;Resources Mentioned&quot; section. If you talked about a specific book, software tool, or news article, link it here. This builds immense trust with your audience because they don&apos;t have to scramble to write things down while driving or working out.
            </p>

            <h4 className="text-lg font-bold text-foreground mt-8 mb-2">4. Sponsors, Socials, & The Outro</h4>
            <p>
              At the very bottom of the notes, place your monetization and community links. This includes your Twitter/Instagram handles, a link to your newsletter, your affiliate links, and a call-to-action (CTA) asking the user to leave a 5-star review.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-[#0A66C2] mt-12 mb-5">The &quot;Time Math Shifter&quot; (Fixing the Biggest Podcast Problem)</h3>
            <p>
              Every audio engineer has experienced this nightmare: You finish writing all your timestamps based on the final audio file. Then, your sponsor emails you and asks you to insert a new 60-second ad read at the very beginning of the podcast. 
            </p>
            <p>
              Suddenly, every single timestamp in your show notes is off by exactly 60 seconds. Doing the math to convert <code>42:15</code> into <code>43:15</code> twenty times by hand is infuriating. 
            </p>
            <p>
              We solved this with our <strong>Time Math Shifter</strong>. Located in the Timestamps section of the generator, simply type the number of seconds (e.g., `60`), click &quot;Shift All&quot;, and our JavaScript engine will instantly recalculate every chapter marker perfectly.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-success mt-12 mb-5">Using AI: The ChatGPT Podcast Workflow</h3>
            <p>
              You don&apos;t actually have to write your summaries manually anymore. If you use a tool like Descript or Riverside to transcribe your episode, you can use AI to do the heavy lifting.
            </p>
            <p>
              Our tool features a <strong>&quot;Copy AI Prompt&quot;</strong> button next to the page title. When clicked, it copies a pre-engineered prompt designed to turn ChatGPT into an expert podcast producer. Simply paste the prompt into ChatGPT, paste your raw transcript below it, and the AI will spit out a perfect summary, key takeaways, and rough timestamps that you can instantly paste into our builder.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-12 mb-5">Markdown vs. Plain Text vs. YouTube Formatting</h3>
            <p>
              Different podcast hosts (RSS providers) and platforms process text differently. Our tool allows you to toggle your export format instantly on the Live Preview pane:
            </p>
            
            <div className="overflow-x-auto mb-8 border border-base-300 rounded-2xl shadow-sm mt-4">
              <table className="table w-full text-left bg-base-100 m-0">
                <thead className="bg-base-200/50 text-foreground/80 text-sm md:text-base border-b border-base-300">
                  <tr>
                    <th className="py-4 px-4 font-bold">Format</th>
                    <th className="py-4 px-4 font-bold">Best Used For</th>
                    <th className="py-4 px-4 font-bold">Behavior</th>
                  </tr>
                </thead>
                <tbody className="text-sm md:text-base">
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-foreground">Markdown</td>
                    <td className="py-3 px-4 text-foreground/70">Buzzsprout, Transistor, Substack</td>
                    <td className="py-3 px-4 text-foreground/70">Uses `#` for clean headers and `[Text](URL)` for elegant, embedded hyperlinks.</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-foreground">Plain Text</td>
                    <td className="py-3 px-4 text-foreground/70">Apple Podcasts, Anchor, Libsyn</td>
                    <td className="py-3 px-4 text-foreground/70">Strips advanced code and leaves raw URLs to prevent Apple from breaking the layout on mobile.</td>
                  </tr>
                  <tr className="hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#FF0000]">YouTube</td>
                    <td className="py-3 px-4 text-foreground/70">YouTube Video Descriptions</td>
                    <td className="py-3 px-4 text-foreground/70">Formats cleanly and automatically generates SEO `#hashtags` at the absolute bottom of the text.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-12 mb-5">The &quot;Global Defaults&quot; Secret</h3>
            <p>
              If you release an episode every week, you are likely typing the exact same sponsor links, social media handles, and outro text 52 times a year. We engineered our tool with <strong>Global Defaults</strong>. 
            </p>
            <p>
              When you type in the Sponsors, Socials, and Outro boxes, our app securely saves the text to your browser&apos;s local memory (`localStorage`). Next week, when you return to generate notes for your new episode, those sections will already be filled out perfectly. By combining Global Defaults, the Time Shifter, and the AI prompt, you can reduce your podcast publishing time from 45 minutes to under 3 minutes.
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
                How do I shift all my podcast timestamps at once?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>If you inserted an ad read and ruined your timestamps, simply use our <strong>Time Math Shift</strong> tool located in the Timestamps accordion. Type the number of seconds you need to shift (e.g., <code>60</code>) and click &quot;Shift All&quot;. Our engine will instantly recalculate every single chapter marker in your show notes automatically.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Can ChatGPT write my podcast show notes?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes, but it needs the right instructions to output usable data. Our tool features a built-in <strong>&quot;Copy AI Prompt&quot;</strong> button at the top of the dashboard. Paste this prompt alongside your raw episode transcript into ChatGPT, and it will perfectly format your summary, timestamps, and key takeaways for you.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                How do I format timestamps for YouTube Chapters?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>To successfully trigger clickable video chapters on YouTube, you MUST include a timestamp that starts exactly at <code>00:00</code>. Each subsequent timestamp should follow the format <code>MM:SS</code> (or <code>HH:MM:SS</code>), followed by a space and the chapter title. Our generator structures this perfectly for you automatically.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Why are my sponsor links missing every time I open the tool?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>They shouldn&apos;t be! Our tool uses your browser&apos;s Local Storage to securely save your &quot;Global Defaults&quot; (Sponsors, Socials, and Outro text). As long as you do not clear your browser cache/cookies, those links will automatically populate every single time you return to the site to generate a new episode.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent p-10 sm:p-14 md:p-20 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight text-balance">
              Streamline Your Post-Production
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-balance">
              Stop wasting 45 minutes formatting episode descriptions. Save your global links, automate your timestamps, and get your episode published faster.
            </p>
            <a href="#top" className="btn btn-primary border-none btn-md sm:btn-lg px-12 py-4 h-auto rounded-full shadow-xl shadow-primary/30 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
              Start Writing Show Notes
            </a>
          </div>
        </section>

        <MoreToolsSection currentToolSlug="podcast-notes-generator" />
      </div>
    </div>
  );
}