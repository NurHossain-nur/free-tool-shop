import { tools } from "@/config/tools";

export default function sitemap() {
  const baseUrl = 'https://www.freetoolshop.com';

  // 1. Automatically generate URLs for all 42+ tools
  const toolUrls = tools.map((tool) => ({
    url: `${baseUrl}/${tool.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // 2. Add your static legal and info pages
  const staticPages = [
    '', // This is the homepage
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly', // Legal pages rarely change
    priority: route === '' ? 1.0 : 0.6, // Homepage gets 1.0, others get 0.6
  }));

  // Combine them all together!
  return [...staticPages, ...toolUrls];
}