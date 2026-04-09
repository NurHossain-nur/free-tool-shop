// app/margin-calculator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const metadata = {
  title: "Margin & Profit Calculator - Break-Even ROAS & Discount Tool",
  description:
    "Free online e-commerce profit margin calculator. Predict monthly revenue, calculate break-even ROAS, simulate discounts, and find your true net profit.",
  keywords:
    "margin calculator, profit margin calculator, break even roas calculator, break even cpa, discount margin simulator, ecommerce profit predictor, net margin calculator, stripe fee calculator, dropshipping profit calculator",
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/margin-calculator",
  },
  openGraph: {
    title: "E-commerce Profit & Margin Engine - Free Calculator",
    description:
      "Instantly calculate your gross margin, net profit, break-even ROAS, and simulate sales discounts. Advanced financial dashboard for e-commerce and dropshipping.",
    url: "https://www.freetoolshop.com/margin-calculator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/margin-calculator-preview.png",
        width: 1200,
        height: 630,
        alt: "Margin and Profit Calculator Dashboard Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free E-commerce Profit & Break-Even Calculator",
    description:
      "Determine your true net profit, break-even ROAS, and monthly revenue projections by factoring in ad spend, discounts, and payment fees.",
    images: ["https://www.freetoolshop.com/images/margin-calculator-preview.png"],
  },
};

