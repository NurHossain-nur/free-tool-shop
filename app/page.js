import Link from "next/link";
import { tools } from "@/config/tools";

export const metadata = {
  title: "FreeToolShop | All-in-One Free Online Tools",
  description:
    "FreeToolShop offers fast, secure, and free online tools including file converters, image compressors, calculators, and more to simplify your everyday digital tasks.",
  keywords:
    "free online tools, file converter, image compressor, JPG to PNG, PNG to JPG, online calculator, compress PDF, compress image, FreeToolShop",
  authors: [{ name: "FreeToolShop" }],
  openGraph: {
    title: "FreeToolShop - All-in-One Free Online Tools",
    description:
      "Convert, compress, calculate and solve tasks instantly with our 100% free and easy-to-use tools.",
    url: "https://www.freetoolshop.com",
    type: "website",
    images: [
      {
        url: "https://www.freetoolshop.com/preview.png",
        width: 1200,
        height: 630,
        alt: "FreeToolShop preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FreeToolShop - All-in-One Free Online Tools",
    description:
      "FreeToolShop brings you the ultimate toolbox for converting, compressing, calculating, and more—all free, no signup required.",
    images: ["https://www.freetoolshop.com/preview.png"],
  },
  metadataBase: new URL("https://www.freetoolshop.com"),
  alternates: {
    canonical: "/",
  },
};

// Map out display names and emojis for categories
const categoryTitles = {
  creator: "🎬 Content Creator Tools",
  convert: "🔄 Convert Tools",
  compress: "📦 Compress Tools",
  utility: "🧰 Utilities & Calculators",
  developer: "💻 Developer Tools",
  text: "📝 Text & Content",
  data: "📊 Data Conversion",
  image: "🎨 Image & Media",
};

export default function Home() {
  // 1. Group tools by their category dynamically
  const groupedTools = tools.reduce((acc, tool) => {
    const category = tool.category || "utility";
    if (!acc[category]) acc[category] = [];
    acc[category].push(tool);
    return acc;
  }, {});

  // 2. Define your "Best/Popular" tools to show at the very top for maximum CTR
  const popularSlugs = [
    "video-frame-to-image", 
    "qr-code-generator", 
    "image-to-pdf", 
    "jpg-to-png"
  ];
  const popularTools = tools.filter(tool => popularSlugs.includes(tool.slug));

  // 3. Top 10 tools for the blog section
  const topBlogTools = tools.slice(0, 10);

  return (
    <main className="min-h-screen font-sans bg-background text-foreground">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "FreeToolShop",
            url: "https://www.freetoolshop.com",
            potentialAction: {
              "@type": "SearchAction",
              target: "https://www.freetoolshop.com/search?q={search_term_string}",
              "query-input": "required name=search_term_string",
            },
          }),
        }}
      />

      {/* Premium Hero Section */}
      <section className="bg-gradient-to-b from-base-200 to-background pt-20 pb-16 px-4 border-b border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-foreground mb-6 tracking-tight leading-tight">
            The Ultimate Workspace for <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Free Online Tools
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Fast, secure, and 100% client-side utilities. Convert, edit, and create without your files ever leaving your browser.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* 🔥 Most Popular Tools Section - Guarantees High CTR */}
        {/* 🔥 Most Popular Tools Section - Guarantees High CTR */}
        {popularTools.length > 0 && (
          <section className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-3xl">🔥</span>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Trending Tools
              </h2>
            </div>
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {popularTools.map((tool) => (
                <Link href={`/${tool.slug}`} key={`pop-${tool.slug}`} aria-label={`Open ${tool.title}`}>
                  {/* Changed border and added your custom glow-border class for consistency */}
                  <div className="relative p-6 bg-white rounded-2xl h-full shadow-sm glow-border border-primary transition-all hover:-translate-y-1 hover:shadow-lg group">

                    {/* Changed background to bg-accent */}
                    <div className="absolute -top-3 -right-3 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-md z-10">
                      Popular
                    </div>

                    <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform origin-left">
                      {tool.icon}
                    </div>

                    {/* Changed text colors to text-foreground and group-hover:text-primary */}
                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {tool.title}
                    </h3>

                    <p className="text-sm text-gray-500 line-clamp-2">{tool.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 🚀 ALL CATEGORIES */}
        <div className="space-y-20">
          {Object.keys(groupedTools).map((categoryKey) => {
            const displayTitle = categoryTitles[categoryKey] || `✨ ${categoryKey.charAt(0).toUpperCase() + categoryKey.slice(1)} Tools`;

            return (
              <section key={categoryKey} className="scroll-mt-24">
                <h2 className="text-2xl font-bold mb-8 text-foreground border-b border-gray-200 pb-2">
                  {displayTitle}
                </h2>
                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {groupedTools[categoryKey].map((tool) => (
                    <Link href={`/${tool.slug}`} key={tool.slug} aria-label={`Open ${tool.title}`}>
                      <div className="glow-border p-5 bg-white rounded-xl h-full shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 group">
                        <div className="flex items-start gap-4">
                          <div className="text-3xl bg-gray-50 p-2 rounded-lg group-hover:bg-blue-50 transition-colors">
                            {tool.icon}
                          </div>
                          <div>
                            {/* Notice it is now just text-primary instead of text-[--color-primary] */}
                            <h3 className="font-semibold text-foreground mb-1 leading-tight group-hover:text-primary">
                              {tool.title}
                            </h3>
                            <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                              {tool.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Blog Section */}
        <section className="mt-32 mb-12">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl border border-gray-200 p-8 md:p-12 text-center max-w-4xl mx-auto shadow-sm">
            <span className="text-4xl mb-4 block">📚</span>
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
              Boost Your Productivity Today
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              In today&apos;s fast-paced digital life, efficiency is everything. Bookmark our top utilities to speed up your daily workflow directly from your browser.
            </p>
            
            <div className="flex flex-wrap justify-center gap-3">
              {topBlogTools.map((tool) => (
                <Link href={`/${tool.slug}`} key={`blog-${tool.slug}`}>
                  <span className="inline-block px-4 py-2 bg-white text-sm font-medium text-gray-700 border border-gray-200 rounded-full hover:border-[--color-primary] hover:text-[--color-primary] transition-colors shadow-sm">
                    {tool.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}