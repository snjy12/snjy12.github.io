"use client";

import { motion } from "framer-motion";
import {
  Server,
  Database,
  Layout,
  Wrench,
  Code2,
  Users
} from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Backend",
      icon: Server,
      skills: [
        "C#",
        ".NET Core",
        ".NET Framework",
        "C#",
        "RESTful APIs",
        "Microservices",
        "Database Design",
        "ASP.NET",
        "ASP.NET MVC",
        "ASP.NET Web Forms",
        "ASP.NET Web API",
        "REST API"
      ]
    },
    {
      title: "Database",
      icon: Database,
      skills: [
        "Microsoft SQL Server",
        "T-SQL",
        "Stored Procedures",
        "Functions",
        "Database Design",
        "Query Optimization"
      ]
    },
    {
      title: "Frontend",
      icon: Layout,
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "jQuery",
        "Responsive Web Design"
      ]
    },
    {
      title: "Tools",
      icon: Wrench,
      skills: [
        "Visual Studio",
        "Git",
        "SVN",
        "Postman",
        "SQL Server Management Studio"
      ]
    },
    {
      title: "Engineering",
      icon: Code2,
      skills: [
        "API Integration",
        "System Architecture",
        "Debugging",
        "Performance Optimization",
        "Legacy Modernization",
        "Code Review",
        "Testing"
      ]
    },
    {
      title: "Leadership",
      icon: Users,
      skills: [
        "Project Leadership",
        "Team Management",
        "Mentoring",
        "Requirement Analysis",
        "Technical Documentation",
        "Stakeholder Communication"
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Technical Expertise
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            A decade of experience with enterprise technologies and development practices
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                    <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1.5 text-sm font-medium rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
