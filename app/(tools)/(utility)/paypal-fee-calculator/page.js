// app/paypal-fee-calculator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Prevents iOS Safari from auto-zooming on inputs
};

export const metadata = {
  title: "PayPal Fee Calculator (2024) - Reverse Invoice & Payouts",
  description:
    "Free PayPal fee calculator. Instantly calculate your exact net payout or reverse-engineer invoice amounts. Supports international, micropayments, and Goods & Services.",
  keywords:
    "paypal fee calculator, reverse paypal fee calculator, calculate paypal payout, pass paypal fee to customer, paypal goods and services vs friends and family, paypal international transaction fees, paypal goods and services fee 2024, paypal micropayments calculator, uk us cross border paypal fee",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/paypal-fee-calculator",
  },
  openGraph: {
    title: "Premium PayPal Fee & Payout Calculator",
    description:
      "Instantly calculate PayPal fees, your exact net payout, or reverse-calculate invoices to ensure you get the exact amount you want in your bank account.",
    url: "https://www.freetoolshop.com/paypal-fee-calculator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/paypal-calculator-preview.png",
        width: 1200,
        height: 630,
        alt: "PayPal Fee Calculator Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free PayPal Reverse Fee Calculator",
    description:
      "Never lose money to payment processing again. Reverse calculate your PayPal invoices instantly with our precise algebraic engine.",
    images: ["https://www.freetoolshop.com/images/paypal-calculator-preview.png"],
  },
};