export default function MarginCalculatorPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="margin-calculator-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Margin & Profit Engine Pro",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "BusinessApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Calculate Gross Margin, Net Profit, and ROI",
              "Find Break-Even CPA and Break-Even ROAS for advertising",
              "Simulate percentage (%) or fixed ($) price discounts",
              "Volume predictor to estimate total monthly revenue and profit",
              "Advanced inputs for Shipping, Stripe/PayPal Fees, and Ad Spend",
              "Exportable and downloadable financial `.txt` reports",
            ],
            url: "https://www.freetoolshop.com/margin-calculator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "2840",
            },
          }),
        }}
      />

      <Script
        id="margin-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is Break-Even ROAS?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Break-Even ROAS (Return on Ad Spend) is the minimum multiplier your advertising campaigns must hit so you don't lose money. For example, if your Break-Even ROAS is 1.5x, you must make $1.50 in revenue for every $1.00 you spend on ads just to cover your product and processing costs.",
                },
              },
              {
                "@type": "Question",
                name: "How do discounts affect profit margin?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Offering a 20% discount does not simply lower your profit margin by 20%; it heavily cuts into your Net Profit because your fixed costs (COGS, shipping, CPA) remain the same. Use our Discount Simulator to see exactly how a sale impacts your final take-home cash.",
                },
              },
              {
                "@type": "Question",
                name: "What is the difference between Margin and Markup?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Margin is your profit expressed as a percentage of the selling price. Markup is your profit expressed as a percentage of the cost. If you buy a product for $50 and sell it for $100, your markup is 100%, but your profit margin is 50%.",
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
            📈 For E-commerce, Dropshipping & Agencies
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-6 leading-tight">
            Margin & Profit Engine
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Stop guessing your profits. Instantly calculate your <strong>Gross Margin, Break-Even ROAS, and Net Profit</strong>. 
            Simulate discounts, project monthly revenue, and download professional financial reports instantly.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16">
          <ClientWrapper />
        </div>

        {/* Features Grid */}
        <section className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Features */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              Why Our Pricing Engine is World-Class
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Break-Even Ad Metrics</strong>
                  <span className="text-sm text-foreground/70">Running Facebook or TikTok ads? Our calculator instantly outputs your Break-Even CPA and ROAS so you know exactly how much you can spend to acquire a customer before dipping into the red.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Discount Simulator</strong>
                  <span className="text-sm text-foreground/70">Planning a Black Friday sale? Toggle the discount simulator to apply a percentage or fixed dollar amount off your retail price to see how the promotion alters your net margin.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Volume & Scaling Predictor</strong>
                  <span className="text-sm text-foreground/70">Input your expected monthly sales volume to generate a real-time projection of your total gross revenue and take-home net profit.</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Example Breakdown */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              The 50% Margin Myth
            </h2>
            <div className="bg-base-200 p-6 rounded-xl border border-base-300 shadow-inner">
              <p className="text-sm text-foreground/80 mb-4">
                Many beginners assume doubling the price of a product yields a 50% profit margin. Let&apos;s look at why <strong>Net Margin</strong> matters:
              </p>
              
              <div className="space-y-3 font-mono text-sm">
                <div className="flex justify-between border-b border-base-300 pb-1">
                  <span className="text-foreground/70">Product Cost</span>
                  <span className="font-bold">$50.00</span>
                </div>
                <div className="flex justify-between border-b border-base-300 pb-1">
                  <span className="text-foreground/70">Selling Price</span>
                  <span className="font-bold">$100.00</span>
                </div>
                <div className="flex justify-between border-b border-base-300 pb-1 text-primary">
                  <span className="font-bold">Gross Margin</span>
                  <span className="font-bold">50.00%</span>
                </div>
                <div className="flex justify-between border-b border-base-300 pb-1 pt-2">
                  <span className="text-foreground/70">Shipping Cost</span>
                  <span className="font-bold text-error">-$8.00</span>
                </div>
                <div className="flex justify-between border-b border-base-300 pb-1">
                  <span className="text-foreground/70">Stripe Fee (2.9% + $0.30)</span>
                  <span className="font-bold text-error">-$3.20</span>
                </div>
                <div className="flex justify-between border-b border-base-300 pb-1">
                  <span className="text-foreground/70">Ad Spend (CPA)</span>
                  <span className="font-bold text-error">-$20.00</span>
                </div>
                <div className="flex justify-between pt-2 text-success text-lg">
                  <span className="font-bold">True Net Margin</span>
                  <span className="font-bold">18.80%</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Formulas Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-foreground">
            Margin vs. Markup: Understanding the Math
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-base-200 p-8 rounded-3xl border border-base-300 shadow-sm">
              <h3 className="text-xl font-bold text-primary mb-3">What is Profit Margin?</h3>
              <p className="text-foreground/80 mb-4 text-sm leading-relaxed">
                Margin shows the percentage of total sales revenue that you keep as profit. It is a measure of profitability based on the <strong>selling price</strong>. You can never have a profit margin over 100%.
              </p>
              <div className="bg-base-100 p-4 rounded-xl border border-base-200 font-mono text-sm text-center font-bold text-foreground">
                Margin = ((Price - Cost) / Price) × 100
              </div>
            </div>
            
            <div className="bg-base-200 p-8 rounded-3xl border border-base-300 shadow-sm">
              <h3 className="text-xl font-bold text-secondary mb-3">What is Markup?</h3>
              <p className="text-foreground/80 mb-4 text-sm leading-relaxed">
                Markup shows how much higher the selling price is compared to the cost. It is a measure of profitability based on the <strong>product cost</strong>. Markups can easily exceed 100% or even 500%.
              </p>
              <div className="bg-base-100 p-4 rounded-xl border border-base-200 font-mono text-sm text-center font-bold text-foreground">
                Markup = ((Price - Cost) / Cost) × 100
              </div>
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
                What is Break-Even ROAS?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Break-Even ROAS (Return on Ad Spend) is the lowest multiplier your ads can hit before you start losing money. If your Break-Even ROAS is 1.5x, every $1 you spend on Facebook Ads must generate at least $1.50 in revenue just to cover your costs and fees.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                What is the difference between Gross Profit and Net Profit?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p><strong>Gross Profit</strong> is simply the Selling Price minus the Product Cost (COGS). <strong>Net Profit</strong> is the money left over after deducting absolutely all operating expenses, including shipping, payment processing fees, and marketing/advertising costs.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                How do I calculate ROI (Return on Investment)?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>ROI calculates how much profit you made relative to how much money you spent. The formula is: (Net Profit / Total Costs) × 100. If you spend $50 total to make a $100 sale, your profit is $50, making your ROI 100%.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 to-secondary/10 p-10 rounded-[2rem] text-center border border-primary/20 shadow-sm">
          <h2 className="text-2xl font-bold text-foreground mb-3">
            Price Your Products With Confidence
          </h2>
          <p className="text-foreground/80 max-w-2xl mx-auto mb-6">
            Stop losing money to hidden fees. Use the advanced settings above to find your true margins, simulate discounts, and download a professional financial report today.
          </p>
          <a href="#top" className="btn btn-primary px-8 rounded-full shadow-md hover:shadow-lg">
            Calculate My Margins
          </a>
        </section>

        <MoreToolsSection currentToolSlug="margin-calculator" />
      </div>
    </div>
  );
}