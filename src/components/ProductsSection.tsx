"use client";

import {
  MessageCircle,
  MapPin,
  Shield,
  Zap,
  Globe,
  ArrowRight,
  Download,
  Compass,
} from "lucide-react";

const products = [
  {
    name: "ChatApp+",
    tagline: "Pure Messaging. Simple & Powerful.",
    description:
      "ChatApp+ is a clean, fast, and reliable messaging application — just like WhatsApp, but made in India. Pure chatting experience with no distractions. Now live on Google Play Store!",
    status: "Live on Play Store",
    statusColor: "text-emerald-400",
    statusBg: "bg-emerald-400/10 border-emerald-400/20",
    link: "https://www.chatapplus.com",
    ctaText: "Download ChatApp+",
    ctaIcon: Download,
    gradient: "from-emerald-500 to-teal-500",
    shadowColor: "shadow-emerald-600/20 hover:shadow-emerald-500/30",
    features: [
      { icon: MessageCircle, text: "Instant messaging" },
      { icon: Shield, text: "Private & secure" },
      { icon: Zap, text: "Lightning fast" },
      { icon: Globe, text: "Works everywhere" },
    ],
  },
  {
    name: "ChatAway+",
    tagline: "Messaging Meets Travel.",
    description:
      "ChatAway+ combines the best of messaging with travel features — chat with friends while exploring the world. A messaging platform for the modern traveler and social connector.",
    status: "Coming Soon",
    statusColor: "text-brand-400",
    statusBg: "bg-brand-400/10 border-brand-400/20",
    link: "https://www.chatawayplus.com",
    ctaText: "Explore ChatAway+",
    ctaIcon: Compass,
    gradient: "from-brand-500 to-blue-500",
    shadowColor: "shadow-brand-600/20 hover:shadow-brand-500/30",
    features: [
      { icon: MessageCircle, text: "Rich messaging" },
      { icon: MapPin, text: "Travel features" },
      { icon: Shield, text: "End-to-end privacy" },
      { icon: Globe, text: "Global platform" },
    ],
  },
];

export default function ProductsSection() {
  return (
    <section id="products" className="relative py-24 sm:py-32">
      {/* Divider glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-brand-500/20 to-transparent" />

      {/* Background accent */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-brand-600/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-emerald-600/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-400 text-sm font-semibold tracking-widest uppercase">
            Our Products
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Two Powerful Apps.
            <br />
            <span className="text-gradient from-brand-400 to-emerald-400">
              One Indian Vision.
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Each product is designed with a unique purpose — together, they
            represent our commitment to revolutionizing communication from India.
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="glass-card p-8 sm:p-10 hover-lift group relative overflow-hidden"
            >
              {/* Gradient accent top */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${product.gradient}`}
              />

              {/* Status Badge */}
              <div
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${product.statusBg} mb-6`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                <span
                  className={`text-xs font-medium ${product.statusColor}`}
                >
                  {product.status}
                </span>
              </div>

              {/* Product Name */}
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                {product.name}
              </h3>
              <p
                className={`text-sm font-medium text-gradient bg-gradient-to-r ${product.gradient} mb-4`}
              >
                {product.tagline}
              </p>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Features */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {product.features.map((feature, fIndex) => (
                  <div
                    key={fIndex}
                    className="flex items-center gap-2.5 text-sm text-gray-300"
                  >
                    <feature.icon
                      size={16}
                      className="text-gray-500 flex-shrink-0"
                    />
                    {feature.text}
                  </div>
                ))}
              </div>

              {/* CTA */}
              <a
                href={product.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group/btn inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${product.gradient} text-white font-semibold rounded-xl transition-all duration-300 shadow-lg ${product.shadowColor}`}
              >
                <product.ctaIcon size={18} />
                {product.ctaText}
                <ArrowRight
                  size={16}
                  className="group-hover/btn:translate-x-1 transition-transform"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
