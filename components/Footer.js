import Link from "next/link";
import { HiOutlineGlobeAlt } from "react-icons/hi";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import { tools } from "@/config/tools";

const Footer = () => {
  // Grab the first 5 tools dynamically so links never break
  const footerTools = tools.slice(0, 5);

  return (
    <footer className="bg-white border-t border-gray-200 text-gray-600 mt-20">
      {/* Top Newsletter / CTA Section (Optional but highly professional) */}
      <div className="border-b border-gray-100 bg-blue-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-foreground">Stay Updated</h3>
            <p className="text-sm text-gray-500 mt-1">Get notified when we release new free tools.</p>
          </div>
          <div className="flex w-full md:w-auto gap-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full md:w-64 px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm"
            />
            <button className="px-6 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-blue-600 transition-colors text-sm whitespace-nowrap shadow-sm">
              Subscribe
            </button>
          </div>
        </div>
      </div> 

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* lg:grid-cols-5 gives the branding section more breathing room (takes 2 columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Branding & Social (Takes up 2 columns on desktop) */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block text-2xl font-extrabold text-foreground tracking-tight mb-4 outline-none">
              FreeTool<span className="text-primary">Shop</span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-500 max-w-sm">
              Your ultimate workspace for free, fast, and secure online tools. Convert, compress, and calculate instantly directly within your browser. No signup required.
            </p>
            
            {/* Premium Social Icons with hover scale/colors */}
            <div className="flex mt-6 gap-3">
              <a href="https://nurhossain.netlify.app/" target="_blank" rel="noreferrer" className="p-2.5 bg-gray-50 text-gray-500 rounded-full hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-sm" aria-label="Portfolio">
                <HiOutlineGlobeAlt className="text-xl" />
              </a>
              <a href="https://facebook.com/Mr.NuR07" target="_blank" rel="noreferrer" className="p-2.5 bg-gray-50 text-gray-500 rounded-full hover:bg-[#1877F2] hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-sm" aria-label="Facebook">
                <FaFacebook className="text-xl" />
              </a>
              <a href="https://github.com/NurHossain-nur" target="_blank" rel="noreferrer" className="p-2.5 bg-gray-50 text-gray-500 rounded-full hover:bg-gray-900 hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-sm" aria-label="GitHub">
                <FaGithub className="text-xl" />
              </a>
              <a href="https://www.linkedin.com/in/nur-hossain-nur/" target="_blank" rel="noreferrer" className="p-2.5 bg-gray-50 text-gray-500 rounded-full hover:bg-[#0A66C2] hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-sm" aria-label="LinkedIn">
                <FaLinkedin className="text-xl" />
              </a>
            </div>
          </div>

          {/* Dynamic Tool Links */}
          <div>
            <h3 className="font-bold text-foreground mb-4 uppercase text-sm tracking-wider">Top Tools</h3>
            <ul className="space-y-3 text-sm">
              {footerTools.map((tool) => (
                <li key={tool.slug}>
                  <Link href={`/${tool.slug}`} className="text-gray-500 hover:text-primary transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-primary transition-colors"></span>
                    {tool.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-bold text-foreground mb-4 uppercase text-sm tracking-wider">Navigate</h3>
            <ul className="space-y-3 text-sm">
              {['Home', 'About', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    href={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
                    className="text-gray-500 hover:text-primary transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-foreground mb-4 uppercase text-sm tracking-wider">Legal</h3>
            <ul className="space-y-3 text-sm">
              {[
                { name: 'Terms of Service', path: '/terms-and-conditions' },
                { name: 'Privacy Policy', path: '/privacy-policy' },
                { name: 'Disclaimer', path: '/disclaimer' }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.path} className="text-gray-500 hover:text-primary transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} FreeToolShop.com. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500 text-center md:text-left">
            <span>
              Made with 💙 by{" "}
              <a
                href="https://nurhossain.netlify.app/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-gray-700 hover:text-primary transition-colors"
              >
                Nur
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;