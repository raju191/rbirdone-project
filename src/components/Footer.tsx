"use client";

import { Mail, ExternalLink } from "lucide-react";

const productLinks = [
  {
    name: "ChatApp+",
    href: "https://www.chatapplus.com",
    description: "Pure messaging app",
  },
  {
    name: "ChatAway+",
    href: "https://www.chatawayplus.com",
    description: "Messaging + Travel",
  },
];

const companyLinks = [
  { name: "About Us", href: "#about" },
  { name: "Our Products", href: "#products" },
  { name: "Vision", href: "#vision" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="relative border-t border-white/[0.06]">
      {/* Contact CTA */}
      <div className="bg-gradient-to-b from-dark-800/50 to-dark-900 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-400 text-sm font-semibold tracking-widest uppercase">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4 mb-4">
              Want to Know More?
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto mb-8">
              We&apos;d love to hear from you. Reach out to us for
              partnerships, feedback, or just to say hello.
            </p>
            <a
              href="mailto:support@chatawayplus.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-brand-600 to-brand-500 text-white font-semibold rounded-2xl hover:from-brand-500 hover:to-brand-400 transition-all duration-300 shadow-lg shadow-brand-600/25"
            >
              <Mail size={20} />
              support@chatawayplus.com
            </a>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-brand-500/25">
                  R
                </div>
                <span className="text-lg font-bold text-white">
                  Rbirdone Technologies
                </span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                Rbirdone Technologies Private Limited — an Indian technology
                company building world-class messaging platforms.
              </p>
              <p className="text-gray-600 text-xs">
                Registered in India 🇮🇳
              </p>
            </div>

            {/* Products */}
            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                Products
              </h4>
              <ul className="space-y-3">
                {productLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                    >
                      <span className="text-sm">{link.name}</span>
                      <ExternalLink
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </a>
                    <p className="text-xs text-gray-600 mt-0.5">
                      {link.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                Company
              </h4>
              <ul className="space-y-3">
                {companyLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                Our Domains
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://www.rbirdone.com"
                    className="group flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    rbirdone.com
                    <ExternalLink
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.chatawayplus.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    chatawayplus.com
                    <ExternalLink
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.chatapplus.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    chatapplus.com
                    <ExternalLink
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-dark-900 border-t border-white/[0.04] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-600">
              &copy; {currentYear} Rbirdone Technologies Private Limited. All
              rights reserved.
            </p>
            <p className="text-xs text-gray-600">
              Made with ❤️ in India for the World
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
