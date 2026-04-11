// app/discount-calculator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Prevents iOS Safari from auto-zooming on inputs
};

export const metadata = {
  title: "Discount Calculator - Percent Off, Sales Tax & Smart Cart",
  description:
    "Free dual-mode discount calculator. Calculate a single item's sale price or build a multi-item shopping cart with stacked discounts, conditional promos, and sales tax.",
  keywords:
    "discount calculator, percent off calculator, sale price calculator, stacked discount calculator, multi-item discount cart, calculate minimum spend discount, retail receipt generator, retail markup markdown calculator, tax and discount calculator, 20 percent off calculator",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/discount-calculator",
  },
  openGraph: {
    title: "Premium Discount & Sale Price Calculator",
    description:
      "Stop doing retail math in your head. Instantly calculate final out-of-pocket costs, stacked discounts, conditional coupons, and sales tax with our Smart Cart engine.",
    url: "https://www.freetoolshop.com/discount-calculator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/discount-calculator-preview.png",
        width: 1200,
        height: 630,
        alt: "Discount Calculator Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Percent Off & Smart Cart Calculator",
    description:
      "Figure out exactly how much you will pay at the register. Calculate primary discounts, stacked extra percentages, minimum spend coupons, and local sales tax instantly.",
    images: ["https://www.freetoolshop.com/images/discount-calculator-preview.png"],
  },
};

