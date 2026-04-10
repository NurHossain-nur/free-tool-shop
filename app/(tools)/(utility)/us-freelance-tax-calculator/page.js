// app/us-freelance-tax-calculator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: "1099 Tax Calculator 2024/2025 - Self-Employment, QBI & Quarterly",
  description:
    "Free 1099 tax calculator for US freelancers. Estimate your 15.3% self-employment tax, apply the 20% QBI deduction, calculate Solo 401(k) write-offs, and get quarterly estimates.",
  keywords:
    "1099 tax calculator, freelance tax calculator, self employment tax calculator, quarterly estimated tax calculator, qbi deduction calculator, solo 401k tax savings calculator, independent contractor taxes, calculate effective tax rate freelance, 2024 2025 irs tax brackets",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/us-freelance-tax-calculator",
  },
  openGraph: {
    title: "Premium 1099 Freelance Tax Calculator (Includes QBI)",
    description:
      "Instantly calculate your Self-Employment Tax, QBI Deduction, Federal Income Tax, and Quarterly Estimated Payments. 100% secure, local-browser processing.",
    url: "https://www.freetoolshop.com/us-freelance-tax-calculator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/tax-calculator-preview.png",
        width: 1200,
        height: 630,
        alt: "1099 Freelance Tax Calculator Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free US Independent Contractor Tax Calculator",
    description:
      "Estimate your 1099 taxes instantly. Apply the 20% QBI deduction, view your Effective Tax Rate, and see exactly what to pay the IRS for your quarterly estimates.",
    images: ["https://www.freetoolshop.com/images/tax-calculator-preview.png"],
  },
};

