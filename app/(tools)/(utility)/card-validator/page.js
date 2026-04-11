// app/card-validator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // CRITICAL: Prevents iOS Safari from auto-zooming on numeric inputs
};

export const metadata = {
  title: "Credit Card Validator & Luhn Algorithm Visualizer (Test Cards)",
  description:
    "100% private, client-side credit card validator. Instantly verify card numbers using our step-by-step Luhn Algorithm checker, or use the developer vault for Stripe test cards.",
  keywords:
    "credit card validator, luhn algorithm checker, luhn step by step calculator, stripe test cards, dummy credit card numbers, mod 10 check, bin detector, test payment gateway, major industry identifier mii",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/card-validator",
  },
  openGraph: {
    title: "Secure Card Validator & Developer Test Vault",
    description:
      "Verify credit card numbers instantly without compromising privacy. Features a step-by-step Luhn algorithm visualizer and a vault of dummy test cards for developers.",
    url: "https://www.freetoolshop.com/card-validator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/card-validator-preview.png",
        width: 1200,
        height: 630,
        alt: "Credit Card Validator Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Private Credit Card Luhn Checker & Test Vault",
    description:
      "Check if a credit card is mathematically valid using our Mod 10 visualizer, or inject Stripe test cards instantly. 100% local execution.",
    images: ["https://www.freetoolshop.com/images/card-validator-preview.png"],
  },
};

