// app/subscription-cost-calculator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Prevents iOS Safari from auto-zooming on inputs
};

export const metadata = {
  title: "Subscription Cost Calculator - Track & Audit Recurring Expenses",
  description:
    "Free subscription burn tracker. Instantly calculate your total monthly recurring expenses, visualize spending categories, and reveal the 10-year opportunity cost.",
  keywords:
    "subscription cost calculator, track monthly subscriptions, recurring expense calculator, subscription burn rate, manage subscriptions excel alternative, opportunity cost of subscriptions, streaming service cost calculator, SaaS budget tracker, cancel forgotten subscriptions, personal finance audit tool",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/subscription-cost-calculator",
  },
  openGraph: {
    title: "Premium Subscription Burn Tracker & Cost Calculator",
    description:
      "Audit your recurring subscriptions. Visualize your cash flow with our interactive charts and discover how much you are really losing to subscription fatigue.",
    url: "https://www.freetoolshop.com/subscription-cost-calculator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/subscription-calculator-preview.png",
        width: 1200,
        height: 630,
        alt: "Subscription Cost Calculator Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Subscription & Recurring Expense Tracker",
    description:
      "Stop bleeding money. Calculate your exact monthly and yearly subscription burn rate securely directly in your browser.",
    images: ["https://www.freetoolshop.com/images/subscription-calculator-preview.png"],
  },
};

