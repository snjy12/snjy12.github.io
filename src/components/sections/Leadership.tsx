"use client";

import { motion } from "framer-motion";
import { Users, GitBranch, MessageSquare, Code2, Award, Target, ArrowRight } from "lucide-react";

export default function Leadership() {
  const leadershipResponsibilities = [
    {
      title: "Team Coordination",
      description: "Organizing sprint planning, daily standups, and coordinating feature development across team members",
      icon: Users
    },
    {
      title: "Code Reviews",
      description: "Conducting thorough code reviews to maintain quality standards and share knowledge across the team",
      icon: Code2
    },
    {
      title: "Technical Decisions",
      description: "Making architectural decisions, selecting technologies, and defining development standards",
      icon: Target
    },
    {
      title: "Mentoring",
      description: "Training junior developers through pair programming, code reviews, and technical guidance",
      icon: MessageSquare
    }
  ];

  const modernizationSteps = [
    {
      phase: "Understanding Existing Code",
      description: "Analyze current architecture, dependencies, and identify technical debt without disrupting production",
      color: "blue"
    },
    {
      phase: "Reducing Technical Debt",
      description: "Refactor problematic code sections, improve naming conventions, and add documentation incrementally",
      color: "blue"
    },
    {
      phase: "API Modernization",
      description: "Extract business logic into RESTful APIs, enabling mobile apps and third-party integrations",
      color: "blue"
    },
    {
      phase: "Database Optimization",
      description: "Optimize queries, add proper indexes, and migrate stored procedures for better performance",
      color: "blue"
    },
    {
      phase: "Maintainable Architecture",
      description: "Establish clear separation of concerns, making the system easier to test and extend long-term",
      color: "blue"
    }
  ];

  return (
    <section id="leadership" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Leadership Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Engineering Leadership
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Leading teams, mentoring developers, and making technical decisions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {leadershipResponsibilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:shadow-lg transition-shadow"
              >
                <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30 w-fit mb-4">
                  <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Key Leadership Activities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 mb-24"
        >
          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-6 text-center">
            Project Lead Responsibilities
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Planning & Delivery
              </h4>
              <ul className="space-y-2 pl-7 text-sm text-slate-700 dark:text-slate-300">
                <li>• Task assignment and sprint planning</li>
                <li>• Development timeline estimation</li>
                <li>• Delivery coordination with stakeholders</li>
                <li>• Quality control and testing oversight</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Technical Oversight
              </h4>
              <ul className="space-y-2 pl-7 text-sm text-slate-700 dark:text-slate-300">
                <li>• Architectural decisions and patterns</li>
                <li>• Code review and standards enforcement</li>
                <li>• Technical documentation</li>
                <li>• Knowledge sharing and team training</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Legacy Modernization Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Modernizing the Systems Businesses Already Depend On
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Experience working with older technologies and gradually modernizing enterprise systems
          </p>
        </motion.div>

        {/* Modernization Flow */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-12">
            <div className="px-6 py-3 rounded-lg border-2 border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 font-semibold text-center">
              Legacy ASP.NET
            </div>
            <ArrowRight className="w-6 h-6 text-slate-400 rotate-90 md:rotate-0" />
            <div className="px-6 py-3 rounded-lg border-2 border-blue-300 dark:border-blue-700 bg-blue-50 dark:bg-blue-950/20 font-semibold text-center">
              Refactoring
            </div>
            <ArrowRight className="w-6 h-6 text-slate-400 rotate-90 md:rotate-0" />
            <div className="px-6 py-3 rounded-lg border-2 border-blue-300 dark:border-blue-700 bg-blue-50 dark:bg-blue-950/20 font-semibold text-center">
              API Layer
            </div>
            <ArrowRight className="w-6 h-6 text-slate-400 rotate-90 md:rotate-0" />
            <div className="px-6 py-3 rounded-lg border-2 border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-950/20 font-semibold text-center">
              Modern Architecture
            </div>
          </div>
        </div>

        {/* Modernization Steps */}
        <div className="space-y-6">
          {modernizationSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex gap-4 items-start p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                {index + 1}
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
                  {step.phase}
                </h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modernization Principles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/20 dark:to-slate-950"
        >
          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-6">
            Modernization Philosophy
          </h3>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-slate-700 dark:text-slate-300">
            <div className="space-y-3">
              <p><strong className="text-slate-900 dark:text-slate-100">Incremental Migration:</strong> Avoid big-bang rewrites. Refactor piece by piece while keeping the system running.</p>
              <p><strong className="text-slate-900 dark:text-slate-100">Understanding First:</strong> Study existing business logic before making changes. Don't assume the old code is wrong.</p>
            </div>
            <div className="space-y-3">
              <p><strong className="text-slate-900 dark:text-slate-100">API-First Approach:</strong> Extract logic into APIs to enable future mobile and third-party integrations.</p>
              <p><strong className="text-slate-900 dark:text-slate-100">Improve Maintainability:</strong> Focus on making code easier to understand and modify for future developers.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
