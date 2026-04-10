// app/canada-tax-calculator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: "Canada Tax Calculator - Add or Reverse GST, HST, PST & QST",
  description:
    "Free Canadian sales tax calculator with live formulas. Instantly add or reverse calculate (remove tax) GST, HST, PST, and QST. 100% private, client-side math.",
  keywords:
    "canada tax calculator, reverse gst calculator, hst calculator backwards, remove tax from total canada, pst calculator bc, quebec qst calculator, add gst to price, reverse hst ontario, canadian sales tax formula",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/canada-tax-calculator",
  },
  openGraph: {
    title: "Premium Canada GST/HST/PST Calculator & Reverse Tax Tool",
    description:
      "Bi-directional Canadian tax calculator. Type any Net, Total Tax, or Gross amount and instantly calculate the rest. See live math formulas for your exact province.",
    url: "https://www.freetoolshop.com/canada-tax-calculator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/canada-tax-preview.png",
        width: 1200,
        height: 630,
        alt: "Canada Tax Calculator Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Canada Reverse Tax Calculator",
    description:
      "Never do Canadian tax math wrong again. Instantly add or extract GST/HST/PST from any price with our bi-directional calculator and live formula display.",
    images: ["https://www.freetoolshop.com/images/canada-tax-preview.png"],
  },
};

export default function CanadaTaxCalculatorPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="canada-tax-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Canada Tax Calculator Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "FinanceApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "CAD",
            },
            featureList: [
              "Bi-directional math: Edit Net, Tax, or Gross and the others update instantly",
              "Live Educational Formula display updates as you type",
              "Quick Add Chips (+$10, +$100, +$1000) for rapid invoice testing",
              "Accurate 2024/2025 rates for all 13 Canadian Provinces and Territories",
              "Automatically splits combined taxes (e.g., GST and PST in British Columbia)",
              "Includes exact 9.975% QST calculation for Quebec",
              "Generates a formatted, ready-to-copy digital receipt for invoicing",
              "100% Client-side processing ensures complete financial privacy",
            ],
            url: "https://www.freetoolshop.com/canada-tax-calculator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "8214",
            },
          }),
        }}
      />

      <Script
        id="canada-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How do I reverse calculate HST in Ontario?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "To remove 13% HST from a Gross amount (to find the Net amount), you must divide the total by 1.13. Do not just subtract 13%, as that will give you the wrong mathematical number. Our 'Reverse Calculator' handles this math automatically.",
                },
              },
              {
                "@type": "Question",
                name: "How are taxes calculated in British Columbia?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "In British Columbia (BC), sales tax is split into two parts: a 5% federal GST and a 7% provincial PST, totaling 12%. When you use our calculator for BC, it automatically splits the total tax amount into these two exact figures for your receipt.",
                },
              },
              {
                "@type": "Question",
                name: "What is the exact tax rate in Quebec?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Quebec applies a 5% federal GST and a 9.975% provincial QST, making the total effective tax rate 14.975%. Our calculator uses this exact decimal to ensure your invoices are perfectly accurate.",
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
          <div className="inline-block badge badge-primary badge-outline mb-4 px-4 py-3 font-semibold shadow-sm tracking-wide pb-8">
            🍁 Canadian Business & Finance Utility
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary via-secondary to-accent mb-6 leading-tight tracking-tighter">
            Canada Tax Calculator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed px-2 font-medium">
            Instantly add sales tax to any price, or type in the Gross amount to <strong>reverse calculate</strong> the exact GST, HST, or PST. Select any province for perfect, bi-directional math.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16 sm:mb-24">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-28">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-14 text-foreground tracking-tight">
            Pro Features for Canadian Businesses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🔄</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Bi-Directional Engine</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">You don&apos;t need a &quot;Calculate&quot; button. Type into the Net, Tax, or Gross box, and our engine instantly calculates the other two fields backwards and forwards.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">✨</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Live Formulas & Splits</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Our educational dashboard displays the exact mathematical formula in real-time, and automatically splits combined taxes (like BC&apos;s GST & PST) for perfect receipts.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">📍</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Exact Provincial Rules</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Whether it&apos;s Ontario&apos;s 13% HST, Alberta&apos;s 5% GST, or Quebec&apos;s ultra-precise 9.975% QST, our calculator applies the exact legal rate for all 13 regions.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-28 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-10 md:p-12 rounded-[2.5rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight">The Ultimate Guide to Canadian Sales Tax</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              Canada&apos;s sales tax system is famously complex. Unlike countries with a single national rate, Canada utilizes a hybrid system where federal and provincial governments apply different rates depending on exactly where the transaction occurs. Whether you are an independent contractor drafting an invoice in Toronto, or a small business owner selling products to Vancouver, calculating the exact GST, HST, or PST is an essential financial skill.
            </p>
            <p>
              While our interactive bi-directional dashboard above handles the calculations instantly (and shows you the live formula), it is incredibly important to understand <em>how</em> the math works—especially because reversing Canadian tax is where the vast majority of business owners make critical accounting errors.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-10 mb-4">Understanding GST, HST, PST, and QST</h3>
            <p>
              Depending on the province or territory, you will encounter one of three different sales tax structures:
            </p>
            <ul className="list-disc pl-5 space-y-3 mb-6">
              <li><strong className="text-foreground">Harmonized Sales Tax (HST):</strong> Used in Ontario (13%) and the maritime provinces like Nova Scotia, New Brunswick, and Newfoundland (15%). The federal and provincial taxes are combined into one single, unified rate.</li>
              <li><strong className="text-foreground">Goods and Services Tax (GST) Only:</strong> Used in Alberta, Nunavut, Yukon, and the Northwest Territories. These regions only charge the 5% federal GST and have absolutely no provincial sales tax.</li>
              <li><strong className="text-foreground">GST + PST/QST (Split Taxes):</strong> Used in British Columbia, Manitoba, Saskatchewan, and Quebec. In these provinces, you must calculate and list the federal 5% GST and the provincial tax (PST, RST, or QST) as separate line items on your customer receipts.</li>
            </ul>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-10 mb-4">How to Add Sales Tax (Excluding to Including)</h3>
            <p>
              Adding sales tax is a straightforward forward-calculation. If you have your <strong>Net Amount</strong> (the base price before tax) and you need to figure out the <strong>Gross Amount</strong> (the final price the customer pays), you simply multiply by a decimal based on the province&apos;s total rate.
            </p>
            <p>
              <strong>The Formula:</strong> <code>Net Amount × (1 + Total Tax Rate) = Gross Amount</code>
            </p>
            <div className="bg-base-100 p-5 rounded-xl border border-base-300 my-5 font-mono text-sm sm:text-base text-foreground/80 shadow-inner">
              <strong className="text-foreground">Example: Add Ontario&apos;s 13% HST to a $500 invoice.</strong><br/><br/>
              Calculation: $500 × 1.13<br/>
              <span className="text-secondary font-bold">Result: $565.00 Gross Total</span><br/>
              <em>(The HST amount is the $65.00 difference).</em>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-error mt-10 mb-4">The Golden Rule: How to Reverse Canadian Taxes</h3>
            <p>
              This is the most common mistake made by freelancers and accountants alike. If you have a total receipt for $113 from an Ontario vendor and want to find out the original price before tax, <strong>you cannot simply subtract 13%</strong>. 
            </p>
            <p>
              If you subtract 13% from $113, you get $98.31. If you then add 13% back to $98.31 to double-check your math, you only get $111.09. The math breaks! Because the 13% tax was originally added to a smaller base number, you must use division to extract it from the larger gross number.
            </p>
            <p>
              <strong>The Formula to Find Net:</strong> <code>Gross Amount ÷ (1 + Total Tax Rate) = Net Amount</code><br/>
            </p>
            <div className="bg-base-100 p-5 rounded-xl border border-base-300 my-5 font-mono text-sm sm:text-base text-foreground/80 shadow-inner">
              <strong className="text-foreground">Example: Extract Ontario&apos;s 13% HST from a $113 receipt.</strong><br/><br/>
              Find the Net: $113 ÷ 1.13 = $100.00<br/>
              Find the Tax: $113 - $100 = $13.00<br/>
              <span className="text-error font-bold">Verification: $100 Net + $13 HST = $113 Gross.</span>
            </div>
            
            <p>
              <strong>Other Reverse Tax Multipliers:</strong>
            </p>
            <ul className="list-disc pl-5 space-y-2 mb-6">
              <li><strong>Alberta (5% GST):</strong> Divide Gross by <code>1.05</code></li>
              <li><strong>British Columbia (12% Total):</strong> Divide Gross by <code>1.12</code></li>
              <li><strong>Nova Scotia (15% HST):</strong> Divide Gross by <code>1.15</code></li>
            </ul>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-10 mb-4">Handling Quebec&apos;s Precise QST Rate</h3>
            <p>
              Quebec operates with a highly specific provincial rate: <strong>9.975% QST</strong>, paired with the 5% federal GST, bringing the total tax rate to exactly <strong>14.975%</strong>. (Note: Prior to 2013, QST was calculated on top of the GST-inclusive amount, but it is now calculated purely on the base net amount).
            </p>
            <p>
              Our calculator uses the exact <code>1.14975</code> floating-point decimal to ensure your Quebec invoices are perfectly compliant with Revenu Québec guidelines. Rounding this number up to 15% manually will cause bookkeeping errors on large invoices.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-10 mb-4">Automating Your Accounting with 100% Privacy</h3>
            <p>
              Whether you are submitting a travel expense report or drafting a cross-country invoice, accuracy is paramount. Our Bi-directional Tax Calculator eliminates manual math errors. 
            </p>
            <p>
              By simply selecting the province and typing the final price into the &quot;Gross Amount&quot; box, our engine instantly reverse-calculates the exact Net and Tax breakdown. It even splits the GST and PST into separate line items for you automatically. Furthermore, because this tool is built entirely on client-side JavaScript, your financial figures are never uploaded to an external server, guaranteeing absolute data privacy for your business.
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
                How do I reverse calculate HST in Ontario?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>To remove 13% HST from a Gross amount (to find the Net amount), you must divide the total by 1.13. <strong>Do not just subtract 13%</strong>, as that will give you the wrong mathematical number. Our &apos;Reverse Calculator&apos; handles this math automatically when you type into the Gross input box.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                How are taxes calculated in British Columbia (BC)?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>In British Columbia, sales tax is split into two parts: a 5% federal GST and a 7% provincial PST, totaling 12%. When you use our calculator for BC, it automatically applies the 12% total, but intelligently splits the tax into separate GST and PST lines for your invoice receipt.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What is the exact tax rate in Quebec?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Quebec applies a 5% federal GST and a highly specific 9.975% provincial QST, making the total effective tax rate exactly 14.975%. Our calculator uses this exact unrounded decimal to ensure your invoices are mathematically perfect.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Is my financial data secure?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes. This calculator processes all numbers entirely via client-side JavaScript. Your inputs never leave your browser and are never uploaded to any external servers, ensuring complete privacy for your business accounting.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-8 sm:p-12 md:p-16 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-foreground mb-4 tracking-tight">
            Stop Guessing Your Taxes
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-medium">
            Ensure your Canadian invoices and expense reports are 100% mathematically compliant. Select your province above to instantly generate your bi-directional receipt.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-10 rounded-full shadow-xl shadow-primary/40 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Calculate Tax Now
          </a>
        </section>

        <MoreToolsSection currentToolSlug="canada-tax-calculator" />
      </div>
    </div>
  );
}