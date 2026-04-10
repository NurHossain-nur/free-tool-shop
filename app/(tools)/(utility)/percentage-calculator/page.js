// app/percentage-calculator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const metadata = {
  title: "Percentage Calculator - Find %, Tips, Taxes & Discounts",
  description:
    "Free premium percentage calculator. 5 interactive modes to calculate basic percentages, proportions, add sales tax/tips, and find shopping discounts instantly.",
  keywords:
    "percentage calculator, tip calculator online, sales tax calculator, discount calculator online, percentage difference calculator, percentage change calculator, percentage increase calculator, what is X percent of Y, reverse percentage calculator",
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/percentage-calculator",
  },
  openGraph: {
    title: "Free Premium Percentage Calculator & Formula Guide",
    description:
      "Solve any percentage problem instantly. Type your numbers to get the result, see the exact mathematical formula, and copy the answer in one click.",
    url: "https://www.freetoolshop.com/percentage-calculator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/percentage-calculator-preview.png",
        width: 1200,
        height: 630,
        alt: "Premium Percentage Calculator Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instant Premium Percentage Calculator",
    description:
      "Calculate percentages, tips, taxes, and discounts instantly. Features real-time visual formulas for students and professionals.",
    images: ["https://www.freetoolshop.com/images/percentage-calculator-preview.png"],
  },
};

