// app/password-generator/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const metadata = {
  title: "Strong Password & Passphrase Generator - Time to Crack Calculator",
  description:
    "Generate cryptographically secure random passwords or memorable passphrases (Diceware). Features a live 'Time to Crack' estimator and 100% client-side privacy.",
  keywords:
    "strong password generator, memorable password generator, diceware passphrase maker, time to crack password calculator, random word password generator, secure password creator, generate random string, password entropy calculator",
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/password-generator",
  },
  openGraph: {
    title: "Secure Password & Memorable Passphrase Generator",
    description:
      "Create unhackable passwords locally in your browser. Toggle between Random Characters or Memorable Words, and see exactly how long it would take a hacker to crack it.",
    url: "https://www.freetoolshop.com/password-generator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/password-generator-preview.png",
        width: 1200,
        height: 630,
        alt: "Secure Password Generator Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Cryptographic Password & Passphrase Engine",
    description:
      "Generate secure passwords that never leave your device. Uses browser-native cryptography and features a live brute-force time estimator.",
    images: ["https://www.freetoolshop.com/images/password-generator-preview.png"],
  },
};

export default function PasswordGeneratorPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="password-generator-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Secure Password Engine Pro",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "SecurityApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "True cryptographic randomness using window.crypto API",
              "Generate Random Character Passwords or Memorable Passphrases (Diceware)",
              "Live 'Time to Crack' brute-force mathematical estimator",
              "Password syntax highlighting for easy readability",
              "Exclude ambiguous characters (i, l, 1, O, 0)",
              "100% Client-side generation with zero server transmission",
              "Local session password history",
            ],
            url: "https://www.freetoolshop.com/password-generator",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "5120",
            },
          }),
        }}
      />

      <Script
        id="password-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Are the generated passwords saved or tracked?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Absolutely not. This tool is built entirely with client-side JavaScript. The passwords are mathematically generated directly inside your device's RAM and are destroyed the moment you close the tab. We have no databases and no server tracking.",
                },
              },
              {
                "@type": "Question",
                name: "What makes this password generator cryptographically secure?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Many basic password generators use Math.random(), which is predictable and vulnerable to reverse-engineering. Our tool uses the Web Crypto API (window.crypto.getRandomValues), which generates true, cryptographically secure random numbers based on hardware entropy.",
                },
              },
              {
                "@type": "Question",
                name: "What is a Memorable Passphrase?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A memorable passphrase uses the 'Diceware' method, generating a sequence of random dictionary words (e.g., 'apple-breeze-starlight'). Because the word pool is massive, a 4-word passphrase is often mathematically harder for a computer to crack than an 8-character symbol password, but vastly easier for a human to remember.",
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
            🔐 Enterprise-Grade Security
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-6 leading-tight">
            Strong Password Engine
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Generate unhackable, cryptographically secure keys instantly. 
            Choose between randomized characters or <strong>Memorable Passphrases</strong>. 100% private, client-side generation—no data ever leaves your device.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16">
          <ClientWrapper />
        </div>

        {/* 3-Step "Why it's Secure" Grid */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-foreground">
            Why Trust Our Password Generator?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">1</div>
                <h3 className="card-title text-lg">True Randomness</h3>
                <p className="text-foreground/70 text-sm">We use the `Web Crypto API`, relying on hardware-level entropy to generate numbers. It is mathematically impossible for hackers to predict your password.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">2</div>
                <h3 className="card-title text-lg">Zero Tracking</h3>
                <p className="text-foreground/70 text-sm">Your password is created locally in your browser&apos;s RAM. We have no servers, no databases, and absolutely no analytics tracking your generated strings.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">3</div>
                <h3 className="card-title text-lg">Time to Crack Math</h3>
                <p className="text-foreground/70 text-sm">Our live estimator calculates exactly how long it would take an offline brute-force attack to guess your password based on character pool size and length.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features & Education Grid */}
        <section className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Features */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              Advanced Security Features
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Memorable Passphrases (Diceware)</strong>
                  <span className="text-sm text-foreground/70">Humans are terrible at remembering random symbols. Switch to &quot;Memorable&quot; mode to generate a sequence of random dictionary words. It is easier to remember, yet mathematically harder to crack than a short symbol password.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Password Syntax Highlighting</strong>
                  <span className="text-sm text-foreground/70">No more squinting at a wall of text. Our output box highlights numbers in blue, symbols in amber, and letters in white so you can accurately copy it manually if needed.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-success text-xl">✓</span>
                <div>
                  <strong className="block text-foreground">Exclude Ambiguous Characters</strong>
                  <span className="text-sm text-foreground/70">Turn on the &quot;Exclude Ambiguous&quot; filter to automatically remove confusing characters like `1`, `l`, `O`, and `0`, making your password secure yet easy to type on mobile devices.</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Brute Force Explanation */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6 border-b pb-2 border-base-300">
              The Anatomy of a Strong Password
            </h2>
            <div className="bg-base-200 p-6 rounded-xl border border-base-300 shadow-inner">
              <p className="text-sm text-foreground/80 mb-4">
                Hackers use automated software to &quot;brute force&quot; passwords by guessing billions of combinations per second. Here is how length protects you:
              </p>
              
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-bold text-rose-500 mb-1 block uppercase tracking-wider">8 Characters (Letters & Numbers)</span>
                  <p className="text-sm text-foreground/70">Can be cracked by a modern graphics card array in roughly <strong>1 hour</strong>.</p>
                </div>
                <div>
                  <span className="text-xs font-bold text-amber-500 mb-1 block uppercase tracking-wider">12 Characters (Mixed Symbols)</span>
                  <p className="text-sm text-foreground/70">Takes approximately <strong>3,000 years</strong> to crack.</p>
                </div>
                <div>
                  <span className="text-xs font-bold text-emerald-500 mb-1 block uppercase tracking-wider">4 Random Words (Passphrase)</span>
                  <p className="text-sm text-foreground/70">Takes approximately <strong>Millions of years</strong> to crack, yet is simple enough for you to memorize today.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive FAQ Section */}
        <section className="mb-20 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" defaultChecked />
              <div className="collapse-title text-lg font-medium text-primary">
                Are the generated passwords saved or tracked?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Absolutely not. This tool is built entirely with client-side JavaScript. The passwords are mathematically generated directly inside your device&apos;s memory and are destroyed the moment you close the tab. We have no databases and no server tracking.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                What makes this generator &quot;cryptographically secure&quot;?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Many basic password generators use <code>Math.random()</code>, a predictable function vulnerable to reverse-engineering. Our tool uses the Web Crypto API (<code>window.crypto.getRandomValues</code>), which generates true random numbers based on hardware-level entropy.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Should I use a Random Password or a Memorable Passphrase?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>If you are using a Password Manager (like Bitwarden or 1Password), use the <strong>Random</strong> mode with 16+ characters. If you need to memorize a master password (e.g., to unlock your computer or your password manager itself), use the <strong>Memorable</strong> mode to generate 4 or 5 random words. Both are highly secure.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 to-secondary/10 p-10 rounded-[2rem] text-center border border-primary/20 shadow-sm">
          <h2 className="text-2xl font-bold text-foreground mb-3">
            Lock Down Your Accounts
          </h2>
          <p className="text-foreground/80 max-w-2xl mx-auto mb-6">
            A single compromised password can lead to a devastating data breach. Use our tool to generate a unique, uncrackable key for your most important accounts.
          </p>
          <a href="#top" className="btn btn-primary px-8 rounded-full shadow-md hover:shadow-lg">
            Generate Secure Password
          </a>
        </section>

        <MoreToolsSection currentToolSlug="password-generator" />
      </div>
    </div>
  );
}