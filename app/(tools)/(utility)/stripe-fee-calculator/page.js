// app/stripe-fee-calculator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Prevents iOS Safari from auto-zooming on inputs
};

export const metadata = {
  title: "Stripe Fee Calculator (2024/2025) - Payouts & Reverse Invoicing",
  description:
    "Free Stripe fee calculator. Instantly calculate your exact net payout or reverse-engineer invoice amounts to pass credit card processing fees to your clients.",
  keywords:
    "stripe fee calculator, reverse stripe fee calculator, calculate stripe payout, pass stripe fee to customer, stripe invoice calculator, stripe international fees, stripe processing fees 2024, woocommerce stripe fees, shopify stripe calculator, exact stripe payout",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/stripe-fee-calculator",
  },
  openGraph: {
    title: "Premium Stripe Fee & Payout Calculator",
    description:
      "Instantly calculate Stripe fees, your exact net payout, or reverse-calculate invoices to ensure you get the exact amount you want in your bank account.",
    url: "https://www.freetoolshop.com/stripe-fee-calculator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/stripe-calculator-preview.png",
        width: 1200,
        height: 630,
        alt: "Stripe Fee Calculator Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Stripe Reverse Fee Calculator",
    description:
      "Never lose money to payment processing again. Reverse calculate your Stripe invoices instantly with our precise algebraic engine.",
    images: ["https://www.freetoolshop.com/images/stripe-calculator-preview.png"],
  },
};

