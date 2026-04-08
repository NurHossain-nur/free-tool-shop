"use client";
import Link from "next/link";
import { tools } from "@/config/tools";

// Display titles/emojis for the badges
const categoryTitles = {
  convert: "🔄 Convert",
  compress: "📦 Compress",
  utility: "🧰 Utility",
  developer: "💻 Developer",
  text: "📝 Text",
  data: "📊 Data",
  image: "🎨 Image",
  creator: "🎬 Creator",
};

const MoreToolsSection = ({ currentToolSlug }) => {
  // 1. Find the current tool index
  const currentIndex = tools.findIndex((t) => t.slug === currentToolSlug);

  // 2. Grab exactly 9 tools (3 rows of 3 on desktop) for a perfect grid
  const nextTools = [];
  const toolsToShow = 9; 
  
  // Failsafe: Ensure we don't try to show more tools than actually exist
  const maxTools = Math.min(toolsToShow, tools.length - 1);

  if (currentIndex !== -1) {
    for (let i = 1; i <= maxTools; i++) {
      const nextIndex = (currentIndex + i) % tools.length;
      nextTools.push(tools[nextIndex]);
    }
  }

  return (
    // The w-full, clear-both, and border-t prevent it from overlapping your main tool component
    <section className="w-full mt-24 pt-16 pb-12 border-t border-gray-200 clear-both bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-foreground text-center mb-4 tracking-tight">
            Discover More <span className="text-primary">Free Tools</span>
          </h2>
          <p className="text-gray-500 text-center max-w-2xl text-sm md:text-base">
            Boost your productivity with our collection of client-side utilities. No installation or registration required.
          </p>
        </div>

        {/* Flat Responsive Grid */}
        {/* Mobile: 1 col, Tablet: 2 cols, Desktop: 3 cols */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {nextTools.map((tool) => {
            const badgeLabel = categoryTitles[tool.category] || tool.category || "Utility";

            return (
              <Link 
                key={tool.slug} 
                href={`/${tool.slug}`} 
                className="group block h-full outline-none"
              >
                {/* Card Container
                  h-full ensures cards in the same row match heights perfectly.
                  overflow-hidden keeps text from breaking the borders. 
                */}
                <div className="h-full flex flex-col p-6 bg-white border border-gray-200 rounded-2xl shadow-sm transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] group-hover:border-primary group-focus-visible:ring-2 group-focus-visible:ring-primary relative overflow-hidden">
                  
                  {/* Floating Category Badge */}
                  <div className="absolute top-5 right-5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-500 bg-gray-100 rounded-md">
                    {badgeLabel}
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-start gap-4 mb-3 pr-16">
                    <span className="text-3xl flex-shrink-0">{tool.icon}</span>
                    <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-primary transition-colors">
                      {tool.title}
                    </h3>
                  </div>

                  {/* Description (Flex-grow pushes it to fill space, line-clamp stops overflow) */}
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 flex-grow">
                    {tool.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="mt-14 flex justify-center">
          <Link
            href="/"
            className="group flex items-center gap-2 px-8 py-3.5 bg-white border-2 border-gray-200 hover:border-primary text-gray-700 hover:text-primary font-semibold rounded-xl transition-all duration-300 hover:shadow-md"
          >
            Explore All {tools.length} Tools
            <span className="group-hover:translate-x-1 transition-transform">➔</span>
          </Link>
        </div>
        
      </div>
    </section>
  );
};

export default MoreToolsSection;