"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Blog() {
  const articles = [
    {
      slug: "aspnet-mvc-vs-core",
      title: "ASP.NET MVC vs ASP.NET Core: An Enterprise Migration Perspective",
      date: "2026-08-15",
      category: "Frameworks",
      readTime: "8 min read",
      summary: "Key architectural differences, migration benefits, and step-by-step strategies for transitioning legacy enterprise applications from ASP.NET MVC to .NET Core.",
    },
    {
      slug: "sql-server-query-optimization",
      title: "SQL Server Query Optimization: Lessons from the Field",
      date: "2026-07-28",
      category: "Databases",
      readTime: "10 min read",
      summary: "Practical database optimization techniques including index design, parameter sniffing fixes, execution plan analysis, and avoiding nested loops in enterprise environments.",
    },
    {
      slug: "stored-procedures-vs-app-logic",
      title: "Stored Procedures vs. Application Logic: Designing the Data Layer",
      date: "2026-06-12",
      category: "Architecture",
      readTime: "7 min read",
      summary: "An in-depth debate on where business logic should reside. Balancing the performance of SQL execution against code maintainability, version control, and testability.",
    },
    {
      slug: "working-in-japan-software-engineer",
      title: "Working as a Software Engineer in Japan: Culture & Process",
      date: "2026-05-20",
      category: "Career",
      readTime: "6 min read",
      summary: "Insights into the Japanese software development ecosystem, corporate communication flow, structured testing processes, and navigating the cultural landscape as an international engineer.",
    }
  ];

  return (
    <section id="blog" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Technical Blog & Insights
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Insights on .NET architecture, SQL Server optimization, and engineering practices
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={article.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:shadow-lg transition-shadow"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-900 text-blue-600 dark:text-blue-400">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  {article.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {article.summary}
                </p>
              </div>

              <div className="pt-6">
                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 group"
                >
                  Read Article
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
