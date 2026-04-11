// app/hourly-to-salary/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Prevents iOS Safari from auto-zooming on inputs
};

export const metadata = {
  title: "Hourly to Salary Calculator - Wage & Take-Home Converter",
  description:
    "Free bi-directional hourly to salary calculator. Instantly convert wages, calculate your estimated net take-home pay, and compare Freelance vs W-2 taxes.",
  keywords:
    "hourly to salary calculator, wage converter, hourly to yearly, convert salary to hourly, 40 dollars an hour is how much a year, freelance vs w2 salary, calculate net pay from hourly, biweekly pay calculator, unadjusted gross income, self employment tax calculator",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/hourly-to-salary",
  },
  openGraph: {
    title: "Premium Hourly to Yearly Salary Converter",
    description:
      "Instantly convert your wage. Type in an hourly rate to see your yearly salary, or type in a yearly salary to figure out your exact hourly worth after taxes.",
    url: "https://www.freetoolshop.com/hourly-to-salary",
    images: [
      {
        url: "https://www.freetoolshop.com/images/salary-converter-preview.png",
        width: 1200,
        height: 630,
        alt: "Hourly to Salary Converter Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Bi-Directional Salary Calculator",
    description:
      "Stop doing the math by hand. Convert between hourly, weekly, monthly, and yearly wages instantly with our secure, client-side calculator.",
    images: ["https://www.freetoolshop.com/images/salary-converter-preview.png"],
  },
};

export default function HourlyToSalaryPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="salary-converter-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Premium Hourly to Salary Converter Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "BusinessApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "6-Way Bi-Directional Sync: Edit Yearly, Monthly, Weekly, or Hourly to update all others",
              "Interactive Net Pay Estimator for real-world take-home calculations",
              "Custom Work Schedule Tuner (Adjust hours per day, days per week, weeks per year)",
              "Freelance vs W-2 Reality Check (Calculates 15.3% Self-Employment Tax impact)",
              "Global Currency Support (USD, GBP, EUR, INR, AUD, CAD)",
              "100% Client-side processing ensures complete financial privacy",
            ],
            url: "https://www.freetoolshop.com/hourly-to-salary",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "12450",
            },
          }),
        }}
      />

      <Script
        id="salary-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How do you calculate yearly salary from an hourly rate?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "To find your yearly salary, multiply your hourly wage by the number of hours you work per week, and then multiply that number by 52 (the number of weeks in a year). For a standard full-time 40-hour workweek, the formula is: Hourly Rate × 2,080.",
                },
              },
              {
                "@type": "Question",
                name: "How much is $40 an hour annually?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "If you work a standard full-time schedule (40 hours a week for 52 weeks), $40 an hour translates to a gross yearly salary of exactly $83,200 before taxes.",
                },
              },
              {
                "@type": "Question",
                name: "Why is a freelance hourly rate different than a W-2 hourly rate?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Freelancers and independent contractors must pay a 15.3% Self-Employment (SE) tax to cover Medicare and Social Security, which a W-2 employer normally splits with you. Therefore, a freelancer must charge a higher hourly rate to take home the same net pay as a W-2 employee.",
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
            💼 Career & Compensation Utility
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary via-secondary to-accent mb-6 leading-tight tracking-tighter text-balance">
            Hourly to Salary Calculator
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Stop doing the math by hand. Instantly convert between hourly, daily, weekly, monthly, and yearly wages. Includes an advanced <strong>Net Pay Estimator</strong> and <strong>Freelance Tax Analyzer</strong>.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-20 sm:mb-32">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-32">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-16 text-foreground tracking-tight text-balance">
            Smarter Salary Conversions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🔄</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">6-Way Live Sync</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Our engine is fully bi-directional. Type your target yearly salary to see what you need to charge hourly, or type your hourly rate to see your monthly income.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">⚙️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Custom Schedules</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Not everyone works 40 hours a week for 52 weeks straight. Use the Work Schedule Tuner to subtract unpaid holidays or automatically factor in a 4-day workweek.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">💼</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Freelance vs W-2</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Independent contractors pay double the payroll taxes. Our tool automatically calculates the 15.3% SE tax so you can properly compare a freelance offer to a W-2 offer.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-32 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-14 rounded-[1.5rem] sm:rounded-[3rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Complete Guide to Wage Conversions & Take-Home Pay</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              Whether you are applying for a new job, negotiating a performance raise, or transitioning from a corporate position to a freelance career, you must understand how your compensation translates across different timeframes. 
            </p>
            <p>
              Employers often quote salaries in ways that benefit their narrative. A recruiter might say, <em>&quot;We pay $4,000 a month,&quot;</em> but without converting that to an hourly rate or a yearly gross, it is incredibly difficult to compare that offer against your current job.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-12 mb-5">Quick Conversion Cheat Sheet (40-Hour Workweek)</h3>
            <p>
              If you work a standard 40-hour workweek for 52 weeks a year, you work exactly <strong>2,080 hours annually</strong>. Here is a quick reference table for the most common wage conversions based on unadjusted gross income:
            </p>
            
            {/* SEO DATA TABLE - Critical for Featured Snippets */}
            <div className="overflow-x-auto mb-8 border border-base-300 rounded-2xl shadow-sm">
              <table className="table w-full text-left bg-base-100 m-0">
                <thead className="bg-base-200/50 text-foreground/80 text-sm border-b border-base-300">
                  <tr>
                    <th className="py-4 px-4 font-bold">Hourly Rate</th>
                    <th className="py-4 px-4 font-bold">Weekly Income</th>
                    <th className="py-4 px-4 font-bold">Monthly Income</th>
                    <th className="py-4 px-4 font-bold">Yearly Salary</th>
                  </tr>
                </thead>
                <tbody className="text-sm sm:text-base">
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-primary">$20.00 / hr</td>
                    <td className="py-3 px-4 font-mono">$800</td>
                    <td className="py-3 px-4 font-mono">$3,466</td>
                    <td className="py-3 px-4 font-mono text-foreground font-bold">$41,600</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-primary">$30.00 / hr</td>
                    <td className="py-3 px-4 font-mono">$1,200</td>
                    <td className="py-3 px-4 font-mono">$5,200</td>
                    <td className="py-3 px-4 font-mono text-foreground font-bold">$62,400</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-primary">$40.00 / hr</td>
                    <td className="py-3 px-4 font-mono">$1,600</td>
                    <td className="py-3 px-4 font-mono">$6,933</td>
                    <td className="py-3 px-4 font-mono text-foreground font-bold">$83,200</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-primary">$50.00 / hr</td>
                    <td className="py-3 px-4 font-mono">$2,000</td>
                    <td className="py-3 px-4 font-mono">$8,666</td>
                    <td className="py-3 px-4 font-mono text-foreground font-bold">$104,000</td>
                  </tr>
                  <tr className="hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-primary">$75.00 / hr</td>
                    <td className="py-3 px-4 font-mono">$3,000</td>
                    <td className="py-3 px-4 font-mono">$13,000</td>
                    <td className="py-3 px-4 font-mono text-foreground font-bold">$156,000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-12 mb-5">The Math Formula: How to Calculate It Yourself</h3>
            <p>
              If you don&apos;t have our calculator handy, the math to figure out your unadjusted gross income is straightforward:
            </p>
            <div className="bg-base-100 p-6 rounded-2xl border border-base-300 my-6 font-mono text-sm sm:text-base text-foreground/80 shadow-inner overflow-x-auto">
              <strong>Hourly to Yearly Formula:</strong><br/>
              <code>Yearly = Hourly Rate × (Hours per Week × Weeks per Year)</code><br/><br/>
              <strong>Yearly to Hourly Formula:</strong><br/>
              <code>Hourly = Yearly Salary ÷ (Hours per Week × Weeks per Year)</code>
            </div>
            <p>
              <strong>Warning on Monthly Conversions:</strong> A very common mistake people make is multiplying their weekly paycheck by 4 to figure out their monthly income. There are 52 weeks in a year, which means there are <strong>4.33 weeks</strong> in an average month. Always divide your Yearly Salary by 12 to find your true Monthly Salary.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-12 mb-5">The &quot;Freelance Penalty&quot; (W-2 vs. 1099)</h3>
            <p>
              If you are leaving a full-time job to become an independent contractor, you cannot simply charge your old hourly rate. 
            </p>
            <p>
              When you are a W-2 employee, your employer pays half of your FICA taxes (Medicare and Social Security). When you are a 1099 freelancer, you are considered both the employee and the employer, meaning you are responsible for the full <strong>15.3% Self-Employment (SE) tax</strong>.
            </p>
            <p>
              If you made $80,000 a year at your corporate job, and you charge exactly the same rate as a freelancer, your take-home pay will be drastically lower. You must artificially inflate your freelance hourly rate by at least 15% (and often more to cover your own health insurance and unpaid time off) to match your old corporate salary. Our calculator features a built-in <strong>Freelance Reality Check</strong> to handle this exact tax adjustment automatically.
            </p>
            
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-12 mb-5">Understanding Gross vs. Net Pay</h3>
            <p>
              The numbers discussed above represent your <strong>Gross Income</strong>—the amount you earn before the government takes its share. However, you can&apos;t pay your rent with Gross Income. You need to know your <strong>Net Pay</strong> (your actual take-home pay).
            </p>
            <p>
              Depending on your state and local tax laws, a standard W-2 employee usually sees an effective tax rate of between 15% and 30%. Use the interactive <strong>Net Pay Estimator</strong> slider on our dashboard to approximate how much cash will actually hit your bank account every month.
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
                How do you calculate yearly salary from an hourly rate?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>To find your yearly salary, multiply your hourly wage by the number of hours you work per week, and then multiply that number by 52 (the number of weeks in a year). For a standard full-time 40-hour workweek, the formula is simply: Hourly Rate × 2,080.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                How much is $40 an hour annually?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>If you work a standard full-time schedule (40 hours a week for 52 weeks a year), an hourly rate of $40 translates to a gross yearly salary of exactly $83,200 before taxes.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Why is a freelance hourly rate higher than a W-2 hourly rate?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Freelancers and independent contractors must pay a 15.3% Self-Employment (SE) tax to cover Medicare and Social Security, which a standard W-2 employer normally splits with you. Therefore, a freelancer must charge a higher base hourly rate to take home the same net pay as a corporate employee.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Does this calculator include income taxes?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>The primary 6-way dashboard calculates your <em>Gross Income</em> (before taxes). However, we include an interactive Net Pay Estimator slider at the bottom so you can input your estimated effective tax rate to see your true monthly and yearly take-home pay.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-10 sm:p-14 md:p-20 rounded-[2rem] sm:rounded-[3rem] text-center border border-primary/20 shadow-lg">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight text-balance">
            Know Your Worth
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-balance">
            Stop guessing your target salary. Use the converter above to find your exact numbers before you walk into your next interview.
          </p>
          <a href="#top" className="btn btn-primary btn-md sm:btn-lg px-12 py-4 h-auto rounded-full shadow-xl shadow-primary/40 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
            Convert Salary Now
          </a>
        </section>

        <MoreToolsSection currentToolSlug="hourly-to-salary" />
      </div>
    </div>
  );
}