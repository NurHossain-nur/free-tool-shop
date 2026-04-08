// app/qr-code-generator/page.tsx
import Script from "next/script";
import MoreToolsSection from "@/components/MoreToolsSection";
import ClientWrapper from "./ClientWrapper";

export const metadata = {
  title: "Free QR Code Generator - Create Custom QR Codes Online",
  description:
    "Generate custom QR codes for URLs, text, and more. Customize colors, add a logo, and download high-quality PNGs instantly. Free, secure, and no sign-up required.",
  keywords:
    "qr code generator, create qr code free, custom qr code with logo, generate qr code online, free qr code maker, colored qr code, qr code creator",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.freetoolshop.com/qr-code-generator",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  openGraph: {
    title: "Free QR Code Generator - Create Custom QR Codes",
    description:
      "Generate custom, high-resolution QR codes instantly. Add your brand logo, pick custom colors, and download for free. Works directly in your browser.",
    url: "https://www.freetoolshop.com/qr-code-generator",
    images: [
      {
        url: "https://www.freetoolshop.com/images/qr-code-generator-preview.png",
        width: 1200,
        height: 630,
        alt: "QR Code Generator Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free QR Code Generator - Custom & Secure",
    description:
      "Easily create custom QR codes with logos and brand colors. Free, secure, no signup, works on all devices.",
    images: ["https://www.freetoolshop.com/images/qr-code-generator-preview.png"],
  },
};

export default function QrCodeGeneratorPage() {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Inject JSON-LD Structured Data */}
      <Script
        id="qr-code-generator-software-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "QR Code Generator",
            operatingSystem: "All",
            applicationCategory: "UtilityApplication",
            browserRequirements: "Requires modern browser",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "Generate QR codes from URLs or text instantly",
              "Customize foreground and background colors",
              "Embed a custom logo in the center of the QR code",
              "Adjust QR code size and toggle white margins",
              "Download high-quality PNG images",
              "100% private and secure in-browser processing",
            ],
            url: "https://www.freetoolshop.com/qr-code-generator",
            description:
              "Free online QR Code Generator to create custom QR codes. Add logos, change colors, and download instantly. All processing happens in your browser.",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.8",
              reviewCount: "742",
            },
            applicationSubCategory: "BusinessApplication",
          }),
        }}
      />

      <Script
        id="faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Is this QR Code Generator free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, our QR code maker is completely free to use with no hidden charges, subscriptions, or watermarks.",
                },
              },
              {
                "@type": "Question",
                name: "Do these QR codes expire?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No! The QR codes generated here are static, meaning they will never expire and will work forever as long as the destination URL is active.",
                },
              },
              {
                "@type": "Question",
                name: "Can I add my own logo to the QR code?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Absolutely. You can upload any PNG or JPG image, and it will be perfectly centered within your QR code.",
                },
              },
              {
                "@type": "Question",
                name: "Is my data safe?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. All generation happens locally in your browser. We do not store your text, URLs, or uploaded logos on any servers.",
                },
              },
            ],
          }),
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 p-4">
        <header className="mb-6 space-y-4 text-primary">
          <h1 className="text-3xl font-bold text-center">Free QR Code Generator</h1>
          <p className="text-justify max-w-6xl mx-auto text-base mt-2 text-gray-700">
            Create professional, customized QR codes in seconds. Whether you need to share a website link, a digital business card, or simple text, our tool lets you personalize your code with custom colors and a central logo. Generate and download high-quality PNGs instantly without any sign-up.
          </p>
        </header>

        {/* Client-side QR Code UI */}
        <ClientWrapper />

        <section className="mt-12 max-w-6xl w-full bg-base-100 p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-6 text-primary text-center">
            How to Create a Custom QR Code
          </h2>

          <ol className="list-decimal list-inside space-y-4 text-base text-base-content">
            <li>
              <strong>Enter your content:</strong> Type or paste the URL, text, or information you want the QR code to link to.
            </li>
            <li>
              <strong>Customize colors:</strong> Select a foreground color (the pattern) and a background color that matches your brand.
            </li>
            <li>
              <strong>Adjust the size:</strong> Use the slider to choose the perfect pixel dimension for your final image.
            </li>
            <li>
              <strong>Upload a logo (Optional):</strong> Click to upload your brand logo or icon to embed it right in the center.
            </li>
            <li>
              <strong>Review the preview:</strong> Watch your custom QR code update in real-time on the screen.
            </li>
            <li>
              <strong>Download:</strong> Click the &quot;Download PNG&quot; button to save your high-resolution QR code directly to your device.
            </li>
          </ol>

          <p className="mt-6 text-center text-sm text-base-content/60">
            Works instantly on iPhone, Android, iPad, Windows, and Mac.
          </p>
        </section>

        <section className="mt-12 max-w-6xl w-full bg-base-100 p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-primary">
            Why Use Our QR Code Generator?
          </h2>
          <article className="space-y-4 text-base-content text-justify">
            <p>
              A <strong>QR Code (Quick Response Code)</strong> is the fastest way to connect the physical world to digital content. With a simple scan from a smartphone camera, users can be directed to websites, menus, social media profiles, and more.
            </p>
            <p>
              Our tool empowers you to move beyond boring black-and-white squares. You can <strong>generate custom QR codes with logos and brand colors</strong> instantly. This increases scan rates and makes your marketing materials look professional and cohesive.
            </p>
            <p>
              Unlike many other services, the codes you create here are static, meaning they <strong>never expire</strong> and there are zero scan limits. Plus, everything is processed locally on your device ensuring complete privacy.
            </p>
            <p className="font-medium">
              ✅ No Expiration • Free Forever • No Login Required • Privacy Focused
            </p>
          </article>
        </section>

        <section className="mt-12 max-w-6xl w-full bg-base-100 p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-primary">
            Popular Use Cases for QR Codes
          </h2>
          <ul className="list-disc pl-6 text-base text-base-content space-y-2">
            <li><strong>Business Cards:</strong> Instantly link to your digital portfolio or LinkedIn.</li>
            <li><strong>Restaurant Menus:</strong> Provide a touch-free digital menu for dine-in guests.</li>
            <li><strong>Marketing Flyers:</strong> Drive foot traffic to your latest online sale or landing page.</li>
            <li><strong>Event Management:</strong> Easily share RSVP links, event schedules, or Google Maps directions.</li>
            <li><strong>Product Packaging:</strong> Link to instruction manuals, warranty registration, or brand stories.</li>
            <li><strong>Wi-Fi Access:</strong> Let guests connect to your network without typing a password.</li>
          </ul>
        </section>

        <section className="mt-12 max-w-6xl w-full bg-base-100 p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-primary">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            <div className="collapse collapse-arrow bg-base-200">
              <input type="checkbox" />
              <div className="collapse-title text-lg font-medium">
                Is this QR Code Generator free?
              </div>
              <div className="collapse-content text-base-content">
                <p>
                  Yes, it is 100% free. You can generate as many QR codes as you want without any sign-up or subscription.
                </p>
              </div>
            </div>

            <div className="collapse collapse-arrow bg-base-200">
              <input type="checkbox" />
              <div className="collapse-title text-lg font-medium">
                Will my QR code ever expire?
              </div>
              <div className="collapse-content text-base-content">
                <p>
                  No. We generate static QR codes, which means the data is hard-coded into the image itself. It will work forever as long as the link you provided remains active.
                </p>
              </div>
            </div>

            <div className="collapse collapse-arrow bg-base-200">
              <input type="checkbox" />
              <div className="collapse-title text-lg font-medium">
                Can I add my business logo?
              </div>
              <div className="collapse-content text-base-content">
                <p>
                  Yes! You can upload a custom logo (PNG or JPG) in the settings, and it will be automatically centered inside your QR code without breaking its scannability.
                </p>
              </div>
            </div>

            <div className="collapse collapse-arrow bg-base-200">
              <input type="checkbox" />
              <div className="collapse-title text-lg font-medium">
                Are my codes tracked or stored?
              </div>
              <div className="collapse-content text-base-content">
                <p>
                  No. The generation process happens entirely in your web browser. We do not track scans, and we do not save your URLs or logos on our servers.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="text-center max-w-6xl mx-auto mt-8">
          <h2 className="text-2xl font-bold">
            Create Custom QR Codes Instantly
          </h2>
          <p className="mt-2 text-base text-gray-600">
            Design, brand, and download your free QR codes in seconds. Fast, secure, and ready for print or digital use.
          </p>
        </section>

        <MoreToolsSection currentToolSlug="qr-code-generator" />
      </div>
    </div>
  );
}