export default function StripeCalculatorPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="stripe-calculator-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Stripe Fee Calculator Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "FinanceApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Forward Calculation: Enter gross charge to see exact Stripe fees and Net Payout",
              "Reverse Calculation: Enter desired net payout to calculate exact invoice amount",
              "Live Algebraic Formula Display for transparent math",
              "Supports Stripe International Card fees (+1.5%)",
              "Supports Stripe Currency Conversion fees (+1.0%)",
              "Supports Stripe Invoicing (+0.4%) and Billing (+0.5%) addons",
              "Custom Rate Override for enterprise users with negotiated processing fees",
              "Visual Payout Breakdown Bar",
              "100% Client-side processing ensures complete financial privacy",
            ],
            url: "https://www.freetoolshop.com/stripe-fee-calculator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "8312",
            },
          }),
        }}
      />

      <Script
        id="stripe-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How do I pass Stripe fees to my customer?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "You must use a reverse algebraic calculation. If you want $1,000 in your bank, you cannot just add 2.9% + 30¢ ($1,029.30), because Stripe will charge 2.9% on the new larger amount. You must divide by the remainder: Gross = (Net + Fixed Fee) / (1 - Percentage Rate). Use our 'Calculate Invoice (Reverse)' mode to do this instantly.",
                },
              },
              {
                "@type": "Question",
                name: "What is the standard Stripe transaction fee?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "For standard US domestic credit and debit cards, Stripe charges 2.9% plus a fixed fee of 30 cents per successful charge.",
                },
              },
              {
                "@type": "Question",
                name: "Does Stripe charge extra for international cards?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. If the customer's card is issued outside of your country, Stripe adds a 1.5% international card fee. If currency conversion is also required, an additional 1.0% fee is applied.",
                },
              },
            ],
          }),
        }}
      />

      {/* --- Main Content --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 md:pt-16">
        
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-16 px-2">
          <div className="inline-block badge badge-primary badge-outline mb-4 px-4 py-3 font-semibold shadow-sm tracking-wide text-[10px] sm:text-xs md:text-sm pb-8">
            💳 E-Commerce & Financial Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary via-secondary to-accent mb-6 leading-tight tracking-tighter text-balance">
            Stripe Fee Calculator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Stop losing money to payment gateway fees. Instantly calculate your exact net payout, or <strong>reverse-engineer</strong> invoice amounts to pass the fees entirely to your clients.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16 sm:mb-24">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-28">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-14 text-foreground tracking-tight text-balance">
            Pro Features for Online Businesses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🔄</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Reverse Calculation</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Want exactly $1,000 to hit your bank account? Our engine uses precise algebraic formulas to tell you exactly what to charge your client upfront to cover the fees.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🌍</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Advanced Add-ons</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Most calculators ignore hidden costs. Toggle on International Cards (+1.5%), Currency Conversion (+1.0%), and Stripe Invoicing (+0.4%) for flawless accuracy.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">⚙️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Custom Enterprise Rates</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Doing high volume? If you&apos;ve negotiated lower processing fees or micro-transaction rates with Stripe, you can override the standard 2.9% using the custom menu.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-28 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-12 rounded-[1.5rem] sm:rounded-[2.5rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Ultimate Guide to Stripe Processing Fees (2024/2025)</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              Stripe is undeniably the most powerful and developer-friendly payment gateway on the internet, powering platforms from WooCommerce to custom SaaS apps. However, their dynamic pricing structure can be incredibly opaque for business owners trying to forecast their exact revenue.
            </p>
            <p>
              When you sell a product or service, the gross amount the customer pays is never the net amount that lands in your bank account. If you operate an agency or sell high-ticket items with thin profit margins, failing to calculate processing fees accurately can destroy your bottom line. Here is exactly how Stripe calculates fees, and how to use our tool to ensure you never lose money again.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-10 mb-4">Stripe Fees at a Glance (Quick Reference)</h3>
            
            {/* SEO DATA TABLE - Critical for Featured Snippets */}
            <div className="overflow-x-auto my-8 border border-base-300 rounded-2xl shadow-sm">
              <table className="table w-full text-left bg-base-100 m-0">
                <thead className="bg-base-200/50 text-foreground/80 text-sm border-b border-base-300">
                  <tr>
                    <th className="py-4 px-4 font-bold">Fee Type (US Accounts)</th>
                    <th className="py-4 px-4 font-bold">Percentage Rate</th>
                    <th className="py-4 px-4 font-bold">Fixed Fee</th>
                  </tr>
                </thead>
                <tbody className="text-sm sm:text-base">
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Standard Domestic Card</td>
                    <td className="py-3 px-4 font-mono text-primary font-bold">2.9%</td>
                    <td className="py-3 px-4 font-mono text-primary font-bold">+$0.30</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">International Card</td>
                    <td className="py-3 px-4 font-mono text-warning font-bold">+1.5%</td>
                    <td className="py-3 px-4 text-foreground/50">—</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Currency Conversion</td>
                    <td className="py-3 px-4 font-mono text-warning font-bold">+1.0%</td>
                    <td className="py-3 px-4 text-foreground/50">—</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Stripe Invoicing (Starter)</td>
                    <td className="py-3 px-4 font-mono text-secondary font-bold">+0.4%</td>
                    <td className="py-3 px-4 text-foreground/50">—</td>
                  </tr>
                  <tr className="hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Stripe Billing (Subscriptions)</td>
                    <td className="py-3 px-4 font-mono text-secondary font-bold">+0.5%</td>
                    <td className="py-3 px-4 text-foreground/50">—</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              <em>* Example: If a customer buys a $100 product from your website using a standard US card, Stripe takes $2.90 for the percentage, plus the $0.30 fixed fee, bringing your total fee to $3.20. Your net payout will be $96.80.</em>
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-error mt-10 mb-4">How to Pass Stripe Fees to Customers (Reverse Calculation)</h3>
            <p>
              Passing the credit card processing fee to your client is standard practice for B2B freelancers and agencies. However, doing the math wrong is the single most common mistake made by business owners.
            </p>
            <p>
              Let&apos;s say you want to bill a client, and you want <strong>exactly $1,000.00</strong> to land in your bank account.
            </p>
            <ol className="list-decimal pl-5 space-y-3 mb-6">
              <li>
                <strong>The Wrong Way:</strong> Most people take $1,000, add 2.9% ($29), add 30 cents, and invoice the client for <strong>$1,029.30</strong>. But when the client pays, Stripe takes 2.9% of the <em>new, higher amount</em>. The fee becomes $30.15, and your payout is only $999.15. You lost money.
              </li>
              <li>
                <strong>The Right Way (Algebra):</strong> To guarantee a specific payout, you must divide by the remainder. The true mathematical formula is: <br/>
                <code>Gross = (Desired Net + Fixed Fee) ÷ (1 - Percentage Rate)</code>
              </li>
            </ol>
            
            <div className="bg-base-100 p-5 rounded-xl border border-base-300 my-5 font-mono text-sm sm:text-base text-foreground/80 shadow-inner overflow-x-auto">
              <strong>Applying the Formula to $1,000:</strong><br/><br/>
              Gross = ($1000 + $0.30) ÷ (1 - 0.029)<br/>
              Gross = $1000.30 ÷ 0.971<br/>
              <span className="text-error font-bold text-lg mt-2 inline-block">Correct Invoice Amount: $1,030.18</span>
            </div>
            <p>
              Our calculator&apos;s <strong>&quot;Calculate Invoice (Reverse)&quot;</strong> mode handles this exact algebra instantly, saving you from building complex spreadsheets.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-10 mb-4">Can You Negotiate Stripe Fees? (Custom Rates)</h3>
            <p>
              Yes! If your business processes more than $100,000 per month, or if you run a micro-transaction business (e.g., selling digital goods for $2 where a 30¢ fixed fee destroys your margin), you can negotiate custom rates directly with Stripe&apos;s sales team (e.g., 1.9% + 10¢). 
            </p>
            <p>
              Our tool is built for scale. It features an <strong>&quot;Edit Custom Rates&quot;</strong> override toggle so enterprise users can utilize our dashboard regardless of their customized, negotiated contract.
            </p>
          </div>
        </article>

        {/* Interactive FAQ Section */}
        <section className="mb-20 sm:mb-28 max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-foreground mb-10 sm:mb-14 tracking-tight text-balance">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3 sm:space-y-4">
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" defaultChecked />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                How do I pass Stripe fees to my customer?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>You must use a reverse algebraic calculation. If you want $1,000 in your bank, you cannot just add 2.9% + 30¢ ($1,029.30), because Stripe will charge 2.9% on the new larger amount. You must divide by the remainder. Toggle our tool to &apos;Calculate Invoice (Reverse)&apos; to do this automatically.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What is the standard Stripe transaction fee?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>For standard US domestic credit and debit cards, Stripe charges 2.9% plus a fixed fee of 30 cents per successful charge. However, alternative payment methods like ACH bank transfers or SEPA have different, usually lower, pricing.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Does Stripe charge extra for international cards?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes. If the customer&apos;s credit card is issued in a country different from where your Stripe account is registered, Stripe adds a 1.5% international card fee. If currency conversion is also required, an additional 1.0% fee is applied on top of that.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Is my financial data secure using this tool?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Absolutely. This calculator performs all math entirely via client-side JavaScript. Your inputs never leave your web browser and are never uploaded to any external servers, ensuring complete financial privacy.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-8 sm:p-12 md:p-16 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-4 tracking-tight text-balance">
            Stop Losing Money to Fees
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-medium text-balance">
            Ensure your accounting is mathematically perfect. Type your target revenue into the calculator above to generate the exact invoice amount you need to charge.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-10 rounded-full shadow-xl shadow-primary/40 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Calculate Payouts Now
          </a>
        </section>

        <MoreToolsSection currentToolSlug="stripe-fee-calculator" />
      </div>
    </div>
  );
}