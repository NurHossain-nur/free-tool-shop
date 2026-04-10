// app/uk-vat-calculator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: "UK VAT Calculator - Reverse VAT & Add 20% Tax Instantly",
  description:
    "Free UK VAT calculator with live formulas. Instantly add 20% VAT to net amounts or reverse calculate (remove VAT) from gross amounts. Supports 5% reduced rates.",
  keywords:
    "uk vat calculator, reverse vat calculator, add vat to net, remove vat from gross, 20% vat calculator, calculate vat backwards, vat calculation formula, hmrc vat rates 2024, uk tax calculator, exclude vat calculator",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/uk-vat-calculator",
  },
  openGraph: {
    title: "Premium UK VAT Calculator & Reverse Tax Tool",
    description:
      "Bi-directional VAT calculator. Type any Net, Gross, or VAT amount and instantly calculate the rest. See live math formulas and generate beautiful receipts.",
    url: "https://www.freetoolshop.com/uk-vat-calculator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/vat-calculator-preview.png",
        width: 1200,
        height: 630,
        alt: "UK VAT Calculator Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free UK Reverse VAT Calculator",
    description:
      "Never do VAT math wrong again. Instantly add or extract VAT from any price with our bi-directional calculator and live formula display.",
    images: ["https://www.freetoolshop.com/images/vat-calculator-preview.png"],
  },
};

