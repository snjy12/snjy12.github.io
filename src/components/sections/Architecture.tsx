"use client";

import { motion } from "framer-motion";
import { Server, Shield, Layers, Cpu, RefreshCw } from "lucide-react";

export default function Architecture() {
  const architecturalDetails = [
    {
      title: "Separation of Concerns",
      desc: "By isolating presentation, middleware, API integrations, and database schemas, systems become easier to maintain, test, and adapt over time.",
      icon: Layers,
    },
    {
      title: "Performance & Optimizations",
      desc: "Detailed profiling of SQL queries, implementation of stored procedures, caching, and lazy loading ensure fast backend responses.",
      icon: Cpu,
    },
    {
      title: "Security Foundations",
      desc: "Integrating proper role-based authentication, query parameterization to prevent SQL injection, and encrypted transit lines.",
      icon: Shield,
    },
    {
      title: "System Reusability",
      desc: "Designing logic into independent services and generic repositories allows multiple presentation models to share backend engines.",
      icon: RefreshCw,
    },
  ];

  const dbExpertisePoints = [
    "Database design & normalization (1NF, 2NF, 3NF)",
    "Writing high-performance T-SQL queries",
    "Developing stored procedures, triggers, & functions",
    "Managing ACID transactions & locking levels",
    "Index engineering, rebuilds, & execution plans analysis",
    "Resolving deadlocks & blocking issues",
    "Database backup, restore, & disaster recovery design",
    "Structured data migration & ETL processes",
  ];

  return (
    <section id="architecture" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            How I Build Enterprise Systems
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Clean architecture, database optimization, and high availability systems design
          </p>
        </motion.div>

        {/* System Architecture Flowcharts */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Flow 1 */}
          <div className="p-8 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-6 text-center uppercase tracking-wider">
              Layered Architecture
            </h3>
            <div className="flex flex-col gap-4 text-center">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-sm font-semibold">
                Presentation Layer
                <span className="block text-xs font-normal text-slate-500 mt-1">ASP.NET MVC / Web Forms</span>
              </div>
              <div className="w-0.5 h-6 bg-slate-300 dark:bg-slate-700 mx-auto"></div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-sm font-semibold">
                API / Application Layer
                <span className="block text-xs font-normal text-slate-500 mt-1">ASP.NET Web API</span>
              </div>
              <div className="w-0.5 h-6 bg-slate-300 dark:bg-slate-700 mx-auto"></div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-sm font-semibold">
                Business Logic Layer
                <span className="block text-xs font-normal text-slate-500 mt-1">C# Services | Validation</span>
              </div>
              <div className="w-0.5 h-6 bg-slate-300 dark:bg-slate-700 mx-auto"></div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-sm font-semibold">
                Data Access Layer
                <span className="block text-xs font-normal text-slate-500 mt-1">Repository Patterns</span>
              </div>
              <div className="w-0.5 h-6 bg-slate-300 dark:bg-slate-700 mx-auto"></div>
              <div className="p-4 rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/20 text-sm font-semibold">
                SQL Server
                <span className="block text-xs font-normal text-slate-500 mt-1">Stored Procedures | Functions</span>
              </div>
            </div>
          </div>

          {/* Flow 2 */}
          <div className="p-8 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-6 text-center uppercase tracking-wider">
              API Integration Flow
            </h3>
            <div className="flex flex-col gap-4 text-center">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-sm font-semibold">
                Client
                <span className="block text-xs font-normal text-slate-500 mt-1">Browser / Mobile</span>
              </div>
              <div className="w-0.5 h-6 bg-slate-300 dark:bg-slate-700 mx-auto"></div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-sm font-semibold">
                REST API
                <span className="block text-xs font-normal text-slate-500 mt-1">HTTP Routing</span>
              </div>
              <div className="w-0.5 h-6 bg-slate-300 dark:bg-slate-700 mx-auto"></div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-sm font-semibold">
                Authentication
                <span className="block text-xs font-normal text-slate-500 mt-1">JWT | API Keys</span>
              </div>
              <div className="w-0.5 h-6 bg-slate-300 dark:bg-slate-700 mx-auto"></div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-sm font-semibold">
                Business Services
                <span className="block text-xs font-normal text-slate-500 mt-1">Service Logic</span>
              </div>
              <div className="w-0.5 h-6 bg-slate-300 dark:bg-slate-700 mx-auto"></div>
              <div className="p-4 rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/20 text-sm font-semibold">
                SQL Server
                <span className="block text-xs font-normal text-slate-500 mt-1">Data Access</span>
              </div>
            </div>
          </div>
        </div>

        {/* Principles */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {architecturalDetails.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
                <Icon className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-3" />
                <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-2">{item.title}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Database Section */}
        <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs uppercase tracking-wider font-bold mb-4">
                <Server className="w-3.5 h-3.5" />
                Microsoft SQL Server
              </div>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                More Than Just Writing Queries
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                Enterprise systems rely heavily on fast databases. Throughout my career, I've treated database engineering
                as a first-class citizen—ensuring normalization, indexing schemas, and execution plans are fully tuned.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {dbExpertisePoints.map((point, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 flex-shrink-0"></span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-6 bg-slate-50 dark:bg-slate-900/50">
              <h4 className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-4">
                Database Diagnostic & Tuning Steps
              </h4>
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-white dark:bg-slate-950 rounded border border-slate-200 dark:border-slate-800">
                  <span className="text-blue-600 dark:text-blue-400 font-bold block mb-1">1. Identify Bottlenecks</span>
                  Analyze execution plans and query statistics to trace long-running queries or index scans.
                </div>
                <div className="p-3 bg-white dark:bg-slate-950 rounded border border-slate-200 dark:border-slate-800">
                  <span className="text-blue-600 dark:text-blue-400 font-bold block mb-1">2. Optimization & Index Design</span>
                  Create covering indexes, eliminate nested loops, convert tables into partitioned structures where needed.
                </div>
                <div className="p-3 bg-white dark:bg-slate-950 rounded border border-slate-200 dark:border-slate-800">
                  <span className="text-blue-600 dark:text-blue-400 font-bold block mb-1">3. Execution Plan Tuning</span>
                  Rewrite queries to leverage index seeks. Parameterize where possible to allow plan caching.
                </div>
                <div className="p-3 bg-white dark:bg-slate-950 rounded border border-slate-200 dark:border-slate-800">
                  <span className="text-blue-600 dark:text-blue-400 font-bold block mb-1">4. Lock & Transaction Verification</span>
                  Monitor blocking processes. Adjust transaction isolation levels to reduce contention.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