export default function PercentageCalculatorPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="percentage-calculator-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Percentage Calculator Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "EducationalApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "5 Unique Modes: Basic %, Proportions, Difference, Increase (Tax/Tip), and Decrease (Discount)",
              "Visual Data Bars: Watch animated progress bars fill up as you type",
              "Calculate percentage change, difference, increase, and decrease",
              "Add or subtract percentages for sales tax, restaurant tips, and shopping discounts",
              "Real-time instant calculations with no submit buttons",
              "Dynamic step-by-step mathematical formula generation",
            ],
            url: "https://www.freetoolshop.com/percentage-calculator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "14250",
            },
          }),
        }}
      />

      <Script
        id="percentage-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How do I calculate a restaurant tip or sales tax?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Use the 'Add Tax or Tip (Increase)' calculator mode on our page. Enter your bill total, then enter the tip or tax percentage (e.g., 20%). The tool will instantly show you the exact tip amount and your final total.",
                },
              },
              {
                "@type": "Question",
                name: "How do I calculate a 20% discount on a price?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Use the 'Shopping Discount (Decrease)' calculator mode. Enter the original price, then enter the discount percentage (e.g., 20%). The calculator will show you exactly how much money you saved and the final sale price.",
                },
              },
              {
                "@type": "Question",
                name: "What is the formula for percentage increase or decrease?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Subtract the old value from the new value, divide that difference by the absolute value of the old number, and multiply by 100. The formula is: ((New - Old) / |Old|) * 100.",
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
            🔢 Free Math & Finance Utility
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent mb-6 leading-tight tracking-tight">
            Percentage Calculator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed px-2">
            Solve any percentage problem instantly. Features 5 distinct modes for finding basic proportions, adding restaurant tips, calculating shopping discounts, and finding percentage change.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16 sm:mb-24">
          <ClientWrapper />
        </div>

        {/* 5 Modes Highlights */}
        <section className="mb-20 sm:mb-28">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-14 text-foreground tracking-tight">
            5 Powerful Calculation Modes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1 transition-all duration-300">
              <div className="card-body p-6 sm:p-8 text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-2xl mb-4 shadow-sm">📊</div>
                <h3 className="card-title justify-center text-lg sm:text-xl font-bold text-foreground m-0">Basic Proportions</h3>
                <p className="text-foreground/70 text-sm mt-2 leading-relaxed">Find basic percentages and ratios instantly. The tool shows you the exact math formula step-by-step.</p>
              </div>
            </div>
            
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-lg hover:border-success/30 hover:-translate-y-1 transition-all duration-300">
              <div className="card-body p-6 sm:p-8 text-center">
                <div className="w-14 h-14 rounded-2xl bg-success/10 text-success mx-auto flex items-center justify-center text-2xl mb-4 shadow-sm">🧾</div>
                <h3 className="card-title justify-center text-lg sm:text-xl font-bold text-foreground m-0">Taxes & Tips</h3>
                <p className="text-foreground/70 text-sm mt-2 leading-relaxed">Use the <strong>&quot;Increase&quot;</strong> mode to effortlessly add a 20% tip to a restaurant bill or calculate the state sales tax on a purchase.</p>
              </div>
            </div>

            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-lg hover:border-accent/30 hover:-translate-y-1 transition-all duration-300">
              <div className="card-body p-6 sm:p-8 text-center">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center text-2xl mb-4 shadow-sm">🛍️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl font-bold text-foreground m-0">Shopping Discounts</h3>
                <p className="text-foreground/70 text-sm mt-2 leading-relaxed">Use the <strong>&quot;Decrease&quot;</strong> mode to calculate sale prices. It instantly reveals your total savings and the final price.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-28 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-10 md:p-12 rounded-[2.5rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight">The Ultimate Guide to Calculating Percentages</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              The word &quot;percent&quot; originates from the Latin phrase <em>per centum</em>, which literally translates to &quot;by a hundred.&quot; In mathematics, a percentage is simply a ratio or fraction expressed as a fraction of 100. Whether you are splitting a restaurant bill, calculating state sales tax, analyzing business profit margins, or checking how much you saved on a Black Friday deal, knowing how to confidently calculate percentages is an essential daily life skill.
            </p>
            <p>
              While our interactive calculator dashboard at the top of the page handles the heavy lifting instantly, it is incredibly helpful to understand the underlying math. Below is a comprehensive guide to the exact mathematical formulas used to solve the most common percentage problems.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-10 mb-4">1. How to Find the Percentage of a Number (Basic Proportion)</h3>
            <p>
              <strong>The Scenario:</strong> You need to figure out exactly what a specific percentage of a whole number is. For example, your doctor tells you to consume 15% of your 2,000 daily calories in protein. You need to know: <em>&quot;What is 15% of 2,000?&quot;</em>
            </p>
            <p>
              <strong>The Formula:</strong> <code>(Percentage / 100) × Total Value</code>
            </p>
            <div className="bg-base-100 p-5 rounded-xl border border-base-300 my-5 font-mono text-sm sm:text-base text-foreground/80 shadow-inner">
              <strong className="text-foreground">Example: Find 15% of 2,000.</strong><br/><br/>
              Step 1: Convert the percentage to a decimal by dividing by 100 (15 / 100 = 0.15)<br/>
              Step 2: Multiply that decimal by the total value (0.15 × 2,000)<br/>
              <span className="text-primary font-bold">Result: 300 calories</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-10 mb-4">2. Calculating Percentage Increase (Taxes and Tips)</h3>
            <p>
              <strong>The Scenario:</strong> You are at a restaurant and receive a bill for $85. You want to leave a generous 20% tip for excellent service. You need to know both the tip amount and the final total out of pocket. You can use our <strong>&quot;Add Tax or Tip&quot;</strong> mode for this.
            </p>
            <p>
              <strong>The Formula:</strong> <code>Original Value + (Original Value × (Increase % / 100))</code>
            </p>
            <div className="bg-base-100 p-5 rounded-xl border border-base-300 my-5 font-mono text-sm sm:text-base text-foreground/80 shadow-inner">
              <strong className="text-foreground">Example: Add a 20% tip to an $85 bill.</strong><br/><br/>
              Step 1: Find 20% of 85 (0.20 × 85 = $17.00 Tip)<br/>
              Step 2: Add the tip to the original bill ($85 + $17)<br/>
              <span className="text-secondary font-bold">Result: $102.00 Final Total</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-10 mb-4">3. Calculating Percentage Decrease (Shopping Discounts)</h3>
            <p>
              <strong>The Scenario:</strong> You are shopping for a new laptop. The original price is $1,200, but there is a special holiday sale offering 15% off. You want to know exactly how much money you are saving and what the final checkout price will be. Use our <strong>&quot;Shopping Discount&quot;</strong> mode for this exact problem.
            </p>
            <p>
              <strong>The Formula:</strong> <code>Original Price - (Original Price × (Discount % / 100))</code>
            </p>
            <div className="bg-base-100 p-5 rounded-xl border border-base-300 my-5 font-mono text-sm sm:text-base text-foreground/80 shadow-inner">
              <strong className="text-foreground">Example: Apply a 15% discount to $1,200.</strong><br/><br/>
              Step 1: Calculate the discount amount (0.15 × 1,200 = $180 Savings)<br/>
              Step 2: Subtract the savings from the original price ($1,200 - $180)<br/>
              <span className="text-accent font-bold">Result: $1,020 Final Sale Price</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-error mt-10 mb-4">4. How to Find Percentage Change (Difference)</h3>
            <p>
              <strong>The Scenario:</strong> You want to measure the relative growth, inflation, or decline between two numbers over time. For example, last year your rent was $1,500 per month. This year, your landlord raised it to $1,650. You want to know: <em>&quot;What was the percentage increase?&quot;</em>
            </p>
            <p>
              <strong>The Formula:</strong> <code>((New Value - Old Value) / |Old Value|) × 100</code>
            </p>
            <div className="bg-base-100 p-5 rounded-xl border border-base-300 my-5 font-mono text-sm sm:text-base text-foreground/80 shadow-inner">
              <strong className="text-foreground">Example: Change from 1,500 to 1,650.</strong><br/><br/>
              Step 1: Subtract old value from the new value (1,650 - 1,500) = +150 (The absolute difference)<br/>
              Step 2: Divide the difference by the original old value (150 / 1,500) = 0.10<br/>
              Step 3: Multiply by 100 to convert to a percentage format<br/>
              <span className="text-error font-bold">Result: 10% Increase</span>
            </div>
            <p className="text-sm italic mt-3 opacity-80 border-l-4 border-base-300 pl-4 py-1">
              * Note: If the final mathematical result is a negative number (e.g., your rent went down), it represents a percentage decrease rather than an increase.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-10 mb-4">5. The &quot;Reverse Percentage&quot; Problem</h3>
            <p>
              <strong>The Scenario:</strong> This is one of the trickiest math problems to solve mentally. You bought a shirt on clearance for $40, and the receipt says you saved 20%. You want to figure out what the original price of the shirt was before the discount was applied.
            </p>
            <p>
              <strong>The Formula:</strong> <code>Final Price / (1 - (Discount % / 100))</code>
            </p>
            <div className="bg-base-100 p-5 rounded-xl border border-base-300 my-5 font-mono text-sm sm:text-base text-foreground/80 shadow-inner">
              <strong className="text-foreground">Example: Find original price if $40 is after a 20% discount.</strong><br/><br/>
              Step 1: Convert the discount to a decimal (20 / 100 = 0.20)<br/>
              Step 2: Subtract that from 1 (1 - 0.20 = 0.80). This means $40 represents 80% of the total.<br/>
              Step 3: Divide the final price by this decimal (40 / 0.80)<br/>
              <span className="text-success font-bold">Result: $50 Original Price</span>
            </div>

            {/* Quick Reference Table for Featured Snippets */}
            <div className="my-10 bg-base-100 rounded-2xl border border-base-300 overflow-hidden shadow-sm">
              <div className="bg-base-200 p-4 border-b border-base-300">
                <h3 className="text-lg font-bold text-foreground m-0">Quick Reference: Fractions to Percentages</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="table w-full m-0 text-sm sm:text-base">
                  <thead>
                    <tr className="bg-base-100/50">
                      <th className="font-bold text-foreground py-3">Fraction</th>
                      <th className="font-bold text-foreground py-3">Decimal</th>
                      <th className="font-bold text-foreground py-3">Percentage</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-base-200 hover:bg-base-200/30"><td>1/2</td><td>0.50</td><td className="font-bold text-primary">50%</td></tr>
                    <tr className="border-b border-base-200 hover:bg-base-200/30"><td>1/3</td><td>0.333...</td><td className="font-bold text-primary">33.33%</td></tr>
                    <tr className="border-b border-base-200 hover:bg-base-200/30"><td>1/4</td><td>0.25</td><td className="font-bold text-primary">25%</td></tr>
                    <tr className="border-b border-base-200 hover:bg-base-200/30"><td>1/5</td><td>0.20</td><td className="font-bold text-primary">20%</td></tr>
                    <tr className="hover:bg-base-200/30"><td>1/10</td><td>0.10</td><td className="font-bold text-primary">10%</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </article>

        {/* Interactive FAQ Section */}
        <section className="mb-20 sm:mb-28 max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-foreground mb-10 sm:mb-14 tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3 sm:space-y-4">
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl">
              <input type="radio" name="faq-accordion" defaultChecked />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                How do I calculate a restaurant tip or sales tax?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Use the <strong>&quot;Add Tax or Tip (Increase)&quot;</strong> calculator mode on this page. Enter your bill total in the first box, and the tip/tax rate (like 20) in the second box. The tool will show you the exact tip amount (Added Amount) and the final total you need to pay.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Can this calculate negative percentages?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes. If you are using the <strong>Percentage Change (Difference)</strong> calculator to measure a drop from a higher number to a lower number (for example, a stock dropping from $100 to $80), the tool will automatically detect it and display a red &quot;Decrease&quot; badge alongside the percentage drop.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Why does the math formula say to multiply by 100?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>When you divide two numbers (like 15 / 100), the mathematical result is a decimal (0.15). Multiplying by 100 simply moves the decimal point two places to the right, converting the raw decimal format into a standard, readable percentage format (15%).</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-8 sm:p-12 md:p-16 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-sm">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mb-4 tracking-tight">
            Stop Guessing the Math
          </h2>
          <p className="text-base sm:text-lg text-foreground/80 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
            Whether you are balancing a budget, calculating sales tax, or doing algebra homework, bookmark this page to solve complex percentages visually in seconds.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-10 rounded-full shadow-xl shadow-primary/30 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Calculate Now
          </a>
        </section>

        <MoreToolsSection currentToolSlug="percentage-calculator" />
      </div>
    </div>
  );
}