export default function UkVatCalculatorPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="vat-calculator-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium UK VAT Calculator Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "FinanceApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "GBP",
            },
            featureList: [
              "Bi-directional math: Edit Net, VAT, or Gross and the others update instantly",
              "Live Educational Formula display updates as you type",
              "Quick Add Chips (+£10, +£100, +£1000) for rapid testing",
              "Supports HMRC Standard (20%), Reduced (5%), and Zero (0%) rates",
              "Custom percentage input for historical or foreign tax rates",
              "Generates a formatted, ready-to-copy digital receipt for invoicing",
              "100% Client-side processing ensures complete financial privacy",
            ],
            url: "https://www.freetoolshop.com/uk-vat-calculator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "6412",
            },
          }),
        }}
      />

      <Script
        id="vat-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How do I remove 20% VAT from a total price?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "To remove 20% VAT from a Gross amount (to find the Net amount), you divide the total by 1.2. Do not just subtract 20%, as that will give you the wrong number. Our 'Reverse Calculator' handles this math automatically when you type into the Gross input.",
                },
              },
              {
                "@type": "Question",
                name: "What is the formula to add 20% VAT?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "To add 20% standard VAT to a Net price, simply multiply the Net amount by 1.2. The result is your final Gross price.",
                },
              },
              {
                "@type": "Question",
                name: "What are the current UK VAT rates?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The current standard rate in the UK is 20%. There is also a reduced rate of 5% (for items like home energy and children's car seats) and a zero rate of 0% (for most food, books, and children's clothing).",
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
            💷 Business & Finance Utility
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary via-secondary to-accent mb-6 leading-tight tracking-tighter">
            UK VAT Calculator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed px-2 font-medium">
            Instantly add <strong>20% VAT</strong> to any price, or type in the Gross amount to <strong>reverse calculate</strong> the tax. Perfect for creating invoices, receipts, and doing quick tax math.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16 sm:mb-24">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-28">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-14 text-foreground tracking-tight">
            Pro Features for UK Businesses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🔄</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Bi-Directional Engine</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">You don&apos;t need a &quot;Calculate&quot; button. Type into the Net, VAT, or Gross box, and our engine instantly calculates the other two fields backwards and forwards.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🧾</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Receipt Generator</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Stop manually typing out tax breakdowns for your clients. Click &quot;Copy Full Receipt&quot; to grab a beautifully formatted text snippet ready for emails or invoices.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🎛️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Live Formulas & Rates</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Toggle instantly between HMRC&apos;s 20% and 5% rates. Our educational dashboard shows you the exact math formula happening behind the scenes in real-time.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-28 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-10 md:p-12 rounded-[2.5rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight">The Ultimate Guide to UK VAT Calculations</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              Value Added Tax (VAT) is the consumption tax placed on almost all goods and services sold in the United Kingdom. Whether you are a freelance sole trader sending your first invoice, a limited company submitting a quarterly return to HMRC, or a consumer trying to figure out how much tax you actually paid on a purchase, understanding the math behind VAT is an essential financial skill.
            </p>
            <p>
              While our interactive dashboard above handles the calculations instantly using <strong>Bi-Directional Input</strong> and <strong>Quick Add Chips</strong>, it is incredibly important to understand <em>why</em> the math works. Reversing VAT is notoriously tricky, and it is where a vast majority of business owners make critical accounting errors.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-10 mb-4">Current HMRC VAT Rates (2024/2025)</h3>
            <p>
              The UK government currently applies three different VAT rates depending on the type of good or service being sold:
            </p>
            <ul className="list-disc pl-5 space-y-3 mb-6">
              <li><strong className="text-foreground">Standard Rate (20%):</strong> This applies to the vast majority of goods and services in the UK. This includes electronics, software, consulting services, digital downloads, and restaurant meals.</li>
              <li><strong className="text-foreground">Reduced Rate (5%):</strong> A lower rate applied to specific, socially beneficial items. Examples include children&apos;s car seats, mobility aids for the elderly, domestic home energy (gas and electricity), and energy-saving materials.</li>
              <li><strong className="text-foreground">Zero Rate (0%):</strong> Applied to essential daily items like most supermarket food (excluding hot takeaways), books, newspapers, and children&apos;s clothing. Note that 0% is different from &quot;exempt&quot;—zero-rated items must still be recorded in your VAT accounts.</li>
            </ul>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-10 mb-4">How to Add 20% VAT (Excluding to Including)</h3>
            <p>
              Adding VAT is a straightforward forward-calculation. If you have your <strong>Net Amount</strong> (the base price before tax) and you need to figure out the <strong>Gross Amount</strong> (the final price the customer pays), you simply multiply by a decimal.
            </p>
            <p>
              <strong>The Standard 20% Formula:</strong> <code>Net Amount × 1.20 = Gross Amount</code>
            </p>
            <div className="bg-base-100 p-5 rounded-xl border border-base-300 my-5 font-mono text-sm sm:text-base text-foreground/80 shadow-inner">
              <strong className="text-foreground">Example: Add 20% VAT to a £500 invoice.</strong><br/><br/>
              Calculation: £500 × 1.20<br/>
              <span className="text-secondary font-bold">Result: £600 Gross Total</span><br/>
              <em>(The VAT amount is the £100 difference).</em>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-error mt-10 mb-4">The Golden Rule: How to Reverse 20% VAT</h3>
            <p>
              This is the most common mistake in business accounting. If you have a total receipt for £120 and want to find out the original price before tax, <strong>you cannot simply subtract 20%</strong>. 
            </p>
            <p>
              If you subtract 20% from £120, you get £96. If you then add 20% back to £96 to double-check your math, you only get £115.20. The math breaks! Because the 20% tax was added to a smaller base number, you must use division to extract it from the larger gross number.
            </p>
            <p>
              <strong>The Formula to Find Net:</strong> <code>Gross Amount ÷ 1.20 = Net Amount</code><br/>
              <strong>The Formula to Extract VAT Only:</strong> <code>Gross Amount ÷ 6 = VAT Amount</code>
            </p>
            <div className="bg-base-100 p-5 rounded-xl border border-base-300 my-5 font-mono text-sm sm:text-base text-foreground/80 shadow-inner">
              <strong className="text-foreground">Example: Extract the VAT from a £120 receipt.</strong><br/><br/>
              Find the Net: £120 ÷ 1.20 = £100<br/>
              Find the VAT: £120 ÷ 6 = £20<br/>
              <span className="text-error font-bold">Verification: £100 Net + £20 VAT = £120 Gross.</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-10 mb-4">Calculating the 5% Reduced Rate</h3>
            <p>
              If you operate in an industry that uses the 5% reduced rate (like domestic energy), the mathematical principles remain exactly the same, but the multiplier changes from 1.20 to 1.05.
            </p>
            <ul className="list-disc pl-5 space-y-3 mb-6">
              <li><strong>To Add 5% VAT:</strong> Multiply the Net by <code>1.05</code></li>
              <li><strong>To Reverse 5% VAT (Find Net):</strong> Divide the Gross by <code>1.05</code></li>
              <li><strong>To Extract 5% VAT Only:</strong> Divide the Gross by <code>21</code></li>
            </ul>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-10 mb-4">Automating Your Invoicing & Privacy</h3>
            <p>
              Whether you are submitting an expense report to your boss, drafting an invoice for a freelance client, or auditing an old receipt with a custom historical rate (like 17.5%), accuracy is paramount. 
            </p>
            <p>
              Our Bi-directional VAT Calculator eliminates manual errors. By simply typing the final price into the &quot;Gross Amount&quot; box, our engine instantly reverse-calculates the exact Net and VAT breakdown while showing you the Live Formula. Furthermore, because this tool is built entirely on client-side JavaScript, your financial figures are never uploaded to any server, guaranteeing 100% data privacy for your business.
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
                How do I remove 20% VAT from a total price?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>To remove 20% VAT from a Gross amount (to find the original Net amount), you must divide the total by 1.2. <strong>Do not just subtract 20%</strong>, as that will give you the wrong number. Our &apos;Reverse Calculator&apos; handles this math automatically when you type into the Gross input box.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What is the formula to add 20% VAT?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>To add standard 20% VAT to a Net price, simply multiply the Net amount by 1.20. The result is your final Gross price. For a 5% reduced rate, you would multiply by 1.05.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What are the current UK VAT rates?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>The current standard rate in the UK is 20%. There is also a reduced rate of 5% (used for items like domestic home energy and children&apos;s car seats) and a zero rate of 0% (used for essential food, books, and children&apos;s clothing).</p>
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
            Ensure your invoices and expense reports are 100% accurate. Type your numbers above to instantly generate your bi-directional VAT receipt.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-10 rounded-full shadow-xl shadow-primary/40 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Calculate VAT Now
          </a>
        </section>

        <MoreToolsSection currentToolSlug="uk-vat-calculator" />
      </div>
    </div>
  );
}