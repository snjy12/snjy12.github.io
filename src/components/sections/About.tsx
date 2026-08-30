"use client";

import { motion } from "framer-motion";
import { Code2, Database, Users, Globe, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function About() {
  const capabilities = [
    "Requirement analysis",
    "System design",
    "Development",
    "Database design",
    "API integration",
    "Testing",
    "Deployment",
    "Maintenance",
    "Troubleshooting",
    "Team leadership",
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            About Me
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Engineering with experience, responsibility, and business understanding
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left column - Profile */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Professional photo placeholder */}
            <div className="relative w-64 h-64 mx-auto lg:mx-0 rounded-2xl overflow-hidden border-4 border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-900">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-slate-300 dark:bg-slate-700 flex items-center justify-center">
                    <Code2 className="w-12 h-12 text-slate-600 dark:text-slate-400" />
                  </div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    Professional Photo
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 text-slate-700 dark:text-slate-300">
              <p className="text-lg leading-relaxed">
                I'm not only a programmer but someone who understands the complete software development lifecycle.
                With over 10 years of experience, I've worked across the entire stack of enterprise application development.
              </p>
              <p className="leading-relaxed">
                My expertise spans requirement analysis through deployment and long-term maintenance. I focus on building
                systems that are not only functional today but maintainable for years to come.
              </p>
            </div>

            {/* Capabilities grid */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              {capabilities.map((capability, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <span>{capability}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right column - Japan Experience & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Japan Experience Card */}
            <div className="p-8 rounded-2xl border-2 border-blue-200 dark:border-blue-900 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/30 dark:to-slate-900">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/50">
                  <Globe className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                    Currently Working in Japan 🇯🇵
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Bringing international software experience into the Japanese technology environment
                  </p>
                </div>
              </div>

              <div className="space-y-3 mt-6">
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Working in Japan has provided me with valuable experience including:
                </p>
                <ul className="space-y-2">
                  {[
                    "Japanese corporate culture",
                    "Team collaboration",
                    "Structured development processes",
                    "Business communication",
                    "Long-term system maintenance",
                    "Enterprise software environments",
                  ].map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Experience Highlights */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <Database className="w-8 h-8 text-slate-900 dark:text-slate-100 mb-3" />
                <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-2">
                  Database Expertise
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Deep experience with SQL Server, stored procedures, and query optimization
                </p>
              </div>

              <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <Users className="w-8 h-8 text-slate-900 dark:text-slate-100 mb-3" />
                <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-2">
                  Team Leadership
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Leading development teams and mentoring junior developers
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
