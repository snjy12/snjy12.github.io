"use client";

import { motion } from "framer-motion";
import { MapPin, Download, Mail, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:28px_28px]"></div>

      {/* Japanese-inspired accent elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-sky-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-8">
          {/* Location badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/10 backdrop-blur-sm">
              <MapPin className="w-4 h-4 text-sky-300" />
              <span className="text-sm font-semibold text-white/90">
                Based in Japan 🇯🇵
              </span>
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white">
              Senior Full-Stack Engineer
            </h1>
            <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-blue-100 max-w-4xl mx-auto">
              Building Reliable Systems for Real-World Business
            </p>
          </motion.div>

          {/* Japanese subtitle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-2"
          >
            <p className="text-lg sm:text-xl text-blue-100/90 font-light">
              10年以上の経験を持つ .NET Core / Next.js エンジニア
            </p>
          </motion.div>

          {/* Supporting text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-slate-200 max-w-3xl mx-auto leading-relaxed"
          >
            I design and deliver enterprise applications using C#, .NET Core, Next.js, TypeScript and Microsoft SQL Server,
            from technical architecture and database design through implementation, team leadership and delivery.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto pt-8"
          >
            {[
              { label: "Years Experience", value: "10+" },
              { label: "Specialization", value: "Full-Stack" },
              { label: "Role", value: "Project Lead" },
              { label: "Location", value: "Japan 🇯🇵" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
              >
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
          >
            <Link
              href="/#projects"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-sky-300 text-blue-950 font-semibold hover:bg-sky-200 transition-all shadow-lg shadow-blue-950/20 hover:shadow-xl group"
            >
              View My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="/cv/CV_Sanjaya_Prasad_Chaudhary_Engineer.pdf"
              download
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-white/25 bg-white/5 text-white font-semibold hover:bg-white/10 transition-all"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-white/15 text-slate-200 font-semibold hover:border-white/40 hover:bg-white/5 transition-all"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-slate-400">
          <span className="text-xs uppercase tracking-wider font-semibold">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border-2 border-slate-400 flex items-start justify-center p-1"
          >
            <div className="w-1 h-2 bg-slate-400 rounded-full"></div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
