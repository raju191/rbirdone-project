"use client";

import { Target, TrendingUp, Heart } from "lucide-react";

const milestones = [
  {
    step: "01",
    title: "Build & Launch",
    description:
      "ChatApp+ is already live on Google Play Store. We're validating our core messaging technology with real users across India.",
    status: "Current",
  },
  {
    step: "02",
    title: "Scale Across India",
    description:
      "Grow our user base across Indian states, refine features based on real feedback, and deliver the most reliable messaging experience.",
    status: "In Progress",
  },
  {
    step: "03",
    title: "Go Global",
    description:
      "Take our messaging platforms to the global stage — becoming the first Indian messaging app to challenge global giants worldwide.",
    status: "Upcoming",
  },
];

export default function VisionSection() {
  return (
    <section id="vision" className="relative py-24 sm:py-32">
      {/* Divider glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-brand-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-400 text-sm font-semibold tracking-widest uppercase">
            Our Vision
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Where We&apos;re
            <br />
            <span className="text-gradient from-brand-400 to-brand-300">
              Heading Next
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Every great journey starts with a single step. Here&apos;s our roadmap
            to becoming India&apos;s first global messaging platform.
          </p>
        </div>

        {/* Vision Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl bg-brand-500/10 flex items-center justify-center mx-auto mb-4">
              <Target size={28} className="text-brand-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Our Mission</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Build India&apos;s most reliable, secure, and feature-rich messaging
              platforms that can compete on the global stage.
            </p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl bg-brand-500/10 flex items-center justify-center mx-auto mb-4">
              <TrendingUp size={28} className="text-brand-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Our Goal</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Become the go-to messaging platform for millions of users across
              India and the world, powered by Indian innovation.
            </p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl bg-brand-500/10 flex items-center justify-center mx-auto mb-4">
              <Heart size={28} className="text-brand-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Our Promise</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Privacy-first, user-focused, and always innovating — we build for
              the people, with the people.
            </p>
          </div>
        </div>

        {/* Roadmap */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-center text-2xl font-bold text-white mb-12">
            Our Roadmap
          </h3>
          <div className="space-y-6">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className="glass-card p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-6 hover-lift"
              >
                {/* Step Number */}
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500/20 to-brand-600/10 border border-brand-500/20 flex items-center justify-center">
                    <span className="text-brand-400 font-bold text-lg">
                      {milestone.step}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-xl font-semibold text-white">
                      {milestone.title}
                    </h4>
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        milestone.status === "Current"
                          ? "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20"
                          : milestone.status === "In Progress"
                          ? "bg-amber-400/10 text-amber-400 border border-amber-400/20"
                          : "bg-gray-400/10 text-gray-400 border border-gray-400/20"
                      }`}
                    >
                      {milestone.status}
                    </span>
                  </div>
                  <p className="text-gray-400 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
