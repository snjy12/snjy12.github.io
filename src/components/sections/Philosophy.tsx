"use client";

import { motion } from "framer-motion";
import { BookOpen, ShieldCheck, HeartHandshake, Eye } from "lucide-react";

export default function Philosophy() {
  const principles = [
    {
      number: "01",
      title: "Understand Before Building",
      tagline: "Good software begins with understanding the business problem.",
      description:
        "Writing code is only part of the job. I spend time collaborating with stakeholders to clarify requirements, identify edge cases, and design the correct solution before starting implementation.",
      icon: BookOpen,
    },
    {
      number: "02",
      title: "Keep Systems Maintainable",
      tagline: "Code should be understandable not only today, but years later.",
      description:
        "Code standard consistency, clear documentation, and clean architecture are essential. I write code that teammates can easily read, modify, and extend as business requirements evolve.",
      icon: Eye,
    },
    {
      number: "03",
      title: "Design for Reliability",
      tagline: "Enterprise systems must be predictable, secure and resilient.",
      description:
        "Robust error handling, thorough query optimization, and structured logging prevent outages. I build fail-safes into backend logic and databases to ensure high uptime and data integrity.",
      icon: ShieldCheck,
    },
    {
      number: "04",
      title: "Share Knowledge",
      tagline: "Strong teams grow through mentoring, documentation and code review.",
      description:
        "I regularly lead code reviews, document architectures, and mentor junior developers to build a culture of continuous learning and high development standards within the engineering team.",
      icon: HeartHandshake,
    },
  ];

  return (
    <section id="philosophy" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            How I Engineer
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            My core engineering philosophy for building enterprise software
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-700 transition-all group"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-mono font-bold tracking-widest text-blue-600">
                    {principle.number}
                  </span>
                  <Icon className="w-6 h-6 text-slate-400 group-hover:text-blue-600 transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                  {principle.title}
                </h3>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">
                  &ldquo;{principle.tagline}&rdquo;
                </p>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {principle.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
