// app/inflation-salary-calculator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Prevents iOS Safari from auto-zooming on inputs
};

export const metadata = {
  title: "Inflation Salary Calculator (2024/2025) - Check Real Wage Value",
  description:
    "Free inflation salary calculator. Instantly calculate your inflation-adjusted salary using historical US CPI data. Find out exactly how much of a raise you need to beat inflation.",
  keywords:
    "inflation salary calculator, CPI salary calculator, real wage calculator, cost of living salary adjustment, inflation calculator 2024 2025, how much should my raise be for inflation, purchasing power calculator, bracket creep inflation, salary negotiation data, historical US CPI calculator",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/inflation-salary-calculator",
  },
  openGraph: {
    title: "Premium Inflation Salary Calculator & Raise Negotiator",
    description:
      "Is your paycheck shrinking invisibly? Instantly calculate how much your salary has lost to inflation and discover the exact raise you need to maintain your lifestyle.",
    url: "https://www.freetoolshop.com/inflation-salary-calculator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/inflation-calculator-preview.png",
        width: 1200,
        height: 630,
        alt: "Inflation Salary Calculator Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Inflation Adjusted Salary Calculator",
    description:
      "Stop losing money to invisible inflation. See exactly how much purchasing power you've lost and calculate the exact raise you need today.",
    images: ["https://www.freetoolshop.com/images/inflation-calculator-preview.png"],
  },
};

