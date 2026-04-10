// app/invoice-generator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: "Free Invoice Generator - Create PDF Invoices (No Sign-Up)",
  description:
    "Create beautiful, professional PDF invoices instantly. 100% free invoice maker with no sign-up and no watermarks. Auto-calculates taxes and works perfectly on mobile.",
  keywords:
    "free invoice generator, invoice maker online, create invoice pdf, invoice generator no sign up, free invoice maker no watermark, drag and drop invoice, client-side invoice generator, freelance invoice template, business invoice creator",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/invoice-generator",
  },
  openGraph: {
    title: "Premium Free Invoice Generator (No Watermarks)",
    description:
      "Instantly generate professional invoices with your own logo and colors. 100% client-side processing means your financial data is never uploaded to a server.",
    url: "https://www.freetoolshop.com/invoice-generator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/invoice-generator-preview.png",
        width: 1200,
        height: 630,
        alt: "Free Invoice Generator Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instant PDF Invoice Maker - 100% Free",
    description:
      "Build stunning invoices in seconds. Drag and drop items, auto-calculate totals, and download as a high-resolution PDF instantly without watermarks.",
    images: ["https://www.freetoolshop.com/images/invoice-generator-preview.png"],
  },
};

export default function InvoiceGeneratorPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="invoice-generator-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Free Invoice Generator Pro",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "BusinessApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Real-time WYSIWYG dual-pane invoice editor",
              "Drag and Drop line item reordering",
              "Zero watermarks or hidden branding on exports",
              "Mobile-optimized A4 canvas scaling",
              "Upload custom company logos directly to the invoice",
              "Customizable accent colors to match brand identity",
              "Automatic Subtotal, Tax, Discount, and Balance Due calculations",
              "100% Client-side high-resolution PDF export using html2canvas",
              "Local storage persistence saves company details for future visits",
            ],
            url: "https://www.freetoolshop.com/invoice-generator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "14850",
            },
          }),
        }}
      />

      <Script
        id="invoice-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Is this invoice generator really free, or will there be a watermark?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "It is 100% free and we never add watermarks to your invoices. Your PDF will look completely professional and branded solely to your company.",
                },
              },
              {
                "@type": "Question",
                name: "Do I need to create an account to use this invoice maker?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No! Unlike other platforms, our tool requires zero sign-up. You can generate, customize, and download unlimited PDF invoices immediately.",
                },
              },
              {
                "@type": "Question",
                name: "Is my financial data and client list secure?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, your data is absolutely secure because it never leaves your computer. Our invoice generator runs entirely on client-side JavaScript. We do not have servers that store your financial data, client names, or uploaded logos.",
                },
              },
              {
                "@type": "Question",
                name: "Can I use this invoice generator on my mobile phone?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. We use advanced CSS scaling to fit the standard A4 invoice document perfectly onto your smartphone screen. You can tap, edit, and download the PDF directly to your mobile device.",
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
          <div className="inline-block badge badge-primary badge-outline mb-4 px-4 py-3 font-semibold shadow-sm tracking-wide text-xs sm:text-sm pb-8">
            💼 Free Business Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary via-secondary to-accent mb-6 leading-tight tracking-tighter text-balance">
            Free Invoice Generator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed px-2 font-medium text-balance">
            Create stunning, professional invoices in seconds. <strong>No sign-up. No watermarks.</strong> Auto-calculate your taxes, customize your branding, and download a high-resolution <strong>PDF instantly</strong>.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16 sm:mb-24">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-28">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-14 text-foreground tracking-tight">
            Why Professionals Choose Our Tool
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🚫</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Zero Watermarks</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Most &quot;free&quot; tools stamp their logo on your hard work. We guarantee your PDF exports are 100% clean and branded solely to your business.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🖱️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Drag & Drop Editor</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Instantly reorganize your line items with our seamless drag-and-drop interface. The built-in engine automatically recalculates your taxes and totals in real-time.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🔒</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Absolute Privacy</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Unlike corporate tools that harvest your client list, our generator uses 100% client-side rendering. Your financial data is never uploaded to any server.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-28 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-12 rounded-[2rem] sm:rounded-[2.5rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Ultimate Guide to Creating Professional PDF Invoices</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              When you finish a freelance project, consult for a major brand, or deliver goods to a customer, the final and most critical step is getting paid. However, sending a sloppy, unformatted Word document or a confusing email breakdown is the fastest way to look unprofessional and delay your payment.
            </p>
            <p>
              A clean, mathematically accurate, and beautifully branded <strong>PDF Invoice</strong> signals to your clients that you run a serious business. Our Free Invoice Generator is engineered to help you build enterprise-grade invoices in seconds, completely bypassing the hassle of monthly SaaS subscriptions or invasive account sign-ups.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-10 mb-4">The Hidden Cost of &quot;Free&quot; Cloud Invoice Makers</h3>
            <p>
              If you search for &quot;Free Invoice Maker&quot; online, you will find dozens of massive platforms offering free tools. But there is almost always a massive catch: <strong>They force you to create an account, they harvest your data, or they ruin your document with a watermark.</strong>
            </p>
            <p>
              When you use a standard cloud-based invoice generator, you are uploading your personal address, your client&apos;s exact contact information, and your total financial earnings to a third-party server. These companies often use this data to target you with aggressive upsells, or worse, they sell your client lists to data brokers. If you refuse to pay, they stamp a massive &quot;Created by [Brand Name]&quot; watermark on your invoice, making you look like an amateur.
            </p>
            <p>
              We built our tool to solve this exact problem. By utilizing modern HTML5 Canvas technology, our generator renders your high-resolution PDF <strong>entirely inside your own web browser</strong>. Zero data is sent to our servers, guaranteeing uncompromised financial privacy, and we will never add a watermark to your hard work.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-10 mb-4">Essential Elements Every Invoice Must Have</h3>
            <p>
              To ensure you get paid on time and remain legally compliant with tax authorities, your invoice must contain several critical pieces of information. Our dual-pane WYSIWYG (What You See Is What You Get) editor automatically formats these for you:
            </p>
            <ul className="list-disc pl-5 space-y-3 mb-6">
              <li><strong className="text-foreground">Your Branding & Details:</strong> A clear logo, your legal business name, physical address, and contact email.</li>
              <li><strong className="text-foreground">Client Details:</strong> Who exactly is being billed? Include their company name and address to ensure it routes to their accounting department correctly.</li>
              <li><strong className="text-foreground">Invoice Number & Dates:</strong> A unique, sequential Invoice Number (e.g., INV-001) is vital for bookkeeping. Always include the Issue Date and a strict Due Date.</li>
              <li><strong className="text-foreground">Itemized Breakdown:</strong> Never just put a single lump sum. List every service or product provided, the quantity, the individual rate, and the line total. (Our tool lets you quickly drag and drop these items into the perfect order).</li>
              <li><strong className="text-foreground">Clear Payment Terms:</strong> Use the &quot;Terms & Conditions&quot; box at the bottom to explicitly state how you accept payment (e.g., Bank Transfer, PayPal link) and note any late-fee policies.</li>
            </ul>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-10 mb-4">Built for Mobile Freelancers</h3>
            <p>
              In the modern gig economy, you don&apos;t always have your laptop handy when a client asks for a bill. Most standard A4 invoice templates break entirely on smartphone screens, forcing you to awkwardly pinch and zoom.
            </p>
            <p>
              Our Invoice Generator utilizes advanced CSS transform scaling. This allows the massive, high-resolution A4 document to perfectly shrink and fit the width of your iPhone or Android device. You can tap, edit, adjust colors, and hit &quot;Download PDF&quot; directly from a coffee shop, generating a pixel-perfect document on the go. Furthermore, your custom branding and address are securely cached in your device&apos;s <code>localStorage</code>, so your template is instantly ready the next time you open the page.
            </p>
          </div>
        </article>

        {/* Interactive FAQ Section */}
        <section className="mb-20 sm:mb-28 max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-foreground mb-10 sm:mb-14 tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3 sm:space-y-4">
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" defaultChecked />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Is this invoice generator really free, or will there be a watermark?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>It is 100% free and we <strong>never</strong> add watermarks to your invoices. Your PDF will look completely professional and branded solely to your company. We do not use sneaky paywalls.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Do I need to create an account to use this invoice maker?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>No! Unlike other platforms, our tool requires zero sign-up. You can generate, customize, and download unlimited PDF invoices immediately upon loading the page.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Is my financial data and client list secure?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes, your data is absolutely secure because it never leaves your device. Our invoice generator runs entirely on client-side JavaScript within your browser. We do not have servers that store your financial data, client names, or uploaded logos.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Can I use this invoice generator on my mobile phone?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes. We use advanced CSS scaling to fit the standard A4 invoice document perfectly onto your smartphone screen without breaking the layout. You can tap, edit, and download the PDF directly to your mobile device.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Will I have to re-type my company information next time?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>No. Our tool uses your browser&apos;s Local Storage to securely remember your company name, address, color preferences, and uploaded logo. The next time you visit this page on the same device, your branding will automatically load.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-8 sm:p-12 md:p-16 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-4 tracking-tight text-balance">
            Ready to Get Paid?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-medium text-balance">
            Stop sending unformatted Word documents. Fill out the form above to generate a stunning, branded, watermark-free PDF invoice in seconds.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-10 rounded-full shadow-xl shadow-primary/40 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Create Your Invoice Now
          </a>
        </section>

        <MoreToolsSection currentToolSlug="invoice-generator" />
      </div>
    </div>
  );
}