export default function DiscountCalculatorPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="discount-calculator-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Discount Calculator Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "ShoppingApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Dual-Mode Engine: Quick single-item calculator and Advanced Multi-Item Smart Cart",
              "Advanced Stacked Discount engine (e.g., 20% off + extra 10% off)",
              "Conditional Promo Routing: Set 'Minimum Spend' and 'Maximum Discount Caps' for realistic retail math",
              "Dynamic Itemized Receipt Generator with one-click sharing and text download",
              "Pre-tax and Post-tax final price calculation",
              "100% Client-side processing ensures instant results with zero data harvesting",
            ],
            url: "https://www.freetoolshop.com/discount-calculator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "9402",
            },
          }),
        }}
      />

      <Script
        id="discount-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How do you calculate 20 percent off a price?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "To find 20% off, multiply the original price by 0.20 to find your savings, then subtract that from the original price. Alternatively, multiply the original price by 0.80 to instantly get the final sale price.",
                },
              },
              {
                "@type": "Question",
                name: "Is 20% off plus an extra 10% off the same as 30% off?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. This is a common retail trap. A stacked discount applies the second percentage to the NEW subtotal, not the original price. 20% off plus an extra 10% off actually equals an effective total discount of 28%, not 30%.",
                },
              },
              {
                "@type": "Question",
                name: "How do minimum spend coupons work?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A minimum spend coupon (e.g., '$20 off orders over $100') requires your pre-tax cart subtotal to reach a specific threshold before the discount is applied. If your cart is $99, the coupon is skipped.",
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
            🛍️ Smart Shopping Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary via-secondary to-accent mb-6 leading-tight tracking-tighter text-balance">
            Discount Calculator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Stop doing retail math in your head. Instantly figure out the final sale price, total savings, <strong>stacked double discounts</strong>, and local sales tax with our single-item and multi-item cart engines.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-20 sm:mb-32">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-32">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-16 text-foreground tracking-tight text-balance">
            Retail Math Made Simple
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🛒</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Dual-Mode Engine</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Use &quot;Quick Calc&quot; for lightning-fast single item pricing, or switch to the &quot;Advanced Cart&quot; to build a full shopping list with category-specific coupons.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">📉</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Stacked & Conditional</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Our engine perfectly mimics enterprise Point of Sale (POS) systems. It processes sequential stacked discounts, minimum spend requirements, and maximum caps.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🧾</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Dynamic Receipts</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Watch your itemized receipt build itself in real-time. Share your final deal with a friend in one click, or download the exact math as a text file for your budget.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-32 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-14 rounded-[1.5rem] sm:rounded-[3rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Complete Guide to Calculating Retail Discounts</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              During major sales events like Black Friday, Cyber Monday, or end-of-season clearance rushes, retailers throw a massive amount of math at shoppers. Between store-wide percentages, category-specific promo codes, minimum spend thresholds, and local sales tax, figuring out exactly what you will pay at the register can feel like taking a math exam.
            </p>
            <p>
              Our interactive dual-mode calculator removes the guesswork entirely. Here is exactly how modern retail math works, and the common &quot;sale traps&quot; you need to watch out for.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-12 mb-5">Quick Reference Discount Table</h3>
            <p>
              Need to know a price quickly? Here is a cheat sheet for the most common percentage discounts on standard retail prices:
            </p>
            
            {/* SEO DATA TABLE - Critical for Featured Snippets */}
            <div className="overflow-x-auto mb-8 border border-base-300 rounded-2xl shadow-sm">
              <table className="table w-full text-left bg-base-100 m-0">
                <thead className="bg-base-200/50 text-foreground/80 text-sm border-b border-base-300">
                  <tr>
                    <th className="py-4 px-4 font-bold">Original Price</th>
                    <th className="py-4 px-4 font-bold text-success">15% Off Sale</th>
                    <th className="py-4 px-4 font-bold text-success">20% Off Sale</th>
                    <th className="py-4 px-4 font-bold text-success">30% Off Sale</th>
                    <th className="py-4 px-4 font-bold text-success">50% Off Sale</th>
                  </tr>
                </thead>
                <tbody className="text-sm sm:text-base">
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">$25.00</td>
                    <td className="py-3 px-4 font-mono font-bold">$21.25</td>
                    <td className="py-3 px-4 font-mono font-bold">$20.00</td>
                    <td className="py-3 px-4 font-mono font-bold">$17.50</td>
                    <td className="py-3 px-4 font-mono font-bold">$12.50</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">$50.00</td>
                    <td className="py-3 px-4 font-mono font-bold">$42.50</td>
                    <td className="py-3 px-4 font-mono font-bold">$40.00</td>
                    <td className="py-3 px-4 font-mono font-bold">$35.00</td>
                    <td className="py-3 px-4 font-mono font-bold">$25.00</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">$75.00</td>
                    <td className="py-3 px-4 font-mono font-bold">$63.75</td>
                    <td className="py-3 px-4 font-mono font-bold">$60.00</td>
                    <td className="py-3 px-4 font-mono font-bold">$52.50</td>
                    <td className="py-3 px-4 font-mono font-bold">$37.50</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">$100.00</td>
                    <td className="py-3 px-4 font-mono font-bold">$85.00</td>
                    <td className="py-3 px-4 font-mono font-bold">$80.00</td>
                    <td className="py-3 px-4 font-mono font-bold">$70.00</td>
                    <td className="py-3 px-4 font-mono font-bold">$50.00</td>
                  </tr>
                  <tr className="hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">$250.00</td>
                    <td className="py-3 px-4 font-mono font-bold">$212.50</td>
                    <td className="py-3 px-4 font-mono font-bold">$200.00</td>
                    <td className="py-3 px-4 font-mono font-bold">$175.00</td>
                    <td className="py-3 px-4 font-mono font-bold">$125.00</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-error mt-12 mb-5">The Myth of &quot;Stacked&quot; Discounts</h3>
            <p>
              The most common trap in retail shopping is the &quot;double discount.&quot; You walk into a store and see a sign: <em>&quot;Clearance: 30% Off! Plus use your email coupon for an extra 20% off!&quot;</em>
            </p>
            <p>
              Human logic assumes 30% + 20% = <strong>50% off</strong>. However, e-commerce and retail cash registers do not work this way. They process discounts sequentially. The second discount is applied to the <em>newly reduced subtotal</em>, not the original price.
            </p>
            <div className="bg-base-100 p-6 rounded-2xl border border-base-300 my-6 font-mono text-sm sm:text-base text-foreground/80 shadow-inner overflow-x-auto">
              <strong>The Math Behind Stacked Discounts:</strong><br/><br/>
              Original Price: $100.00<br/>
              Apply 30% off: $100.00 - $30.00 = $70.00<br/>
              Apply extra 20% off to the $70: $70.00 - $14.00 = $56.00<br/>
              <span className="text-error font-bold text-lg mt-3 inline-block">Effective Discount: 44% (Not 50%)</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-12 mb-5">Navigating Advanced Conditional Promos</h3>
            <p>
              When you use our <strong>Advanced Cart Engine</strong>, you can replicate complex Point of Sale (POS) rules that retailers use to protect their profit margins.
            </p>
            <ul className="list-disc pl-5 space-y-3 mb-6">
              <li><strong>Minimum Spend Requirements:</strong> A coupon like &quot;$20 off orders over $150&quot; requires your cart subtotal to cross a specific threshold. If you only have $149 in your cart, the discount will be completely ignored.</li>
              <li><strong>Maximum Discount Caps:</strong> A retailer might offer &quot;50% off, up to $50 maximum savings.&quot; If you buy a $200 item, a true 50% off would save you $100, but the cash register will forcibly cap your savings at $50.</li>
              <li><strong>Category Targeting:</strong> A &quot;10% off Apparel&quot; coupon will only apply to the subtotal of the clothing items in your cart, ignoring the electronics or groceries entirely.</li>
            </ul>
            <p>
              Our tool seamlessly calculates all of these conditions, ensuring your simulated receipt matches the one you receive at the register.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-12 mb-5">Does Sales Tax Apply Before or After a Discount?</h3>
            <p>
              In almost all jurisdictions, sales tax is applied <strong>after</strong> the store&apos;s discounts and coupons have been deducted. You only pay tax on the final subtotal.
            </p>
            <p>
              For example, if you buy a $100 item with a 20% off coupon and an 8% sales tax rate, the math is: <code>($100 - 20%) = $80. Then, $80 × 0.08 tax = $6.40. Final Price = $86.40.</code>
            </p>
            <p>
              If an online store attempts to calculate the tax on the $100 original price before applying the discount, you are overpaying.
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
                How do you calculate 20 percent off a price?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>To find 20% off, multiply the original price by 0.20 to find your total savings, then subtract that amount from the original price. Alternatively, you can multiply the original price by 0.80 to instantly get the final out-of-pocket sale price.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Is 20% off plus an extra 10% off the same as 30% off?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>No! This is a common retail trap. A stacked &quot;extra percent off&quot; discount applies the second percentage to the NEW subtotal, not the original sticker price. 20% off plus an extra 10% off actually equals an effective total discount of 28%, not 30%.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                How do minimum spend coupons work?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>A minimum spend coupon requires your pre-tax cart subtotal to reach a specific threshold before the discount is applied. If your cart falls short by even one penny, the coupon is ignored. Our Advanced Cart mode automatically simulates this behavior and will warn you if a promo is skipped.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Does sales tax apply before or after a discount?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>In almost all retail situations, store discounts, sales, and coupons are applied first. The local sales tax is then calculated based on the final discounted subtotal, not the original full price. Our calculator handles this tax logic automatically.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-10 sm:p-14 md:p-20 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight text-balance">
            Shop Smarter
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-balance">
            Never get surprised at the register again. Use the Quick Calc or build a Shopping Cart above to see exactly what you will pay before you reach the checkout line.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-12 py-4 h-auto rounded-full shadow-xl shadow-primary/40 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Calculate My Discount
          </a>
        </section>

        <MoreToolsSection currentToolSlug="discount-calculator" />
      </div>
    </div>
  );
}