"use client";

import { ArrowRight, Globe, Smartphone } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-600/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-brand-400/8 rounded-full blur-[100px] animate-float [animation-delay:3s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/5 rounded-full blur-[140px]" />
      </div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm text-gray-300">
            Proudly Made in India
          </span>
          <span className="text-lg">🇮🇳</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-in-up">
          Building India&apos;s First
          <br />
          <span className="text-gradient from-brand-400 via-brand-300 to-brand-500">
            Global Messaging
          </span>
          <br />
          Platform
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-fade-in-up [animation-delay:0.2s]">
          Rbirdone Technologies is pioneering next-generation communication
          platforms that connect India with the world. Our messaging apps are
          redefining how people stay in touch.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up [animation-delay:0.4s]">
          <a
            href="https://www.chatapplus.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-brand-600 to-brand-500 text-white font-semibold rounded-2xl hover:from-brand-500 hover:to-brand-400 transition-all duration-300 shadow-xl shadow-brand-600/30 hover:shadow-brand-500/40 animate-pulse-glow"
          >
            <Smartphone size={20} />
            ChatApp+ — Live on Play Store
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>

          <a
            href="https://www.chatawayplus.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-8 py-4 glass text-white font-semibold rounded-2xl hover:bg-white/10 transition-all duration-300"
          >
            <Globe size={20} />
            Explore ChatAway+
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 sm:gap-12 max-w-xl mx-auto mt-16 animate-fade-in-up [animation-delay:0.6s]">
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-white">2</div>
            <div className="text-xs sm:text-sm text-gray-500 mt-1">Products</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-white">
              Live
            </div>
            <div className="text-xs sm:text-sm text-gray-500 mt-1">On Play Store</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-white">
              Global
            </div>
            <div className="text-xs sm:text-sm text-gray-500 mt-1">Ambition</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 rounded-full bg-white/40 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
