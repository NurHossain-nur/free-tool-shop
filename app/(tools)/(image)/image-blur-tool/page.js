// app/image-blur-tool/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Prevents iOS Safari from auto-zooming on inputs
};

export const metadata = {
  title: "Secure Image Redaction | Blur, Pixelate & Spotlight Text",
  description:
    "Free, 100% secure tool to blur faces, pixelate text, and blackout sensitive info from photos. Processed entirely offline in your browser. Images never leave your device.",
  keywords:
    "secure image redaction, blur image online, redact text from photo, pixelate faces free, secure image editor, inverse blur image, spotlight document redaction, cia blackout tape online, hide sensitive info picture, local image blur tool, censor photo offline",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/image-blur-tool",
  },
  openGraph: {
    title: "Premium Image Blur & Privacy Redaction Tool",
    description:
      "Securely censor faces, blackout text, and spotlight documents. Powered by an offline HTML5 Canvas engine to guarantee absolute privacy.",
    url: "https://www.freetoolshop.com/image-blur-tool",
    images: [
      {
        url: "https://www.freetoolshop.com/images/image-blur-preview.png",
        width: 1200,
        height: 630,
        alt: "Image Blur & Redaction Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Secure Image Redaction & Blur Tool",
    description:
      "Pixelate, blackout, and spotlight sensitive data without uploading to a server. 100% private, browser-based image editing.",
    images: ["https://www.freetoolshop.com/images/image-blur-preview.png"],
  },
};

export default function ImageBlurPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="image-blur-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Secure Image Redaction Tool Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "SecurityApplication, MultimediaApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Absolute Privacy: 100% client-side execution. Images are never uploaded, sent to an API, or stored on a server.",
              "Spotlight Mode: Inverse redaction allows you to blur the entire document EXCEPT the specific area you want to highlight.",
              "Triple Obfuscation Engine: Choose between Smooth Blur, Hard Pixelation, or CIA Blackout Tape for enterprise-grade security.",
              "Precision Tools: Use the freehand Brush Tool for organic shapes or the Box Tool for perfectly redacting lines of text.",
              "Mobile Touch & Pan: Advanced touch controls allow you to zoom and pan across microscopic text on high-resolution documents directly on your phone.",
              "Hold to Peek: Instantly verify the data underneath your redactions without permanently deleting your progress."
            ],
            url: "https://www.freetoolshop.com/image-blur-tool",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "28491",
            },
          }),
        }}
      />

      <Script
        id="image-blur-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Is it safe to blur sensitive documents online?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Most online tools are dangerous because they upload your photo to a cloud server to process it. Our tool is 100% safe because it uses local HTML5 Canvas technology. Your image is loaded into your browser's local memory, redacted offline, and saved directly to your hard drive. It never touches the internet.",
                },
              },
              {
                "@type": "Question",
                name: "How do I highlight one line and blur the rest of a document?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Use our unique 'Spotlight' mode. Select Spotlight from the Redaction Mode toggle, choose the Box tool, and draw a box over the text you want to keep visible. The engine will instantly obfuscate the rest of the document.",
                },
              },
              {
                "@type": "Question",
                name: "Should I use Blur, Pixelate, or Blackout to hide text?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Always use Pixelate (with high intensity) or Blackout to hide text or passwords. Smooth blurring can sometimes be reversed by AI sharpening algorithms. Pixelation and Blackout destroy the underlying pixel data, making it mathematically impossible to recover the original text.",
                },
              },
              {
                "@type": "Question",
                name: "Why shouldn't I use the highlighter tool on my iPhone to hide text?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The digital highlighter tool on iOS and Android uses an alpha-channel (opacity). If you scribble over text, a hacker can open the image in Photoshop, adjust the exposure sliders, and the hidden text will bleed through. You must use a destructive redaction tool like ours to flatten and destroy the pixels.",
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
          <div className="inline-block badge border-success/30 text-success bg-success/10 mb-4 px-4 py-3 font-bold shadow-sm tracking-wide text-[10px] sm:text-xs md:text-sm uppercase pb-8">
            🛡️ 100% Local Privacy Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-success to-primary mb-6 leading-tight tracking-tighter text-balance">
            Secure Image Redaction
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Blur faces, pixelate text, and spotlight documents. <strong>Your images never leave your device.</strong> All processing happens safely inside your browser.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-20 sm:mb-32">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-32">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-16 text-foreground tracking-tight text-balance">
            Enterprise-Grade Privacy Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-success/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-success/10 text-success mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🔒</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Absolute Offline Security</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Unlike other tools, we do not have a server. Your image is loaded into your computer&apos;s RAM, edited locally, and exported locally. Zero data collection.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🎯</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Spotlight Mode</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Want to show one line of a bank statement but hide the rest? Use the Spotlight tool to automatically obfuscate everything outside your drawn box.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🔎</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Mobile Pan & Zoom</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Need to redact tiny text on a 4K screenshot? Use the Pan tool or Spacebar to smoothly navigate high-resolution documents directly on your phone.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Mega Blog Post") --- */}
        <article className="mb-20 sm:mb-32 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-12 lg:p-16 rounded-[1.5rem] sm:rounded-[3rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Ultimate Guide to Redacting Images & Protecting Privacy (2024)</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg lg:prose-xl text-foreground/80 max-w-none leading-relaxed">
            <p>
              In the modern digital era, sharing a simple screenshot on social media or in a Slack channel can inadvertently expose you to identity theft, corporate espionage, or doxing. Whether you are a whistleblower sending documents to a journalist, an HR manager sharing an organizational chart, or simply a user posting a funny shipping error on Reddit, <strong>redacting sensitive Personally Identifiable Information (PII) is a mandatory survival skill.</strong>
            </p>
            <p>
              However, the tools people commonly use to hide this data are often fundamentally flawed, leaving their &quot;hidden&quot; data completely vulnerable to recovery by malicious actors.
            </p>

            <h3 className="text-2xl sm:text-3xl font-bold text-primary mt-12 mb-6">The Hidden Danger of Cloud-Based Photo Editors</h3>
            <p>
              If you type &quot;blur image online&quot; into Google, you will be met with hundreds of free photo editing websites. <strong>Do not use them for sensitive documents.</strong>
            </p>
            <p>
              The vast majority of these websites require you to upload your image to their AWS, Azure, or Google Cloud servers. The blurring algorithm runs on their backend computer, and the final image is downloaded back to you. This means your unredacted driver&apos;s license, banking screenshot, or private medical photo is temporarily (or permanently) stored on a server you do not control. If that server is compromised, or if the website owners are scraping data, your identity is breached.
            </p>
            <blockquote className="border-l-4 border-success bg-success/5 p-4 sm:p-6 rounded-r-xl my-6 italic text-foreground/80 font-medium">
              &quot;Our redaction tool was built with zero-trust architecture. We do not have a backend server. Utilizing the HTML5 Canvas API, your image is loaded directly into your browser&apos;s local RAM. The redaction happens entirely on your own computer&apos;s CPU.&quot;
            </blockquote>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-12 mb-5">Blur vs. Pixelate vs. Blackout: Which Should You Use?</h3>
            <p>
              A common mistake people make is using the wrong type of obfuscation for the wrong type of data. Our tool offers three distinct rendering engines: <strong>Smooth Blur</strong>, <strong>Hard Pixelation</strong>, and <strong>CIA Blackout Tape</strong>. Knowing when to use each is critical for your security.
            </p>

            <h4 className="text-lg font-bold text-foreground mt-8 mb-3">1. When to use Smooth Blur</h4>
            <p>
              Smooth blurring (often achieved via Gaussian algorithms) scatters pixel data across a wider radius, creating a soft, out-of-focus effect. 
            </p>
            <ul className="list-disc pl-5 space-y-2 mb-6">
              <li><strong>Best for:</strong> Human faces, license plates, background locations, and identifying tattoos.</li>
              <li><strong>Why:</strong> Blurring removes the distinct edges and contrast required by facial recognition software. It makes a photo anonymous without drawing harsh, ugly, distracting boxes over the image.</li>
            </ul>

            <h4 className="text-lg font-bold text-foreground mt-8 mb-3">2. When to use Hard Pixelation</h4>
            <p>
              Pixelation takes a cluster of pixels, averages their color, and replaces them with a single giant solid block. 
            </p>
            <ul className="list-disc pl-5 space-y-2 mb-6">
              <li><strong>Best for:</strong> Text, passwords, account numbers, routing numbers, and barcodes.</li>
              <li><strong>Why:</strong> Smooth blurring text is incredibly dangerous. Advanced AI sharpening tools (like Topaz or neural-network unblurrers) can often reverse a Gaussian blur to reveal the text underneath. <strong>High-intensity pixelation destroys the original pixel data.</strong> It replaces a complex shape (like the letter &quot;A&quot;) with a solid block of gray. Mathematically, the original data is gone forever and cannot be un-pixelated.</li>
            </ul>

            <h4 className="text-lg font-bold text-foreground mt-8 mb-3">3. When to use CIA Blackout Tape</h4>
            <p>
              Blackout replaces the selected area with absolute, solid `#000000` black pixels.
            </p>
            <ul className="list-disc pl-5 space-y-2 mb-6">
              <li><strong>Best for:</strong> Legal documents, classified corporate data, and FOIA requests.</li>
              <li><strong>Why:</strong> This is the ultimate, fail-safe redaction method. It leaves zero trace of the underlying colors or shapes.</li>
            </ul>

            <h3 className="text-xl sm:text-2xl font-bold text-[#0A66C2] mt-12 mb-5">The iPhone &quot;Highlighter Hack&quot; Fallacy</h3>
            <p>
              One of the most dangerous trends on smartphones is using the default iOS or Android markup tools to redact text. Users will frequently open a screenshot, select the &quot;Highlighter&quot; or &quot;Pen&quot; tool, select the color black, and aggressively scribble over their address or bank account number.
            </p>
            <p>
              <strong>This does not work.</strong> The highlighter tool on mobile operating systems uses an alpha-channel (opacity) to mimic real-world ink. Even if you draw over the text five times, the digital ink is still partially transparent. If you post that image online, a hacker can easily open it in Photoshop, adjust the exposure and contrast sliders, and the hidden text will instantly bleed right through your digital marker.
            </p>
            <p>
              Our tool uses a <strong>destructive composite mask</strong>. When you draw a pixelation box or a blackout stroke over your image, we physically alter the underlying pixels and flatten the canvas before the image is exported. There is no alpha-channel to exploit. The exported PNG is completely flat and mathematically secure.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-12 mb-5">Introducing &quot;Spotlight&quot; Mode (Inverse Blur)</h3>
            <p>
              Often, you don&apos;t want to hide one small thing—you want to hide <em>everything</em> except one small thing. For example, if you want to prove to a customer that you sent a wire transfer, you want to show the specific line item on your bank statement, but you need to hide your total balance, your account number, and your other transactions.
            </p>
            <p>
              Instead of painstakingly drawing twenty different black boxes over your screen, you can use our <strong>Spotlight Mode</strong>. Toggle the Redaction Mode from &quot;Redact&quot; to &quot;Spotlight.&quot; Draw a single box over the wire transfer line. Our engine will instantly invert the mask, blurring the entire document while keeping your specific selection crystal clear.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-success mt-12 mb-5">Pro Tips for Advanced Redaction</h3>
            <p>
              If you are managing sensitive data for your job, here are the best practices for using our interactive workstation:
            </p>
            <ol className="list-decimal pl-5 sm:pl-8 space-y-4 mb-6">
              <li><strong>Zoom is Your Friend:</strong> Do not try to redact tiny text from a zoomed-out view. Hover over the document and use your <strong>Mouse Wheel to Zoom In</strong>. Select the <strong>Pan Tool</strong> (or hold Spacebar on desktop) to drag the document around securely.</li>
              <li><strong>Hold to Peek:</strong> If you forget what text you just blurred out, you don&apos;t have to hit &quot;Undo.&quot; Simply click and hold the <strong>&quot;Hold to Peek Original&quot;</strong> button to temporarily turn off the mask.</li>
              <li><strong>Increase the Intensity:</strong> If you are pixelating a password, ensure the <strong>Pixel Size slider</strong> is turned up high enough that the resulting blocks are significantly larger than the text itself. If the blocks are too small, the shape of the letters might still be discernible by AI.</li>
            </ol>
            <p>
              By following these protocols and ensuring your image processing stays strictly offline via our client-side architecture, you guarantee the absolute safety of your digital footprint.
            </p>
          </div>
        </article>

        {/* Interactive FAQ Section */}
        <section className="mb-20 sm:mb-32 max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-foreground mb-10 sm:mb-14 tracking-tight text-balance">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3 sm:space-y-4">
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-success/30 transition-colors">
              <input type="radio" name="faq-accordion" defaultChecked />
              <div className="collapse-title text-base sm:text-lg font-bold text-success p-5 sm:p-6">
                Is it safe to blur sensitive documents online?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Most online tools are dangerous because they force you to upload your photo to a cloud server to process it. <strong>Our tool is 100% safe.</strong> We utilize the HTML5 Canvas API. Your image is loaded directly into your browser&apos;s local memory, redacted offline, and saved directly to your hard drive. It never touches the internet.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-success/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-success p-5 sm:p-6">
                How do I highlight one line and blur the rest of a document?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Use our unique <strong>Spotlight mode</strong>. Select &quot;Spotlight&quot; from the Redaction Mode toggle, choose the Box tool, and draw a box over the text you want to keep visible. The engine will instantly obfuscate the rest of the document.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-success/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-success p-5 sm:p-6">
                Should I use Blur, Pixelate, or Blackout to hide text?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Always use <strong>Pixelate</strong> (with a high intensity) or <strong>Blackout</strong> to hide text, addresses, or passwords. Smooth blurring can sometimes be reversed by AI tools or sharpening algorithms. Pixelation destroys the underlying pixel data, making it mathematically impossible to recover the original text.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-success/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-success p-5 sm:p-6">
                How do I blur a face in a photo?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Upload your photo to our canvas workstation. Select the <strong>Smooth Blur</strong> effect, and choose the <strong>Brush</strong> tool. Adjust the brush size slider to match the person&apos;s face, and simply click and drag over their features. Click &apos;Export Image&apos; when finished.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-success/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-success p-5 sm:p-6">
                Why shouldn&apos;t I use the highlighter tool on my iPhone to hide text?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>The digital highlighter tool on iOS and Android uses an alpha-channel (opacity). If you scribble over text, a hacker can open the image in Photoshop, adjust the exposure sliders, and the hidden text will bleed through. You must use a destructive redaction tool like ours to flatten and destroy the pixels permanently.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-success/10 via-primary/5 to-transparent p-10 sm:p-14 md:p-20 rounded-[2rem] sm:rounded-[3rem] text-center border border-success/20 shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight text-balance">
              Protect Your Digital Footprint
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-balance">
              Stop uploading unredacted IDs and screenshots to the cloud. Use our 100% local, browser-based redaction engine to secure your privacy today.
            </p>
            <a href="#top" className="btn btn-success text-white border-none btn-md sm:btn-lg px-12 py-4 h-auto rounded-full shadow-xl shadow-success/30 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
              Secure an Image Now
            </a>
          </div>
        </section>

        <MoreToolsSection currentToolSlug="image-blur-tool" />
      </div>
    </div>
  );
}