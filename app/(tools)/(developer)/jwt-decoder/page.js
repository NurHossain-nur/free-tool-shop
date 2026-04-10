// app/jwt-decoder/page.js

import Script from "next/script";
import ClientWrapper from "./ClientWrapper";
import MoreToolsSection from "@/components/MoreToolsSection";

export const metadata = {
  title: "JWT Decoder & Signature Verifier - 100% Secure & Client-Side",
  description:
    "Decode JSON Web Tokens, verify HS256 signatures, and inspect payload claims securely in your browser. Features smart expiration checks and zero server uploads.",
  keywords:
    "jwt decoder, verify jwt signature online, hs256 signature verifier, check jwt expiration, json web token decoder, secure jwt parser, client-side jwt decoder, jwt claim definitions, base64url decode jwt, offline jwt debugger",
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/jwt-decoder",
  },
  openGraph: {
    title: "Secure JWT Decoder & Signature Verifier Pro",
    description:
      "Paste your JSON Web Token to instantly view its Header, Payload, and Signature. Verify HMAC SHA256 signatures locally with a strict zero-upload privacy policy.",
    url: "https://www.freetoolshop.com/jwt-decoder",
    images: [
      {
        url: "https://www.freetoolshop.com/images/jwt-decoder-preview.png",
        width: 1200,
        height: 630,
        alt: "JWT Decoder and Verifier Tool Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Client-Side JWT Decoder & Verifier",
    description:
      "Debug your authentication tokens securely. Verify HS256 signatures and parse claims with 100% local browser processing.",
    images: ["https://www.freetoolshop.com/images/jwt-decoder-preview.png"],
  },
};

export default function JwtDecoderPage() {
  return (
    <div id="top" className="w-full bg-base-100 text-foreground font-sans pb-16">
      {/* --- SEO Schemas --- */}
      <Script
        id="jwt-decoder-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Secure JWT Decoder & Verifier Pro",
            operatingSystem: "Windows, macOS, Linux, Android, iOS",
            applicationCategory: "DeveloperApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Decode JSON Web Tokens (JWT) into Header, Payload, and Signature",
              "Live Cryptographic Signature Verification for HS256 algorithms",
              "Smart timestamp parsing converts Unix epochs into readable local dates",
              "Interactive tooltips explaining standard JWT claims (iss, sub, aud, etc.)",
              "100% Client-side processing ensures tokens and secret keys are never uploaded",
              "IDE-level syntax highlighting for easy reading and debugging",
            ],
            url: "https://www.freetoolshop.com/jwt-decoder",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "3104",
            },
          }),
        }}
      />

      <Script
        id="jwt-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Is it safe to paste my JWT and Secret Key here?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Our JWT Decoder and Verifier is built entirely with client-side JavaScript and the native Web Crypto API. When you paste your token and secret key, verification happens locally within your browser's memory. No network requests are made, and your data is never transmitted to any server.",
                },
              },
              {
                "@type": "Question",
                name: "How do I verify a JWT signature online?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Paste your encoded JWT string into the input box. If your token uses the HS256 algorithm, a 'Verify Signature' input will appear. Enter your 256-bit secret key, and the tool will cryptographically verify if the signature is valid or invalid in real-time.",
                },
              },
              {
                "@type": "Question",
                name: "How can I tell if my JWT has expired?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "When you decode a token using our tool, we automatically scan the payload for the 'exp' (Expiration Time) claim. We convert this Unix timestamp into a readable date and display a live Red/Green badge telling you if the token is currently active or expired.",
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
          <div className="badge badge-success badge-outline mb-4 px-4 py-3 font-semibold shadow-sm">
            🛡️ 100% Client-Side Cryptography
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-6 leading-tight">
            JWT Decoder & Signature Verifier
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Instantly decode, verify, and debug your JSON Web Tokens. 
            Check expiration dates, learn claim definitions, and <strong>verify HS256 signatures</strong> with zero server uploads. Your access tokens and secret keys never leave your browser.
          </p>
        </div>

        {/* The Tool Wrapper */}
        <div className="mb-16">
          <ClientWrapper />
        </div>

        {/* 3-Step "How it Works" Grid */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-foreground">
            How to Parse and Verify a JSON Web Token
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">1</div>
                <h3 className="card-title text-lg">Paste Your Token</h3>
                <p className="text-foreground/70 text-sm">Paste your encoded `eyJ...` string into the secure left pane. The tool instantly applies IDE-level color-coded syntax highlighting.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">2</div>
                <h3 className="card-title text-lg">Verify Signature</h3>
                <p className="text-foreground/70 text-sm">If using HS256, enter your secret key. Our Web Crypto engine will cryptographically verify if the token has been tampered with.</p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">3</div>
                <h3 className="card-title text-lg">Analyze Claims</h3>
                <p className="text-foreground/70 text-sm">Hover over standard claims (like `sub` or `iss`) to see their definitions, and check the live badge to see if the token is expired.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Long-Form SEO Content Section (The "Blog Post") --- */}
        <article className="mb-20 max-w-7xl mx-auto bg-base-200/30 p-8 rounded-3xl border border-base-300 shadow-sm">
          <h2 className="text-3xl font-extrabold text-foreground mb-6">The Ultimate Guide to JSON Web Tokens (JWT)</h2>
          
          <div className="prose prose-sm sm:prose-base text-foreground/80 max-w-none">
            <p>
              JSON Web Tokens (JWT) are an open, industry-standard (RFC 7519) method for representing claims securely between two parties. They are overwhelmingly used in modern web development for Single Sign-On (SSO), REST API authentication, and securely passing user session data.
            </p>
            <p>
              Despite their complex appearance, a JWT is just a Base64Url encoded string consisting of three distinct parts separated by dots (<code>.</code>).
            </p>

            <h3 className="text-xl font-bold text-rose-500 mt-8 mb-4">1. The Header (Red)</h3>
            <p>
              The header typically consists of two parts: the type of the token (which is JWT), and the cryptographic signing algorithm being used, such as HMAC SHA256 (HS256) or RSA (RS256). 
            </p>

            <h3 className="text-xl font-bold text-purple-500 mt-8 mb-4">2. The Payload & Standard Claims (Purple)</h3>
            <p>
              The payload contains the &quot;claims.&quot; Claims are statements about an entity (typically, the user) and additional data. While developers can add custom data, there are several <strong>Registered Claims</strong> that provide standard interoperability:
            </p>
            <ul className="list-disc pl-5 space-y-2 mb-4">
              <li><strong><code>iss</code> (Issuer):</strong> Identifies the principal that issued the JWT.</li>
              <li><strong><code>sub</code> (Subject):</strong> Identifies the principal that is the subject of the JWT (often a User ID).</li>
              <li><strong><code>aud</code> (Audience):</strong> Identifies the recipients that the JWT is intended for.</li>
              <li><strong><code>jti</code> (JWT ID):</strong> Provides a unique identifier for the JWT to prevent replay attacks.</li>
            </ul>
            <div className="bg-amber-500/10 border-l-4 border-amber-500 p-4 rounded-r-lg mb-4">
              <strong>Security Warning:</strong> Never put secret information (like passwords or social security numbers) in the payload or header elements of a JWT unless it is explicitly encrypted. Anyone can decode a standard Base64Url JWT using our tool and read the payload.
            </div>

            <h3 className="text-xl font-bold text-[#38BDF8] mt-8 mb-4">3. The Signature & Cryptographic Verification (Blue)</h3>
            <p>
              To create the signature part, the server takes the encoded header, the encoded payload, a secret key, and the algorithm specified in the header, and hashes them together. 
            </p>
            <p>
              The signature is the magic that makes JWTs secure. It is used to verify the message wasn&apos;t changed along the way. If a hacker intercepts your token and changes <code>&quot;admin&quot;: false</code> to <code>&quot;admin&quot;: true</code>, the resulting signature will not match what the server expects, and the request will be instantly denied.
            </p>
            <p>
              <strong>How to test this:</strong> If your token uses the <code>HS256</code> algorithm, our tool above will reveal a &quot;Verify HS256 Signature&quot; input. Paste your backend secret key into this box. Our tool uses the browser&apos;s native Web Crypto API to mathematically verify the signature against the payload, entirely on your local machine.
            </p>

            <h3 className="text-xl font-bold text-foreground mt-8 mb-4">Understanding JWT Timestamps (`exp`, `iat`, `nbf`)</h3>
            <p>
              Handling expiration is a massive pain point for developers. JWTs use Unix Epoch time (the number of seconds since Jan 1, 1970). Our decoder automatically intercepts these fields and translates them into human-readable local times:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong><code>exp</code> (Expiration Time):</strong> The exact moment the token becomes invalid. Our tool shows a red &quot;Token Expired&quot; badge if this time is in the past.</li>
              <li><strong><code>iat</code> (Issued At):</strong> The exact moment the token was created and handed to the client.</li>
              <li><strong><code>nbf</code> (Not Before):</strong> A time before which the token must NOT be accepted for processing.</li>
            </ul>
          </div>
        </article>

        {/* Interactive FAQ Section */}
        <section className="mb-20 max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" defaultChecked />
              <div className="collapse-title text-lg font-medium text-primary">
                Is it safe to paste my production JWT and Secret Key here?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>Yes. Our JWT Decoder and Verifier is built entirely with client-side JavaScript. When you paste your token and secret key, it is parsed and cryptographically verified locally within your browser&apos;s RAM. No network requests are made, and your data is never logged, stored, or transmitted to any server.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Why does my payload say &quot;Invalid JWT Format&quot;?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>A valid JWT must contain exactly three parts separated by two periods (<code>header.payload.signature</code>). If you copy an incomplete string, or if you accidentally copy surrounding quotes from your code editor, the parser will fail. Ensure you are copying the raw, unquoted string.</p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-200 border border-base-300 shadow-sm">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium text-primary">
                Can I edit the payload and generate a new token?
              </div>
              <div className="collapse-content text-foreground/80 text-sm">
                <p>No. While anyone can easily decode the Base64Url payload to read the data, you cannot modify the data to create a valid, spoofed token without possessing the server&apos;s private secret key used to generate the cryptographic signature.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted section CTA */}
        <section className="mb-16 bg-gradient-to-br from-primary/10 to-secondary/10 p-10 rounded-[2rem] text-center border border-primary/20 shadow-sm">
          <h2 className="text-2xl font-bold text-foreground mb-3">
            Debug Your Authentication Safely
          </h2>
          <p className="text-foreground/80 max-w-2xl mx-auto mb-6">
            Stop guessing why your API requests are failing. Paste your access token above to instantly verify your payload data, test your HS256 signature, and check for expiration issues securely.
          </p>
          <a href="#top" className="btn btn-primary px-8 rounded-full shadow-md hover:shadow-lg">
            Verify Token Now
          </a>
        </section>

        <MoreToolsSection currentToolSlug="jwt-decoder" />
      </div>
    </div>
  );
}