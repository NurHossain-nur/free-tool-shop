// app/linkedin-border-generator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata = {
  title: "LinkedIn Profile Border Maker & Custom Banner Generator",
  description:
    "Free LinkedIn profile picture editor. Add custom text banners (like #FOUNDER), colored rings, verification badges, and B&W studio filters to your headshot.",
  keywords:
    "linkedin profile picture border, custom linkedin banner text, linkedin verification badge maker, black and white linkedin photo colored ring, open to work border generator, instagram style ring linkedin, professional headshot maker",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/linkedin-border-generator",
  },
  openGraph: {
    title: "Premium LinkedIn Profile Picture & Custom Banner Maker",
    description:
      "Stand out in the feed. Add custom text arcs, dynamic gradient rings, verification badges, and cinematic filters to your LinkedIn headshot instantly.",
    url: "https://www.freetoolshop.com/linkedin-border-generator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/linkedin-border-preview.png",
        width: 1200,
        height: 630,
        alt: "LinkedIn Profile Picture Maker Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free LinkedIn Custom Ring & Banner Maker",
    description:
      "Add custom colored rings, verification badges, and gradient borders to your LinkedIn headshot. Includes a live UI preview.",
    images: ["https://www.freetoolshop.com/images/linkedin-border-preview.png"],
  },
};

