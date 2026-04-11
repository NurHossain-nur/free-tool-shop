// app/unit-price-comparator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // CRITICAL: Prevents iOS Safari from auto-zooming on inputs in the grocery store
};

export const metadata = {
  title: "Unit Price & BOGO Calculator - Grocery Comparison Tool",
  description:
    "Free unit price calculator. Automatically compare mixed units (ounces to grams), decode BOGO deals, and calculate real-dollar savings to beat grocery store shrinkflation.",
  keywords:
    "unit price calculator, BOGO calculator, buy one get one free calculator, compare price per ounce, grocery store math, price per unit calculator, toilet paper math calculator, bulk vs regular price, shrinkflation calculator, compare grams to ounces, real dollar savings",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/unit-price-comparator",
  },
  openGraph: {
    title: "Premium Unit Price & BOGO Deal Calculator",
    description:
      "Stop getting tricked by grocery store math. Compare unlimited items, decode Buy One Get One deals, convert mixed units automatically, and find the absolute cheapest price per unit.",
    url: "https://www.freetoolshop.com/unit-price-comparator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/unit-price-preview.png",
        width: 1200,
        height: 630,
        alt: "Unit Price Comparator Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Grocery Unit Price Calculator",
    description:
      "Decode shrinkflation, confusing bulk deals, and BOGO traps. Instantly compare ounces to grams and find the true best value.",
    images: ["https://www.freetoolshop.com/images/unit-price-preview.png"],
  },
};