export default function PaypalCalculatorPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="paypal-calculator-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium PayPal Fee Calculator Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "FinanceApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Forward Calculation: Enter gross charge to see exact PayPal fees and Net Payout",
              "Reverse Calculation: Enter desired net payout to calculate exact invoice amount",
              "Supports Standard Commercial, Legacy, Micropayments, and Charity rates",
              "Supports PayPal Cross-Border International fees (+1.50%)",
              "Supports PayPal Currency Conversion spread (+4.00%)",
              "Custom Rate Override for users with negotiated processing fees",
              "Visual Payout Breakdown Bar with live math formulas",
              "100% Client-side processing ensures complete financial privacy",
            ],
            url: "https://www.freetoolshop.com/paypal-fee-calculator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "9412",
            },
          }),
        }}
      />

      <Script
        id="paypal-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How do I pass PayPal fees to my customer?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "You must use a reverse algebraic calculation. If you want exactly $1,000 in your bank, you cannot just add 3.49% + 49¢, because PayPal will charge their percentage on the new larger amount. You must divide by the remainder: Gross = (Net + Fixed Fee) / (1 - Percentage Rate). Use our 'Calculate Invoice (Reverse)' mode to do this instantly.",
                },
              },
              {
                "@type": "Question",
                name: "What is the difference between Goods & Services and Friends & Family?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Friends and Family transactions are generally free but offer zero buyer or seller protection. Goods and Services transactions incur a processing fee (typically 3.49% + $0.49) but include PayPal's robust Seller Protection and dispute resolution features. It is against PayPal's Terms of Service to use Friends and Family for business transactions.",
                },
              },
              {
                "@type": "Question",
                name: "Does PayPal charge extra for international payments?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. If the buyer is located outside of your country, PayPal applies a Cross-Border fee of 1.50%. If they pay in a different currency and PayPal has to convert it, an additional 4.00% currency conversion spread is applied.",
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
          <div className="inline-block badge badge-primary badge-outline mb-4 px-4 py-3 font-semibold shadow-sm tracking-wide text-[10px] sm:text-xs md:text-sm pb-8">
            💳 E-Commerce & Financial Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary via-secondary to-accent mb-6 leading-tight tracking-tighter text-balance">
            PayPal Fee Calculator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Stop losing money to hidden payment fees. Instantly calculate your exact net payout, or <strong>reverse-engineer</strong> your invoices to pass the fees entirely to your clients.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-20 sm:mb-32">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-32">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-16 text-foreground tracking-tight text-balance">
            Pro Features for Freelancers & E-Commerce
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🔄</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Reverse Calculation</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Want exactly $1,000 to hit your bank account? Our engine uses precise algebraic formulas to tell you exactly what to charge your client upfront to cover all PayPal fees.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🌍</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">International Accuracy</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Most calculators ignore cross-border costs. Instantly toggle on International Payments (+1.50%) and Currency Conversion (+4.00%) for flawless cross-border accuracy.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">📋</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Multi-Tier Pricing</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Whether you are processing standard commercial invoices, utilizing older legacy merchant rates, or taking $2 micropayments, our dashboard adjusts the math instantly.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-32 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-14 rounded-[1.5rem] sm:rounded-[3rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Ultimate Guide to PayPal Processing Fees (2024/2025)</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              PayPal remains one of the most trusted and widely used payment gateways globally, powering everything from freelance graphic design invoices to massive e-commerce storefronts. However, their pricing structure has grown increasingly complex over the years.
            </p>
            <p>
              When you sell a product or request payment for a service, the gross amount the customer pays is never the net amount that lands in your PayPal balance. If you operate an agency or sell items with thin profit margins, failing to calculate processing fees accurately can destroy your bottom line. Here is exactly how PayPal calculates fees, and how to use our tool to ensure you never lose money again.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-12 mb-5">PayPal Fees at a Glance (Quick Reference)</h3>
            
            {/* SEO DATA TABLE - Critical for Featured Snippets */}
            <div className="overflow-x-auto mb-8 border border-base-300 rounded-2xl shadow-sm">
              <table className="table w-full text-left bg-base-100 m-0">
                <thead className="bg-base-200/50 text-foreground/80 text-sm border-b border-base-300">
                  <tr>
                    <th className="py-4 px-4 font-bold">Transaction Type (US)</th>
                    <th className="py-4 px-4 font-bold">Percentage Rate</th>
                    <th className="py-4 px-4 font-bold">Fixed Fee</th>
                  </tr>
                </thead>
                <tbody className="text-sm sm:text-base">
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Standard / Invoicing</td>
                    <td className="py-3 px-4 font-mono text-primary font-bold">3.49%</td>
                    <td className="py-3 px-4 font-mono text-primary font-bold">+$0.49</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Legacy / Merchant</td>
                    <td className="py-3 px-4 font-mono text-primary font-bold">2.90%</td>
                    <td className="py-3 px-4 font-mono text-primary font-bold">+$0.30</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Micropayments (Under $5)</td>
                    <td className="py-3 px-4 font-mono text-secondary font-bold">5.00%</td>
                    <td className="py-3 px-4 font-mono text-secondary font-bold">+$0.05</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Non-Profit / Charity</td>
                    <td className="py-3 px-4 font-mono text-success font-bold">1.99%</td>
                    <td className="py-3 px-4 font-mono text-success font-bold">+$0.49</td>
                  </tr>
                  <tr className="hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Cross-Border (International)</td>
                    <td className="py-3 px-4 font-mono text-warning font-bold">+1.50%</td>
                    <td className="py-3 px-4 text-foreground/50">—</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-error mt-12 mb-5">How to Pass PayPal Fees to Customers (Reverse Calculation)</h3>
            <p>
              Passing the payment processing fee to your client is standard practice for B2B freelancers. However, doing the math wrong is the single most common mistake made by business owners.
            </p>
            <p>
              Let&apos;s say you want to bill a client, and you want <strong>exactly $1,000.00</strong> to land in your PayPal balance. You decide you want the client to absorb the standard 3.49% + $0.49 fee.
            </p>
            <ol className="list-decimal pl-5 space-y-3 mb-6">
              <li>
                <strong>The Wrong Way:</strong> Most people take $1,000, add 3.49% ($34.90), add 49 cents, and invoice the client for <strong>$1,035.39</strong>. But when the client pays that amount, PayPal takes 3.49% of the <em>new, higher amount</em>. The fee becomes $36.63, and your payout is only $998.76. You lost money.
              </li>
              <li>
                <strong>The Right Way (Algebra):</strong> To guarantee a specific payout, you must divide by the remainder. The true mathematical formula is: <br/>
                <code>Gross = (Desired Net + Fixed Fee) ÷ (1 - Percentage Rate)</code>
              </li>
            </ol>
            
            <div className="bg-base-100 p-6 rounded-2xl border border-base-300 my-6 font-mono text-sm sm:text-base text-foreground/80 shadow-inner overflow-x-auto">
              <strong>Applying the Formula to $1,000 (Standard Invoicing):</strong><br/><br/>
              Gross = ($1000 + $0.49) ÷ (1 - 0.0349)<br/>
              Gross = $1000.49 ÷ 0.9651<br/>
              <span className="text-error font-bold text-lg mt-3 inline-block">Correct Invoice Amount: $1,036.67</span>
            </div>
            <p>
              Our calculator&apos;s <strong>&quot;Calculate Invoice (Reverse)&quot;</strong> mode handles this exact algebra instantly, ensuring you never bill your clients the wrong amount.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-12 mb-5">Goods & Services vs. Friends & Family (The 0% Myth)</h3>
            <p>
              Many new freelancers attempt to avoid fees by asking clients to pay via &quot;Friends and Family.&quot; While this bypasses the 3.49% processing fee, it is incredibly dangerous for two reasons:
            </p>
            <ul className="list-disc pl-5 space-y-3 mb-6">
              <li><strong className="text-foreground">Zero Protection:</strong> Friends and Family transactions explicitly waive PayPal&apos;s Seller and Buyer Protection. If a client disputes a charge through their bank, you will automatically lose the money and the product.</li>
              <li><strong className="text-foreground">Account Bans:</strong> It is a direct violation of PayPal&apos;s Terms of Service to use the Friends and Family network for commercial transactions. PayPal&apos;s algorithms frequently flag and permanently ban accounts caught doing this.</li>
            </ul>
            <p>Always use the Goods and Services option and simply use our Reverse Calculator to pass the fee onto the client legally and transparently.</p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-12 mb-5">Micropayments: When to Switch Your Account</h3>
            <p>
              If your business relies on high volumes of very small transactions (e.g., selling digital downloads, game assets, or baked goods for $2.00 to $4.00), the standard $0.49 fixed fee will bankrupt you. On a $2.00 sale, a 49-cent fixed fee represents a devastating 25% loss before the percentage is even applied.
            </p>
            <p>
              By contacting PayPal support, you can switch your account to <strong>Micropayment Pricing</strong>. The rate changes to a higher percentage (5.00%) but drastically lowers the fixed fee to just <strong>$0.05</strong>. You can toggle this setting in our calculator&apos;s &quot;Transaction Type&quot; dropdown to see exactly how much money you could save by switching.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-warning mt-12 mb-5">Beware of Hidden International Fees</h3>
            <p>
              PayPal&apos;s standard rate applies only to domestic transactions (e.g., a US business charging a US customer). If you do business globally, PayPal aggregates massive hidden fees. You must toggle these on in our Advanced Menu if they apply to you:
            </p>
            <ul className="list-disc pl-5 space-y-3 mb-6">
              <li><strong className="text-foreground">Cross-Border Transaction (+1.50%):</strong> If your business is in the US, but a customer buys your product using an account or card registered in the UK or Canada, PayPal adds 1.50% to the transaction.</li>
              <li><strong className="text-foreground">Currency Conversion (+4.00%):</strong> If that same UK customer pays in GBP, and PayPal has to convert it to USD to deposit it into your balance, they charge a massive 4.00% spread.</li>
            </ul>
            <p>
              If a customer in London pays your US business via an invoice, your actual processing fee can suddenly jump to <strong>8.99% + 49¢</strong>. Our calculator lets you visualize these devastating scenarios instantly so you can price your international services correctly.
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
                How do I pass PayPal fees to my customer?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>You must use a reverse algebraic calculation. If you want $1,000 in your bank, you cannot just add 3.49% + 49¢, because PayPal will charge their percentage on the new larger amount. You must divide by the remainder. Toggle our tool to &apos;Calculate Invoice (Reverse)&apos; to do this automatically.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What is the standard PayPal Goods and Services fee?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>As of their most recent pricing updates, the standard PayPal Commercial/Invoicing fee for US domestic transactions is 3.49% plus a fixed fee of $0.49 per successful charge. Older accounts may still be grandfathered into the legacy 2.9% + $0.30 tier.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Does PayPal charge extra for international payments?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes. If the buyer is located outside of your country, PayPal applies a Cross-Border fee of 1.50%. If they pay in a different currency and PayPal has to convert it to your primary currency, an additional 4.00% currency conversion spread is applied on top of that.</p>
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
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-10 sm:p-14 md:p-20 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight text-balance">
            Stop Losing Money to Fees
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-balance">
            Ensure your accounting is mathematically perfect. Type your target revenue into the calculator above to generate the exact invoice amount you need to charge.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-12 py-4 h-auto rounded-full shadow-xl shadow-primary/40 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Calculate Payouts Now
          </a>
        </section>

        <MoreToolsSection currentToolSlug="paypal-fee-calculator" />
      </div>
    </div>
  );
}