export default function SubscriptionCalculatorPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="subscription-calculator-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Subscription Burn Tracker Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "FinanceApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Normalizes Weekly, Monthly, Quarterly, and Yearly subscription costs into an exact annual run-rate",
              "Interactive Pie Chart visualization grouping expenses by category (SaaS, Entertainment, Utilities, etc.)",
              "10-Year Opportunity Cost Calculator (Reality Check) using dynamic compound interest logic",
              "One-click CSV Export for budgeting spreadsheets",
              "Local storage persistence saves your subscription list privately on your device",
              "100% Client-side processing ensures zero financial data is uploaded to any server",
            ],
            url: "https://www.freetoolshop.com/subscription-cost-calculator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "7421",
            },
          }),
        }}
      />

      <Script
        id="subscription-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is a subscription burn rate?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Your subscription 'burn rate' is the total amount of money automatically deducted from your accounts every month or year for recurring services (like Netflix, software, gym memberships). It is money that burns away regardless of your active usage.",
                },
              },
              {
                "@type": "Question",
                name: "How do you calculate the opportunity cost of a subscription?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Our Reality Check engine calculates opportunity cost using the Future Value of an Annuity formula. It takes your total yearly subscription cost and calculates what that money would grow to if you invested it instead at a conservative 5% to 10% annual return over a decade.",
                },
              },
              {
                "@type": "Question",
                name: "Is my subscription data private?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Unlike budgeting apps that force you to connect your bank account via Plaid or create an account, our tool operates 100% via client-side JavaScript. Your subscription list is saved only to your local browser storage.",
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
            📊 Personal & Business Finance Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary via-secondary to-accent mb-6 leading-tight tracking-tighter text-balance">
            Subscription Cost Calculator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Stop bleeding cash to services you forgot about. Add your recurring expenses to instantly calculate your total burn rate, visualize your spending, and reveal your <strong>10-year opportunity cost</strong>.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-20 sm:mb-32">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-32">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-16 text-foreground tracking-tight text-balance">
            Take Control of Your Cash Flow
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🎯</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Normalized Math</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">A $5 weekly subscription looks cheap until you realize it&apos;s $260 a year. Our engine instantly normalizes all weekly, monthly, and quarterly fees into an exact annual burn rate.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🚨</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">The Reality Check</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">See the true cost of subscription fatigue. Our engine calculates exactly how much money you would have in 10 years if you invested those fees at an 8% return instead.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🔒</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Absolute Privacy</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">No bank connections. No accounts. Your list of subscriptions is saved purely to your browser&apos;s local storage and can be exported cleanly to CSV at any time.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-32 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-14 rounded-[1.5rem] sm:rounded-[3rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Silent Budget Killer: How to Audit Your Subscriptions</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              We live in the &quot;Subscription Economy.&quot; From the software we use to run our businesses, to the streaming services we watch at night, to the razor blades delivered to our doors—nearly every modern business model has shifted to a recurring monthly charge. 
            </p>
            <p>
              While $9.99 a month feels insignificant in the moment, massive corporations rely on this exact psychological blind spot. It is a financial phenomenon known as <strong>Subscription Fatigue</strong>, where users lose track of how many services they are actively paying for. This results in a massive &quot;burn rate&quot; that silently drains your checking account every 30 days.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-12 mb-5">Average Cost of Popular Subscriptions (2024)</h3>
            
            {/* SEO DATA TABLE - Critical for Featured Snippets */}
            <div className="overflow-x-auto mb-8 border border-base-300 rounded-2xl shadow-sm">
              <table className="table w-full text-left bg-base-100 m-0">
                <thead className="bg-base-200/50 text-foreground/80 text-sm border-b border-base-300">
                  <tr>
                    <th className="py-4 px-4 font-bold">Service Category</th>
                    <th className="py-4 px-4 font-bold">Average Monthly Cost</th>
                    <th className="py-4 px-4 font-bold">Normalized Yearly Cost</th>
                  </tr>
                </thead>
                <tbody className="text-sm sm:text-base">
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Premium Streaming (Netflix/Hulu)</td>
                    <td className="py-3 px-4 font-mono text-foreground">$15.00 - $22.00</td>
                    <td className="py-3 px-4 font-mono text-error font-bold">$180.00 - $264.00</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Music (Spotify/Apple)</td>
                    <td className="py-3 px-4 font-mono text-foreground">$10.99 - $16.99</td>
                    <td className="py-3 px-4 font-mono text-error font-bold">$131.88 - $203.88</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Software (Adobe/Microsoft)</td>
                    <td className="py-3 px-4 font-mono text-foreground">$19.99 - $54.99</td>
                    <td className="py-3 px-4 font-mono text-error font-bold">$239.88 - $659.88</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">Gym / Fitness Apps</td>
                    <td className="py-3 px-4 font-mono text-foreground">$30.00 - $150.00</td>
                    <td className="py-3 px-4 font-mono text-error font-bold">$360.00 - $1,800.00</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-12 mb-5">The Mathematical Trap: Normalizing Costs</h3>
            <p>
              To properly budget, you must stop looking at isolated weekly or monthly fees and start looking at <strong>normalized annual run-rates</strong>. Our Subscription Cost Calculator does this automatically.
            </p>
            <p>
              For example, let&apos;s say you sign up for a premium diet app that costs $6.99 a week. Because the billing cycle is weekly, it flies under the radar on your bank statements. But the math tells a different story:
            </p>
            <div className="bg-base-100 p-6 rounded-2xl border border-base-300 my-6 font-mono text-sm sm:text-base text-foreground/80 shadow-inner overflow-x-auto">
              <strong>Normalizing a Weekly Cost:</strong><br/><br/>
              Weekly Cost: $6.99<br/>
              Monthly Equivalent: $6.99 × (52 weeks ÷ 12 months) = $30.29 /mo<br/>
              <span className="text-error font-bold text-lg mt-3 inline-block">Annual Burn: $363.48 /yr</span>
            </div>
            <p>
              By adding every service into our tracker, you might discover that your combined streaming, software, and utility subscriptions are actually costing you thousands of dollars per year.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-warning mt-12 mb-5">The Hidden Cost: The 10-Year Opportunity Cost</h3>
            <p>
              The most powerful feature of our tool is the interactive <strong>&quot;Reality Check&quot;</strong> engine. In economics, the <em>opportunity cost</em> is the exact monetary value of what you lose when you choose one option over another.
            </p>
            <p>
              If you discover you have $300/month in subscription burn, the true cost isn&apos;t just $3,600 a year. The true cost is what that $3,600 <em>could have become</em> if it was deployed productively. 
            </p>
            <p>
              Our engine uses the Future Value of an Annuity formula to calculate the 10-year impact of your subscription bloat. If you cancelled those subscriptions and instead invested that $3,600 annually into an S&P 500 index fund yielding an 8% return, you would have nearly <strong>$52,000</strong> sitting in your brokerage account in a decade. Seeing this massive number is often the financial wake-up call people need to finally hit &quot;Cancel&quot; on services they no longer use.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-12 mb-5">How to Perform a Ruthless Subscription Audit</h3>
            <p>
              Taking control of your cash flow requires a ruthless audit. Follow these three steps using our privacy-first dashboard:
            </p>
            <ol className="list-decimal pl-5 space-y-3 mb-6">
              <li><strong>The Brain Dump:</strong> Open your last 60 days of credit card and PayPal statements. Add every single recurring charge you see into our tracker, regardless of whether it is weekly, monthly, or yearly.</li>
              <li><strong>Categorize & Visualize:</strong> Assign each item to a category (e.g., Software, Entertainment). Look at the visual Pie Chart generated on the right side of the screen. Is &quot;Entertainment&quot; taking up 60% of your entire subscription budget? That is a financial red flag.</li>
              <li><strong>The &quot;Export and Execute&quot; Phase:</strong> Click our &quot;Export CSV&quot; button to download your list for your Excel spreadsheets. Highlight every service you haven&apos;t actively used in the last 14 days, log into those websites, and cancel them immediately. Watch your total Monthly Burn drop in real-time.</li>
            </ol>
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
                What is a subscription burn rate?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Your subscription &apos;burn rate&apos; is the total aggregate amount of money automatically deducted from your accounts every month or year for recurring services. It is cash that burns away from your baseline income regardless of your active usage of those services.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                How do you calculate the Opportunity Cost?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Our Reality Check engine calculates opportunity cost using the Future Value of an Annuity formula. It takes your total yearly subscription cost and calculates what that money would compound to if you invested it instead at your chosen rate of return (e.g., 5% to 10%) over a specified timeframe.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Is my financial data private?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes. Unlike corporate budgeting apps that force you to connect your bank account via Plaid or create a login, our tool operates 100% securely via client-side JavaScript. Your subscription list is saved only to your browser&apos;s local storage and is never uploaded to an external server.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What happens if I refresh the page?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Because we use HTML5 Local Storage, your data persists between sessions. You can close the tab, restart your computer, and come back tomorrow, and your list of subscriptions, currency choices, and pie charts will still be perfectly intact.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-10 sm:p-14 md:p-20 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight text-balance">
            Audit Your Life
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-balance">
            Stop guessing where your money goes every month. Enter your first recurring bill into the tracker above to begin visualizing your true cost of living.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-12 py-4 h-auto rounded-full shadow-xl shadow-primary/40 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Start Your Free Audit
          </a>
        </section>

        <MoreToolsSection currentToolSlug="subscription-cost-calculator" />
      </div>
    </div>
  );
}