"use client";

import { Building2, Flag, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Building2,
    title: "Registered in India",
    description:
      "Rbirdone Technologies Private Limited is a registered Indian company, committed to innovation from the heart of India.",
  },
  {
    icon: Rocket,
    title: "Product-Led Innovation",
    description:
      "We build products that solve real communication challenges — messaging apps designed for the modern, connected world.",
  },
  {
    icon: Flag,
    title: "India-First, World-Ready",
    description:
      "Our apps are crafted for Indian users first, then scaled globally — bringing Indian tech to the world stage.",
  },
  {
    icon: Users,
    title: "Built for Billions",
    description:
      "Our platforms are engineered to handle massive scale, ensuring every message reaches its destination reliably.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      {/* Divider glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-brand-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-400 text-sm font-semibold tracking-widest uppercase">
            About Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            An Indian Technology Company
            <br />
            <span className="text-gradient from-brand-400 to-brand-300">
              With a Global Vision
            </span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Rbirdone Technologies Private Limited was founded with one clear
            mission — to build India&apos;s first truly global messaging platform.
            We believe India deserves world-class communication tools, built by
            Indians, for everyone.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="glass-card p-6 sm:p-8 hover-lift group"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center mb-5 group-hover:bg-brand-500/20 transition-colors">
                <item.icon size={24} className="text-brand-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