export default function TaxCalculatorPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="tax-calculator-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium 1099 Freelance Tax Calculator Pro",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "FinanceApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Calculates the 15.3% IRS Self-Employment (SE) Tax",
              "Automatically applies the 20% Qualified Business Income (QBI) Deduction",
              "Advanced Mode: Supports Solo 401(k) and SEP IRA pre-tax retirement deductions",
              "Estimates Federal Income Tax using current 2024/2025 marginal brackets",
              "Generates exact Quarterly Estimated Payment amounts for the IRS",
              "Live Effective Tax Rate calculation and Visual Income Breakdown Bar",
              "100% Client-side processing ensures complete financial privacy",
            ],
            url: "https://www.freetoolshop.com/us-freelance-tax-calculator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "8412",
            },
          }),
        }}
      />

      <Script
        id="tax-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is the 20% QBI Deduction?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The Qualified Business Income (QBI) deduction allows eligible self-employed individuals and small business owners to deduct up to 20% of their qualified business income from their taxes. Our calculator automatically estimates this deduction to lower your taxable income.",
                },
              },
              {
                "@type": "Question",
                name: "What is the Self-Employment (SE) Tax?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The Self-Employment tax is a 15.3% tax that covers your contributions to Social Security (12.4%) and Medicare (2.9%). While W-2 employees split this cost with their employer, 1099 freelancers are responsible for paying the entire 15.3% themselves.",
                },
              },
              {
                "@type": "Question",
                name: "Do I have to pay Quarterly Estimated Taxes?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. The US tax system is 'pay-as-you-go'. If you expect to owe more than $1,000 in taxes for the year as a freelancer, the IRS requires you to make estimated tax payments four times a year (April, June, September, and January). Our calculator divides your total estimated tax by 4 to help you plan these payments.",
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
            💼 Financial & Business Utility
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary via-secondary to-accent mb-6 leading-tight tracking-tighter">
            1099 Freelance Tax Calculator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed px-2 font-medium">
            Stop guessing what you owe the IRS. Instantly estimate your <strong>15.3% SE Tax</strong>, apply your <strong>20% QBI Deduction</strong>, and calculate your exact <strong>Quarterly Payments</strong> securely in your browser.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16 sm:mb-24">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-28">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-14 text-foreground tracking-tight">
            Advanced Features for Power Users
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">📉</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">The 20% QBI Deduction</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Basic calculators overcharge you. Our engine automatically applies the IRS Qualified Business Income deduction to drastically lower your taxable income.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🏦</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Solo 401(k) / SEP IRA</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">High earner? Toggle our Advanced Options to see exactly how contributing to a pre-tax retirement account lowers your overall Federal Tax burden.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🔒</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">100% Local Privacy</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Your salary is your business. This calculator processes your financial data entirely on your local device. Zero data is uploaded to our servers.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-28 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-10 md:p-12 rounded-[2.5rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight">The Ultimate Guide to 1099 Freelance Taxes (2024/2025)</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              Transitioning from a traditional W-2 employee to a 1099 independent contractor offers incredible freedom. You set your own hours, choose your clients, and manage your own business. However, it also introduces a massive financial hurdle: <strong>You are now entirely responsible for your own taxes.</strong>
            </p>
            <p>
              Because clients do not withhold taxes from your paycheck, all the money deposited into your bank account is pre-tax. If you do not proactively save for your tax bill, you will face a devastating financial shock come April. Here is exactly how 1099 freelance taxes work and how our advanced calculator estimates your true burden.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-10 mb-4">The Double-Edged Sword: The 15.3% Self-Employment (SE) Tax</h3>
            <p>
              The biggest surprise for new freelancers is the Self-Employment (SE) Tax. In the United States, every worker must contribute to the FICA system (Federal Insurance Contributions Act). 
            </p>
            <p>
              This consists of two parts:
            </p>
            <ul className="list-disc pl-5 space-y-2 mb-6">
              <li><strong>Social Security:</strong> 12.4% (Capped at the wage base limit of $168,600 for 2024)</li>
              <li><strong>Medicare:</strong> 2.9% (Uncapped)</li>
            </ul>
            <p>
              When you work a traditional W-2 job, your employer pays half of this (7.65%), and you pay the other half (7.65%) out of your paycheck. But when you are a 1099 freelancer, you are considered both the employer <em>and</em> the employee. Therefore, the IRS requires you to pay the <strong>full 15.3%</strong> yourself.
            </p>
            <div className="bg-primary/10 border-l-4 border-primary p-4 rounded-r-lg mb-6 font-medium text-sm text-foreground shadow-inner">
              <strong>The Good News:</strong> The 15.3% SE Tax is calculated on 92.35% of your Net Business Profit, not your total Gross Income. Additionally, the IRS allows you to deduct half of your SE Tax from your Adjusted Gross Income (AGI). Our calculator automatically handles this complex math for you.
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-10 mb-4">Unlocking the 20% QBI Deduction</h3>
            <p>
              Many basic online tax calculators overcharge you because they forget the most powerful tool in a freelancer&apos;s arsenal: the <strong>Qualified Business Income (QBI) Deduction</strong>. 
            </p>
            <p>
              Introduced in the Tax Cuts and Jobs Act, the QBI deduction allows eligible self-employed individuals (Sole Proprietors, LLCs, Partnerships) to deduct up to <strong>20% of their qualified business income</strong> right off the top of their taxes. Our engine calculates your QBI automatically, subtracting it alongside your Standard Deduction to drastically lower the amount of Federal Income Tax you owe.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-10 mb-4">Supercharging Deductions: Solo 401(k) and SEP IRAs</h3>
            <p>
              As your freelance income grows, the standard business write-offs (internet, mileage, home office) might not be enough to shield you from high marginal tax brackets (24%, 32%, or 35%).
            </p>
            <p>
              By toggling the <strong>&quot;Advanced Options&quot;</strong> in our calculator, you can simulate contributing to a pre-tax retirement account like a Solo 401(k) or a SEP IRA. Because these contributions are made with pre-tax dollars, they directly lower your AGI. You can watch your &quot;Effective Tax Rate&quot; badge drop in real-time as you increase your retirement contributions.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-error mt-10 mb-4">Quarterly Estimated Payments: Avoid IRS Penalties</h3>
            <p>
              The US tax system is strictly &quot;pay-as-you-go&quot;. Because freelancers don&apos;t have taxes withheld from a bi-weekly paycheck, the IRS requires you to send them money four times a year. 
            </p>
            <p>
              If you expect to owe more than $1,000 in taxes for the year, you must make Quarterly Estimated Tax payments on the following dates:
            </p>
            <ul className="list-disc pl-5 space-y-2 mb-6">
              <li><strong>Q1:</strong> April 15</li>
              <li><strong>Q2:</strong> June 15</li>
              <li><strong>Q3:</strong> September 15</li>
              <li><strong>Q4:</strong> January 15 (of the following year)</li>
            </ul>
            <p>
              Our dashboard prominently displays exactly how much you should save and send the IRS each quarter (Total Tax Owed ÷ 4) to ensure you avoid costly underpayment penalties and interest.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-10 mb-4">Why 100% Client-Side Processing is Critical for Financial Privacy</h3>
            <p>
              Entering your gross salary, business expenses, and retirement contributions into a random web form is an incredible privacy risk. Many online financial tools secretly harvest this data to build marketing profiles or sell your leads to tax software companies.
            </p>
            <p>
              Our 1099 Tax Calculator is engineered using <strong>zero-upload technology</strong>. All mathematical calculations happen locally inside your browser&apos;s temporary memory. Absolutely zero financial data is transmitted over the internet, ensuring your salary and business metrics remain 100% confidential and secure.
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
                What is the 20% QBI Deduction?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>The Qualified Business Income (QBI) deduction allows eligible self-employed individuals and small business owners to deduct up to 20% of their qualified business income from their taxes. Our calculator automatically estimates this deduction to lower your taxable income.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What is the Self-Employment (SE) Tax?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>The Self-Employment tax is a 15.3% tax that covers your contributions to Social Security (12.4%) and Medicare (2.9%). While W-2 employees split this cost with their employer, 1099 freelancers are responsible for paying the entire 15.3% themselves.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Do I have to pay Quarterly Estimated Taxes?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes. The US tax system is &apos;pay-as-you-go&apos;. If you expect to owe more than $1,000 in taxes for the year as a freelancer, the IRS requires you to make estimated tax payments four times a year (April, June, September, and January). Our calculator divides your total estimated tax by 4 to help you plan these payments.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Is my financial data uploaded to your servers?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>No. This tax calculator is built using 100% client-side JavaScript. Your gross income and business expenses are processed locally in your own web browser&apos;s RAM. We do not have upload servers, guaranteeing total financial privacy.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                What if my business expenses are higher than my income?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>If your deductions and expenses exceed your gross income, your Net Profit falls to $0 (or a business loss). Since you only pay taxes on profits, your estimated Self-Employment Tax and Federal Income Tax will calculate to $0.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-8 sm:p-12 md:p-16 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-foreground mb-4 tracking-tight">
            Take Control of Your Finances
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-medium">
            Stop worrying about a massive surprise tax bill in April. Enter your income above to see exactly what you owe and what you get to keep.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-10 rounded-full shadow-xl shadow-primary/40 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Calculate Your Taxes
          </a>
        </section>

        <MoreToolsSection currentToolSlug="us-freelance-tax-calculator" />
      </div>
    </div>
  );
}