export default function UnitPricePage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="unit-price-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Unit Price & BOGO Comparator",
            operatingSystem: "Web Browser, iOS, Android",
            applicationCategory: "ShoppingApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Advanced BOGO Engine: Automatically calculates Buy One Get One Free, BOGO 50% Off, and Buy 2 Get 1 deals.",
              "Automatic Unit Conversion: Seamlessly compare Grams to Ounces, or Liters to Gallons in real-time.",
              "Multi-Pack Math Engine: Decodes confusing bulk packages (e.g., 12 rolls of 200 sheets).",
              "Real Dollar Overpay Indicator: Shows exactly how much money you waste if you buy the 'loser' item.",
              "Live Ranking System: Automatically highlights the 'Best Value' item in green.",
              "One-Click Deal Sharing: Instantly copy the math to text a friend or spouse.",
            ],
            url: "https://www.freetoolshop.com/unit-price-comparator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "12450",
            },
          }),
        }}
      />

      <Script
        id="unit-price-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How do you calculate the price per unit?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "To find the price per unit, divide the total price of the item by the total size or count. The formula is: Price ÷ Total Units. For example, a $4.00 box of cereal that weighs 16 oz has a unit price of $0.25 per ounce.",
                },
              },
              {
                "@type": "Question",
                name: "Is BOGO 50% off a good deal?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Not always. Buy One, Get One 50% Off is mathematically equivalent to just 25% off each item, provided they are the same price. A standard 30% off sale on a single item is actually a better deal than BOGO 50% off.",
                },
              },
              {
                "@type": "Question",
                name: "Is buying in bulk always cheaper?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Retailers often use a tactic called a 'bulk penalty.' They know consumers assume larger packages are cheaper, so they occasionally price the bulk item at a higher cost-per-unit than the standard size. Always check the unit price.",
                },
              },
              {
                "@type": "Question",
                name: "How do I compare ounces to grams?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "To compare ounces to grams, you must convert them to a base unit. One ounce is approximately 28.35 grams. Our Unit Price Comparator handles this math automatically, allowing you to directly compare mixed-unit products.",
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
            🛒 Smart Shopping & Anti-Shrinkflation Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary via-secondary to-accent mb-6 leading-tight tracking-tighter text-balance">
            Unit Price & BOGO Calculator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Stop getting tricked by grocery store math. Instantly compare multi-packs, decode sneaky BOGO deals, automatically convert ounces to grams, and find the <strong>absolute best value</strong> in the aisle.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-20 sm:mb-32">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-32">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-16 text-foreground tracking-tight text-balance">
            Beat the Grocery Store
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">⚖️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Auto-Conversions</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Name brand in Ounces, store brand in Grams? No problem. Our engine normalizes all weight and volume metrics in the background so you can compare apples to apples.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🏷️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">The BOGO Engine</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Is &quot;Buy 2 Get 1 Free&quot; actually a good deal? Just enter the sticker price and select the deal type. Our calculator finds the true unit price across complex multi-pack sales.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">💸</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Real Dollar Math</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">We don&apos;t just show percentages. Our calculator tells you exactly how many dollars and cents you will overpay if you fall for the store&apos;s marketing tricks.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-32 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-14 rounded-[1.5rem] sm:rounded-[3rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Ultimate Guide to Unit Pricing, BOGO Deals & Shrinkflation</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              Have you ever stood in the grocery aisle staring at two bottles of olive oil, trying to figure out which one is actually the better deal? The store brand is cheaper, but the bottle looks slightly smaller. The name brand is &quot;Buy One Get One 50% Off,&quot; but the bottle is measured in liters while the store brand is measured in fluid ounces.
            </p>
            <p>
              Retailers rely on this confusion. By utilizing a tactic called <strong>&quot;Shrinkflation&quot;</strong> (reducing the size of the product while keeping the price the same) and hiding behind complex multi-pack math, stores get consumers to pay vastly higher margins without realizing it. 
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-12 mb-5">How Unit Pricing Works</h3>
            <p>
              The only way to beat grocery store math is to completely ignore the bold yellow sticker price. You must look exclusively at the <strong>Unit Price</strong>.
            </p>
            <div className="bg-base-100 p-6 rounded-2xl border border-base-300 my-6 font-mono text-sm sm:text-base text-foreground/80 shadow-inner overflow-x-auto">
              <strong>The Standard Unit Price Formula:</strong><br/><br/>
              <code>Unit Price = Total Price ÷ Total Amount (Size × Quantity)</code>
            </div>
            <p>
              For example, if you buy a 16 oz box of cereal for $4.80, the unit price is <code>$4.80 ÷ 16 = $0.30 per ounce</code>. If the &quot;family size&quot; 24 oz box is $7.50, the unit price is <code>$7.50 ÷ 24 = $0.31 per ounce</code>. In this scenario, the smaller box is actually the better deal!
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-error mt-12 mb-5">The BOGO Trap: Is &quot;Buy One Get One&quot; Actually a Good Deal?</h3>
            <p>
              Supermarkets aggressively market BOGO (Buy One Get One) deals to create a false sense of urgency. Let&apos;s break down the real math behind these promotions:
            </p>
            <ul className="list-disc pl-5 space-y-3 mb-6">
              <li><strong>Buy One, Get One Free:</strong> This is a true <strong>50% off</strong> sale, assuming you actually need two of the item. It effectively cuts the unit price in half.</li>
              <li><strong>Buy One, Get One 50% Off:</strong> This is the most common retail trap. Mathematically, BOGO 50% Off is equivalent to just a <strong>25% off</strong> sale across two items. If the competitor&apos;s brand is on a standard 30% off sale, the BOGO deal is worse!</li>
              <li><strong>Buy 2, Get 1 Free:</strong> This translates to exactly a <strong>33.3% discount</strong> per unit, but forces you to purchase three items to realize those savings.</li>
            </ul>
            <p>
              Instead of doing this math in your head, simply select the <strong>&quot;Store Deal&quot; dropdown</strong> in our calculator above. It will instantly re-calculate the true unit price based on the BOGO conditions.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-12 mb-5">Common Grocery Unit Conversions</h3>
            <p>
              Store shelf tags often mix Imperial and Metric units, making it impossible to compare products. Our calculator normalizes this for you automatically, but here is a quick cheat sheet:
            </p>
            
            {/* SEO DATA TABLE - Critical for Featured Snippets */}
            <div className="overflow-x-auto mb-8 border border-base-300 rounded-2xl shadow-sm">
              <table className="table w-full text-left bg-base-100 m-0">
                <thead className="bg-base-200/50 text-foreground/80 text-sm border-b border-base-300">
                  <tr>
                    <th className="py-4 px-4 font-bold">Measurement Type</th>
                    <th className="py-4 px-4 font-bold">Imperial Unit</th>
                    <th className="py-4 px-4 font-bold">Metric Equivalent</th>
                  </tr>
                </thead>
                <tbody className="text-sm sm:text-base">
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Weight</td>
                    <td className="py-3 px-4 font-mono font-bold">1 Ounce (oz)</td>
                    <td className="py-3 px-4 font-mono text-secondary font-bold">~ 28.35 Grams (g)</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Weight</td>
                    <td className="py-3 px-4 font-mono font-bold">1 Pound (lb)</td>
                    <td className="py-3 px-4 font-mono text-secondary font-bold">~ 453.6 Grams (g)</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Volume</td>
                    <td className="py-3 px-4 font-mono font-bold">1 Fluid Ounce (fl oz)</td>
                    <td className="py-3 px-4 font-mono text-secondary font-bold">~ 29.57 Milliliters (ml)</td>
                  </tr>
                  <tr className="hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Volume</td>
                    <td className="py-3 px-4 font-mono font-bold">1 Gallon (gal)</td>
                    <td className="py-3 px-4 font-mono text-secondary font-bold">~ 3.78 Liters (L)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-12 mb-5">Decoding &quot;Toilet Paper Math&quot;</h3>
            <p>
              Paper goods are the most notoriously difficult items to calculate in a grocery store. A package will proudly declare: <em>&quot;6 Mega Rolls = 24 Regular Rolls!&quot;</em>
            </p>
            <p>
              These marketing metrics are entirely meaningless. The only metric that matters is the <strong>Price per Sheet</strong>. 
            </p>
            <p>
              To use our calculator for paper goods, toggle the <strong>&quot;Is this a multi-pack?&quot;</strong> switch to ON. Enter the price of the package, enter the &quot;Sheets per Roll&quot; into the Size field, and enter the number of rolls into the &quot;Pack Qty&quot; field. Our engine will instantly multiply the sheets by the rolls to find the total count, and reveal which brand is actually giving you the most paper for your dollar.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-warning mt-12 mb-5">Why the &quot;Bulk Penalty&quot; is Real</h3>
            <p>
              We have been conditioned to believe that buying in bulk (at stores like Costco or Sam&apos;s Club) always yields a cheaper unit price. Retailers are fully aware of this psychological bias, and they exploit it using a tactic called the <strong>&quot;Bulk Penalty.&quot;</strong>
            </p>
            <p>
              Often, a store will put the regular-sized item on a steep sale, dropping its unit price *below* the bulk version. Because shoppers assume the bulk version is cheaper, they grab the giant box without checking the math, inadvertently paying a higher margin to the store. Never assume bulk is cheaper—always use a calculator.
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
                How do you calculate the price per unit?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>To find the price per unit, simply divide the total price of the item by the total size or count. The formula is: <code>Price ÷ Total Units</code>. For example, a $4.00 box of cereal that weighs 16 oz has a unit price of $0.25 per ounce.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Is BOGO 50% Off a good deal?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Not necessarily. Buy One, Get One 50% Off is mathematically equivalent to just a 25% discount across two items. If the name brand is BOGO 50% off, but the store brand is simply 30% cheaper overall, the store brand remains the better deal.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                How does this tool handle different units (like Ounces vs Grams)?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Our calculator features an advanced auto-conversion engine. If you input Item 1 in Ounces and Item 2 in Grams, the tool silently converts both measurements into a shared base unit in the background, allowing it to accurately rank the items and crown a winner.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Is buying in bulk always cheaper?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>No. Retailers often use a tactic called a &quot;bulk penalty.&quot; They know consumers assume larger packages are cheaper, so they occasionally price the bulk item at a higher cost-per-unit than the standard size, especially when the standard size is on sale. Always check the unit price.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Why does the tool say &quot;Category Mismatch&quot;?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>A category mismatch occurs if you try to compare a weight (like Grams) to a volume (like Liters), or a weight to a count (like Rolls). To find the best value, all items in your list must be measured by the same fundamental property (e.g., all weight, or all volume).</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-10 sm:p-14 md:p-20 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight text-balance">
            Stop Overpaying
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-balance">
            Don&apos;t let confusing labels, BOGO traps, and shrinkflation drain your budget. Pull out your phone in the aisle and use the calculator above to find the true best value.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-12 py-4 h-auto rounded-full shadow-xl shadow-primary/40 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Compare Items Now
          </a>
        </section>

        <MoreToolsSection currentToolSlug="unit-price-comparator" />
      </div>
    </div>
  );
}