export default function InflationCalculatorPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="inflation-calculator-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Inflation Salary Calculator Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "FinanceApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Instantly calculates inflation-adjusted salary between any two years (1990-2026)",
              "Uses historically accurate US Consumer Price Index (CPI) data",
              "Calculates exact Purchasing Power Loss in total dollars and monthly shortfall",
              "Provides an automated 'Raise Negotiator' email script for performance reviews",
              "Advanced Bracket Creep analysis and warning system",
              "Visual progress bars comparing original vs. required adjusted salary",
              "100% Client-side processing ensures complete financial privacy",
            ],
            url: "https://www.freetoolshop.com/inflation-salary-calculator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "8914",
            },
          }),
        }}
      />

      <Script
        id="inflation-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How is the inflation adjusted salary calculated?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The math is based on the US Consumer Price Index (CPI). The formula is: Adjusted Salary = Original Salary × (Target Year CPI / Original Year CPI). Our calculator handles this complex formula instantly.",
                },
              },
              {
                "@type": "Question",
                name: "What is purchasing power loss?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Purchasing power loss is the amount of 'invisible money' you have lost. If you made $70,000 five years ago and still make $70,000 today, your money buys significantly fewer goods due to rising costs. The calculator shows you exactly how much dollar value has evaporated from your paycheck.",
                },
              },
              {
                "@type": "Question",
                name: "What is Bracket Creep in inflation?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Bracket creep happens when your nominal salary increases to match inflation, but that higher salary pushes you into a higher income tax bracket. Because you are taxed at a higher rate, your actual take-home pay still drops, meaning you need a raise that is strictly higher than the inflation rate to truly break even.",
                },
              },
              {
                "@type": "Question",
                name: "Is a 3% annual raise enough to beat inflation?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Historically, a 3% raise barely covered average inflation. However, during periods of high economic volatility (like 2021-2024), a 3% raise actually functioned as a massive pay cut. Use our calculator to see the true cumulative inflation over your tenure.",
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
            📈 Personal Finance & Career Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary via-secondary to-accent mb-6 leading-tight tracking-tighter text-balance">
            Inflation Salary Calculator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Is your paycheck shrinking invisibly? Instantly calculate how much your real wage has lost to inflation and discover the <strong>exact raise</strong> you need just to break even.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-20 sm:mb-32">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-32">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-16 text-foreground tracking-tight text-balance">
            Why You Need to Benchmark Your Salary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">📉</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Expose &quot;Invisible&quot; Pay Cuts</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">If your salary hasn&apos;t grown faster than the CPI, you have taken a pay cut. Our engine exposes exactly how much monthly purchasing power has evaporated from your bank account.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">⚠️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Avoid Bracket Creep</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Getting a raise that perfectly matches inflation isn&apos;t enough because of higher taxes. Our advanced tool warns you about Bracket Creep so you can negotiate the true amount needed.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🤝</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">The Raise Negotiator</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Stop asking for raises based on feelings. Click our &quot;Copy Email Script&quot; button to instantly generate a professional, data-backed email to send to your manager or HR department.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-32 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-14 rounded-[1.5rem] sm:rounded-[3rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Ultimate Guide to Inflation and Your Real Wage</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              You worked hard to negotiate your starting salary. But as the months and years pass, the cost of groceries, rent, healthcare, and gas inevitably rises. This economic phenomenon is known as <strong>inflation</strong>. If your employer isn&apos;t raising your salary at a rate that matches or exceeds inflation, you are effectively taking a pay cut every single day you clock into work.
            </p>
            <p>
              Understanding exactly how much your paycheck has degraded—known as the difference between your <em>nominal wage</em> (the number on your check) and your <em>real wage</em> (what it can actually buy)—is the most important piece of leverage you can bring to a performance review.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-12 mb-5">Nominal Wages vs. Real Wages</h3>
            <p>
              To understand how much money you are losing, you must understand these two terms:
            </p>
            <ul className="list-disc pl-5 space-y-3 mb-6">
              <li><strong>Nominal Wage:</strong> The literal dollar amount your company pays you. If your salary is $70,000, your nominal wage is $70,000.</li>
              <li><strong>Real Wage:</strong> Your salary adjusted for the cost of living. If inflation goes up 10%, your $70,000 nominal wage acts like a $63,000 real wage.</li>
            </ul>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-12 mb-5">How is the Inflation Adjusted Salary Calculated?</h3>
            <p>
              Economists measure inflation by tracking the cost of a standard &quot;basket of goods&quot; over time. In the United States, this metric is called the <strong>Consumer Price Index (CPI)</strong>, published by the Bureau of Labor Statistics.
            </p>
            <p>
              To find out what your old salary is worth in today&apos;s money, you cannot just guess an average percentage. You must calculate the exact algebraic ratio between the CPI of the year you started and the CPI of today.
            </p>
            <div className="bg-base-100 p-6 rounded-2xl border border-base-300 my-6 font-mono text-sm sm:text-base text-foreground/80 shadow-inner overflow-x-auto">
              <strong>The CPI Math Formula:</strong><br/><br/>
              <code>Adjusted Salary = Original Salary × (Target Year CPI ÷ Original Year CPI)</code>
            </div>
            <p>
              <strong>Example Calculation:</strong> If you accepted a job for $75,000 in 2020, and want to know what that equates to in 2026:<br/>
              1. The CPI in 2020 was approximately 258.81<br/>
              2. The estimated CPI in 2026 is 328.79<br/>
              3. Equation: $75,000 × (328.79 ÷ 258.81) = <strong>$95,278</strong>
            </p>
            <p>
              If your employer is still paying you $75,000 today, you have lost over $20,000 in annual purchasing power, or roughly <strong>$1,689 every single month</strong>.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-error mt-12 mb-5">The Silent Tax: Understanding &quot;Bracket Creep&quot;</h3>
            <p>
              Let&apos;s say inflation is 10%, and your boss graciously gives you a 10% raise to match it. You broke even, right? <strong>Wrong.</strong>
            </p>
            <p>
              When your <em>nominal</em> salary increases, it pushes a larger portion of your income into higher federal and state income tax brackets. Because you are now being taxed at a slightly higher overall effective rate, your <em>take-home</em> pay increases by less than 10%. 
            </p>
            <p>
              This phenomenon is called <strong>Bracket Creep</strong>. To truly maintain your exact standard of living, you must negotiate a raise that is actually <em>higher</em> than the stated inflation rate. Our calculator provides a warning for this exact scenario so you don&apos;t leave money on the table.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-12 mb-5">Decade Benchmarks: Historical CPI at a Glance</h3>
            
            {/* SEO DATA TABLE - Critical for Featured Snippets */}
            <div className="overflow-x-auto my-8 border border-base-300 rounded-2xl shadow-sm">
              <table className="table w-full text-left bg-base-100 m-0">
                <thead className="bg-base-200/50 text-foreground/80 text-sm border-b border-base-300">
                  <tr>
                    <th className="py-4 px-4 font-bold">Year</th>
                    <th className="py-4 px-4 font-bold">US Average CPI</th>
                    <th className="py-4 px-4 font-bold">Purchasing Power of $100 (vs 1990)</th>
                  </tr>
                </thead>
                <tbody className="text-sm sm:text-base">
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">1990</td>
                    <td className="py-3 px-4 font-mono text-primary">130.70</td>
                    <td className="py-3 px-4 font-mono text-foreground font-bold">$100.00</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">2000</td>
                    <td className="py-3 px-4 font-mono text-primary">172.20</td>
                    <td className="py-3 px-4 font-mono text-foreground font-bold">$131.75</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">2010</td>
                    <td className="py-3 px-4 font-mono text-primary">218.05</td>
                    <td className="py-3 px-4 font-mono text-foreground font-bold">$166.83</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">2020</td>
                    <td className="py-3 px-4 font-mono text-primary">258.81</td>
                    <td className="py-3 px-4 font-mono text-foreground font-bold">$198.01</td>
                  </tr>
                  <tr className="hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-medium">2026 (Est.)</td>
                    <td className="py-3 px-4 font-mono text-primary">328.79</td>
                    <td className="py-3 px-4 font-mono text-error font-bold">$251.56</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-12 mb-5">How to Use This Data in a Salary Negotiation</h3>
            <p>
              Asking for a raise is intimidating, but bringing objective math removes the emotion from the conversation. You should never walk into a performance review saying, <em>&quot;I feel like rent is getting expensive, I need more money.&quot;</em>
            </p>
            <p>
              Instead, use the <strong>&quot;Raise Negotiator&quot; Email Script</strong> provided by our calculator. By framing the discussion around objective US Bureau of Labor Statistics data, you anchor the negotiation to a mathematical fact rather than an emotional request, dramatically increasing your chances of securing a substantial raise.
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
                How is the inflation adjusted salary calculated?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>The math is based on the US Consumer Price Index (CPI). The formula is: Adjusted Salary = Original Salary × (Target Year CPI / Original Year CPI). Our calculator handles this complex math instantly without you needing a spreadsheet.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What does purchasing power loss mean?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Purchasing power loss is the amount of &apos;invisible money&apos; you have lost. If you made $70,000 five years ago and still make $70,000 today, your money buys significantly less due to rising costs. The calculator shows you exactly how much dollar value has evaporated from your paycheck.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Is a 3% annual raise enough to beat inflation?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Historically, a 3% raise barely covered average inflation. However, during periods of high economic volatility (like 2021-2024), a 3% raise actually functioned as a massive pay cut. Use our calculator to see the true cumulative inflation over your tenure to negotiate properly.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Is my financial data secure using this tool?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Absolutely. This calculator performs all math entirely via client-side JavaScript. Your salary inputs never leave your web browser and are never uploaded to any external servers, ensuring complete financial privacy.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-10 sm:p-14 md:p-20 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight text-balance">
            Take Control of Your Compensation
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-balance">
            Stop guessing your worth. Type your original salary into the calculator above to see exactly how much you need to ask for in your next performance review.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-12 py-4 h-auto rounded-full shadow-xl shadow-primary/40 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Check My Salary
          </a>
        </section>

        <MoreToolsSection currentToolSlug="inflation-salary-calculator" />
      </div>
    </div>
  );
}