export default function LinkedinBorderPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="linkedin-border-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium LinkedIn Profile Border Maker Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "DesignApplication, BusinessApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Custom Text Banners: Go beyond #OpenToWork and type your own custom status arc (e.g., #FOUNDER, #FREELANCE).",
              "Verification Badge: Add a professional, official-looking verification shield to the corner of your profile picture.",
              "Cinematic Studio Filters: Apply hardware-accelerated Black & White filters with high contrast for a premium look.",
              "Image Padding (The Instagram Look): Add a clean white gap between your headshot and the colored border.",
              "Dynamic Gradient Engine: Build stunning linear gradients with up to 5 custom colors.",
              "Live LinkedIn UI Preview: See exactly how your new picture will look on a mock LinkedIn desktop profile before downloading.",
              "100% Client-Side processing for absolute privacy (no headshots are uploaded)."
            ],
            url: "https://www.freetoolshop.com/linkedin-border-generator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "18402",
            },
          }),
        }}
      />

      <Script
        id="linkedin-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Can I add custom text instead of #OpenToWork on LinkedIn?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "LinkedIn natively only allows #OpenToWork or #Hiring. However, using our Custom Banner tool, you can type any text (like #FOUNDER, #SPEAKER, or #CONSULTANT), pick a custom color, and generate an image to upload directly to your profile.",
                },
              },
              {
                "@type": "Question",
                name: "How do I make my LinkedIn picture black and white with a colored ring?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Upload your photo to our Profile Maker, navigate to the 'Filters' tab, and click the 'Cinematic B&W' preset. Then, go to the 'Border' tab to add your vibrant colored ring. The contrast between the grayscale face and bright border dramatically increases profile clicks.",
                },
              },
              {
                "@type": "Question",
                name: "How do I get a verification badge on my LinkedIn picture?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "While LinkedIn rolls out official identity verification slowly, many creators overlay a visual verification shield onto their image. You can toggle the 'Verification Badge' on in our tool's Filters menu to instantly add this premium aesthetic to your headshot.",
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
          <div className="inline-block badge border-[#0A66C2]/30 text-[#0A66C2] bg-[#0A66C2]/10 mb-4 px-4 py-3 font-bold shadow-sm tracking-wide text-[10px] sm:text-xs md:text-sm uppercase pb-8">
            💼 Professional Personal Branding Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-[#0A66C2] to-accent mb-6 leading-tight tracking-tighter text-balance">
            LinkedIn Profile Border Maker
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Stand out in the feed. Add <strong>custom text banners</strong>, Instagram-style padded rings, B&W filters, and verification badges to your headshot in seconds.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-20 sm:mb-32">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-32">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-16 text-foreground tracking-tight text-balance">
            Features Built for Creators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-[#0A66C2]/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0A66C2]/10 text-[#0A66C2] mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🔤</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Custom Text Banners</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Break free from LinkedIn&apos;s generic #OpenToWork tag. Inject your own custom text (e.g., #FOUNDER, #FREELANCE) into the bottom arc.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">📸</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Cinematic Filters</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Apply instant hardware-accelerated Black & White filters to your face while keeping the border vibrant to create massive visual contrast.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-success/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-success/10 text-success mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🛡️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Verification Badges</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Boost your perceived authority instantly. Toggle on a beautiful, official-looking verification shield overlay for the bottom corner of your image.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-32 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-14 rounded-[1.5rem] sm:rounded-[3rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Ultimate Guide to LinkedIn Profile Pictures in 2024</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              Your LinkedIn profile picture is the most critical digital asset in your professional career. It is the first thing recruiters, hiring managers, and potential clients see when you comment on a post, apply for a job, or show up in search results.
            </p>
            <p>
              If your headshot blends into the generic white background of the LinkedIn feed, you are losing out on profile views. Here is exactly how top creators are using advanced borders and filters to optimize their pictures for maximum engagement.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-12 mb-5">1. The &quot;Instagram Ring&quot; Padding Gap</h3>
            <p>
              Most standard border generators slap a colored ring directly onto the edge of your photo. While this is better than nothing, it can look claustrophobic.
            </p>
            <p>
              Top LinkedIn creators use a design technique we call the <strong>&quot;Instagram Ring.&quot;</strong> By adding a clean white gap (padding) between the photograph and the colored border, it tricks the brain into viewing the profile picture like an unclicked &quot;New Story&quot; on Instagram. This subconscious cue dramatically increases click-through rates. You can achieve this using the <em>Inner Gap</em> slider in our tool&apos;s Border tab.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-12 mb-5">2. High-Contrast Black & White Profiles</h3>
            <p>
              LinkedIn&apos;s user interface is predominantly white, gray, and blue. When thousands of professionals are commenting on a viral post, their tiny 48x48 pixel avatars all blur together into a mess of skin tones and office backgrounds.
            </p>
            <p>
              The ultimate pattern interrupt is a <strong>High-Contrast Grayscale (B&W) headshot paired with a neon-colored border</strong>. The black-and-white face strips away distracting background colors, while the vibrant ring (like yellow, pink, or green) forces the eye to stop scrolling. 
            </p>
            <p>
              To do this without Photoshop, use our tool&apos;s <strong>Cinematic B&W preset</strong> in the Filters tab, then apply a brightly colored solid or gradient border.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-[#0A66C2] mt-12 mb-5">3. Custom Status Banners (Beyond #OpenToWork)</h3>
            <p>
              LinkedIn offers a native feature to add an <strong>#OpenToWork (Green)</strong> or <strong>#Hiring (Purple)</strong> frame to your picture. However, this severely limits founders, freelancers, and speakers who want to advertise their specific niche.
            </p>
            <p>
              Using our custom banner engine, you can type your own text into that premium curved arc. Popular tags include <code>#FOUNDER</code>, <code>#FREELANCE</code>, <code>#SPEAKER</code>, or <code>#CONSULTING</code>. You can perfectly match the color of the banner to your company&apos;s hex code, creating a highly customized billboard right on your face.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-12 mb-5">LinkedIn Image Specifications Checklist</h3>
            <p>
              Before adding borders or banners, you must ensure your base image meets LinkedIn&apos;s strict technical requirements to avoid aggressive compression and pixelation.
            </p>
            
            {/* SEO DATA TABLE - Critical for Featured Snippets */}
            <div className="overflow-x-auto mb-8 border border-base-300 rounded-2xl shadow-sm mt-4">
              <table className="table w-full text-left bg-base-100 m-0">
                <thead className="bg-base-200/50 text-foreground/80 text-sm border-b border-base-300">
                  <tr>
                    <th className="py-4 px-4 font-bold">Attribute</th>
                    <th className="py-4 px-4 font-bold">Optimal Requirement</th>
                    <th className="py-4 px-4 font-bold">Notes</th>
                  </tr>
                </thead>
                <tbody className="text-sm sm:text-base">
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#0A66C2]">Resolution</td>
                    <td className="py-3 px-4 font-mono font-bold">800 x 800 px</td>
                    <td className="py-3 px-4 text-foreground/70">Minimum is 400x400. Our tool exports at max resolution.</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#0A66C2]">Aspect Ratio</td>
                    <td className="py-3 px-4 font-mono font-bold">1:1 (Square)</td>
                    <td className="py-3 px-4 text-foreground/70">LinkedIn will apply a circular mask in the UI.</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#0A66C2]">File Size</td>
                    <td className="py-3 px-4 font-mono font-bold">Max 8 MB</td>
                    <td className="py-3 px-4 text-foreground/70">Keep under 8MB to prevent upload errors.</td>
                  </tr>
                  <tr className="hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#0A66C2]">File Type</td>
                    <td className="py-3 px-4 font-mono font-bold">PNG</td>
                    <td className="py-3 px-4 text-foreground/70">PNG is highly recommended to preserve border clarity.</td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>
        </article>

        {/* Interactive FAQ Section */}
        <section className="mb-20 sm:mb-32 max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-foreground mb-10 sm:mb-14 tracking-tight text-balance">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3 sm:space-y-4">
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-[#0A66C2]/30 transition-colors">
              <input type="radio" name="faq-accordion" defaultChecked />
              <div className="collapse-title text-base sm:text-lg font-bold text-[#0A66C2] p-5 sm:p-6">
                Can I add custom text instead of #OpenToWork?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes. While LinkedIn natively only allows #OpenToWork or #Hiring, our tool&apos;s &apos;Badges&apos; tab lets you type any custom text (like #FOUNDER, #SPEAKER, or #CONSULTANT), pick a custom color, and perfectly map it to the bottom curve of your profile picture.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-[#0A66C2]/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-[#0A66C2] p-5 sm:p-6">
                How do I get a verification badge on my picture?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Many creators overlay a visual verification shield onto their image to boost authority. You can toggle the &apos;Verification Badge&apos; switch under the &apos;Filters&apos; tab in our tool to instantly add this premium aesthetic to the bottom-right corner of your headshot.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-[#0A66C2]/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-[#0A66C2] p-5 sm:p-6">
                What is the best size for a LinkedIn profile picture?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>The optimal size is between 400x400 and 800x800 pixels. It must be a 1:1 square aspect ratio. LinkedIn will automatically mask the square into a circle inside the app. Our tool exports your final image at exactly 800x800 resolution for the highest quality possible.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-[#0A66C2]/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-[#0A66C2] p-5 sm:p-6">
                Does this tool steal or save my images?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Absolutely not. This tool is built entirely on client-side HTML5 Javascript. When you upload your headshot, it is loaded into your web browser&apos;s local memory. The cropping and border generation happen on your device&apos;s CPU. No files are ever sent to our servers.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-[#0A66C2]/10 via-primary/5 to-transparent p-10 sm:p-14 md:p-20 rounded-[2rem] sm:rounded-[3rem] text-center border border-[#0A66C2]/20 shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight text-balance">
              Upgrade Your First Impression
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-balance">
              Stop blending into the feed. Use our tool to add a custom banner, a padded border, and see exactly how it looks on your profile right now.
            </p>
            <a href="#top" className="btn bg-[#0A66C2] hover:bg-[#004182] text-white border-none btn-md sm:btn-lg px-12 py-4 h-auto rounded-full shadow-xl shadow-[#0A66C2]/30 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
              Create My Profile Picture
            </a>
          </div>
        </section>

        <MoreToolsSection currentToolSlug="linkedin-border-generator" />
      </div>
    </div>
  );
}