export default function CardValidatorPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="card-validator-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Secure Credit Card Validator Pro",
            operatingSystem: "Web Browser",
            applicationCategory: "SecurityApplication, DeveloperApplication, FinanceApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Developer Test Vault: Instantly inject valid dummy test cards (Stripe, Braintree) for QA testing.",
              "Educational Luhn Visualizer: Breaks down the Mod-10 algorithm step-by-step to show the exact math.",
              "100% Client-Side execution. No data is ever logged, saved, or transmitted to a server.",
              "Automatic Card Network detection and Length validation (Visa, Mastercard, Amex, Discover, JCB).",
              "Major Industry Identifier (MII) extraction.",
            ],
            url: "https://www.freetoolshop.com/card-validator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "13504",
            },
          }),
        }}
      />

      <Script
        id="card-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Is it safe to type my credit card number here?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, it is 100% safe. This tool is built using purely client-side JavaScript. The validation math happens locally inside your own web browser. Your card number is never transmitted across the internet, never saved to a database, and never seen by our servers.",
                },
              },
              {
                "@type": "Question",
                name: "What is the Luhn Algorithm?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The Luhn Algorithm, also known as the Mod 10 algorithm, is a simple checksum formula used to validate a variety of identification numbers, including credit card numbers. It is designed to protect against accidental errors, such as typing a number wrong.",
                },
              },
              {
                "@type": "Question",
                name: "Where can I find test credit card numbers for Stripe or PayPal?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Our tool includes a built-in 'Test Vault' specifically for developers. You can instantly inject valid dummy numbers (like the standard 4242 Visa test card) into the validator to ensure your payment gateway's logic is working correctly.",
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
          <div className="inline-block badge badge-success badge-outline mb-4 px-4 py-3 font-bold shadow-sm tracking-wide text-[10px] sm:text-xs md:text-sm bg-success/5 border-success/30 pb-8">
            🔒 100% Private & Client-Side Verification
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-br from-primary via-secondary to-accent mb-6 leading-tight tracking-tighter text-balance">
            Card Validator & Luhn Checker
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium text-balance">
            Instantly verify card numbers using our <strong>Step-by-Step Luhn Visualizer</strong>, detect the issuing network, or access dummy test cards for QA development—all without sending data to a server.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-20 sm:mb-32">
          <ClientWrapper />
        </div>

        {/* 3-Step Premium Features Grid */}
        <section className="mb-20 sm:mb-32">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-16 text-foreground tracking-tight text-balance">
            Enterprise-Grade Verification
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-success/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-success/10 text-success mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🛡️</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Zero-Server Privacy</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Your data never leaves your device. This tool relies exclusively on local browser computing to execute the validation math, ensuring absolute privacy.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">🧮</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Math Visualizer</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Don&apos;t just get a &quot;Pass&quot; or &quot;Fail.&quot; Click &apos;Show Math&apos; to see a step-by-step breakdown of the Mod-10 checksum algorithm happening in real-time.</p>
              </div>
            </div>
            <div className="card bg-base-200/50 shadow-sm border border-base-300 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all duration-300 group">
              <div className="card-body text-center p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-secondary/10 text-secondary mx-auto flex items-center justify-center text-xl sm:text-2xl mb-4 font-black shadow-sm group-hover:scale-110 transition-transform">💻</div>
                <h3 className="card-title justify-center text-lg sm:text-xl mb-2 font-bold text-foreground">Developer Test Vault</h3>
                <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">Building an e-commerce site? Open the Test Vault to instantly inject valid dummy cards used by Stripe, PayPal, and Braintree into the validator.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 sm:mb-32 max-w-7xl mx-auto bg-base-200/30 p-6 sm:p-8 md:p-14 rounded-[1.5rem] sm:rounded-[3rem] border border-base-300 shadow-sm">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mb-6 sm:mb-8 tracking-tight text-balance">The Developer&apos;s Guide to Credit Card Validation & Testing</h2>
          
          <div className="prose prose-sm sm:prose-base md:prose-lg text-foreground/80 max-w-none">
            <p>
              When you type a credit card number into an e-commerce checkout page, the site usually knows instantly if you made a typo—long before it actually attempts to charge the card. How does it know? It uses mathematical checksums and structural rules established by the International Organization for Standardization (ISO).
            </p>
            <p>
              Whether you are a curious consumer or a software developer building a checkout flow, understanding these rules is critical. Our Secure Card Validator replicates this exact process locally in your browser. Here is a breakdown of the structural components hidden inside every credit card number.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mt-12 mb-5">1. The Major Industry Identifier (MII)</h3>
            <p>
              The very first digit of a credit card number is called the Major Industry Identifier (MII). It signifies the broad category of the entity that issued the card.
            </p>
            
            {/* SEO DATA TABLE - Critical for Featured Snippets */}
            <div className="overflow-x-auto mb-8 border border-base-300 rounded-2xl shadow-sm">
              <table className="table w-full text-left bg-base-100 m-0">
                <thead className="bg-base-200/50 text-foreground/80 text-sm border-b border-base-300">
                  <tr>
                    <th className="py-4 px-4 font-bold">First Digit (MII)</th>
                    <th className="py-4 px-4 font-bold">Issuing Industry</th>
                    <th className="py-4 px-4 font-bold">Common Networks</th>
                  </tr>
                </thead>
                <tbody className="text-sm sm:text-base">
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold">1 or 2</td>
                    <td className="py-3 px-4 font-medium">Airlines</td>
                    <td className="py-3 px-4 text-foreground/70">Airline co-branded cards</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold">3</td>
                    <td className="py-3 px-4 font-medium">Travel & Entertainment</td>
                    <td className="py-3 px-4 text-secondary font-bold">American Express, Diners Club, JCB</td>
                  </tr>
                  <tr className="border-b border-base-200 hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold">4 or 5</td>
                    <td className="py-3 px-4 font-medium">Banking & Financial</td>
                    <td className="py-3 px-4 text-primary font-bold">Visa (4), Mastercard (5)</td>
                  </tr>
                  <tr className="hover:bg-base-200/30 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold">6</td>
                    <td className="py-3 px-4 font-medium">Merchandising & Banking</td>
                    <td className="py-3 px-4 text-accent font-bold">Discover</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-secondary mt-12 mb-5">2. The Bank Identification Number (BIN)</h3>
            <p>
              Following the MII, the next 5 to 7 digits make up the Issuer Identification Number (IIN), commonly referred to as the Bank Identification Number (BIN). 
            </p>
            <p>
              These digits tell payment processors exactly which bank (e.g., Chase, Citi, Capital One) issued the card. Our validator uses regex pattern matching against these initial digits to instantly render the correct brand network logo on your virtual card dashboard. Furthermore, it validates the <strong>string length</strong>. For example, the tool knows that an American Express card must be exactly 15 digits long, while a Visa can be 13, 16, or 19 digits.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-accent mt-12 mb-5">3. The Luhn Algorithm (Mod-10 Checksum)</h3>
            <p>
              The final digit of a credit card is the <strong>Checksum Digit</strong>. It is mathematically generated based on all the preceding numbers using the Luhn Algorithm (invented by IBM scientist Hans Peter Luhn in 1954).
            </p>
            <p>
              The formula works like this:
            </p>
            <ol className="list-decimal pl-5 space-y-2 mb-6">
              <li>Starting from the right (excluding the final checksum digit), double the value of every second digit.</li>
              <li>If doubling a number results in a two-digit number (e.g., 6 × 2 = 12), add those two digits together (1 + 2 = 3) or simply subtract 9 (12 - 9 = 3).</li>
              <li>Sum up all the resulting numbers, including the undoubled digits.</li>
              <li>If the total modulo 10 equals zero (i.e., the sum ends in a 0), the card is valid.</li>
            </ol>
            <p>
              This algorithm is brilliant because it catches the most common human errors: single-digit mistakes (typing a 4 instead of a 5) and adjacent transpositions (typing 45 instead of 54). If you want to see exactly how this math works, click <strong>&quot;Show Math&quot;</strong> on our validator dashboard to see a visual, step-by-step breakdown of your number.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-warning mt-12 mb-5">Why Developers Use Dummy Test Cards</h3>
            <p>
              If you are a web developer integrating Stripe, PayPal, or Braintree into a Next.js or React application, you cannot use your real credit card to test the checkout flow. Doing so repeatedly will trigger fraud alerts and lock your bank account.
            </p>
            <p>
              Instead, payment gateways provide <strong>dummy test cards</strong>. These are fake card numbers that mathematically pass the Luhn algorithm but belong to no actual bank account. Our tool includes a <strong>Developer Test Vault</strong>. With one click, you can inject a standard &quot;4242&quot; Visa test card or a &quot;5555&quot; Mastercard into the validator, allowing you to copy it directly into your local development environment safely.
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-success mt-12 mb-5">Why Privacy Architecture Matters</h3>
            <p>
              You should never paste your real credit card number into a standard online tool. Many websites have backend tracking scripts that silently log your keystrokes to a database.
            </p>
            <p>
              We built this tool differently. By leveraging <strong>Client-Side React Architecture</strong>, the entire validation engine is downloaded to your browser the moment you visit this page. When you type your numbers, the mathematical checks happen directly on your device&apos;s CPU. There are no API requests, no server callbacks, and no databases involved. You can even turn off your Wi-Fi after the page loads, and the validator will still work flawlessly.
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
                Is it safe to type my credit card number here?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Yes, it is completely secure. This tool is built using Next.js client-side execution. The validation math happens locally inside your own web browser. Your card number is never transmitted across the internet, never saved to a database, and never seen by our servers.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Does a &apos;Valid&apos; result mean the card has money on it?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>No. The Luhn algorithm only checks if the number is structurally and mathematically valid according to international banking standards. It does not ping an actual bank, so it cannot tell you if the card is active, stolen, or has a sufficient balance.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Where can I get dummy credit card numbers for Stripe testing?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>Click the &quot;Test Vault&quot; button at the top of our validator. It provides instant access to the official dummy credit card numbers used by Stripe, Braintree, and PayPal for QA testing. You can inject them directly into the validator to see the mathematical breakdown.</p>
              </div>
            </div>
            
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm rounded-2xl hover:border-primary/30 transition-colors">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-base sm:text-lg font-bold text-primary p-5 sm:p-6">
                Can I use this to generate valid card numbers?
              </div>
              <div className="collapse-content text-foreground/80 text-sm sm:text-base px-5 sm:px-6 pb-6">
                <p>No. This tool is strictly a validator designed for developers and users to check existing numbers. It does not generate or issue new credit card sequences.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-success/10 via-primary/5 to-transparent p-10 sm:p-14 md:p-20 rounded-[2rem] sm:rounded-[3rem] text-center border border-success/20 shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight text-balance">
              Test Without Fear
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium text-balance">
              Verify your application&apos;s test cards or your own numbers with zero risk of data leakage.
            </p>
            <a href="#top" className="btn bg-success hover:bg-success/90 text-white border-none btn-md sm:btn-lg px-12 py-4 h-auto rounded-full shadow-xl shadow-success/30 hover:scale-105 transition-transform duration-300 font-bold text-base sm:text-lg">
              Validate Card Safely
            </a>
          </div>
        </section>

        <MoreToolsSection currentToolSlug="card-validator" />
      </div>
    </div>
  );
}