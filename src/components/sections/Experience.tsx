"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar, Award } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Project Lead / Senior Software Engineer",
      company: "Enterprise Software Solution & Integration",
      dates: "2015 — Present",
      location: "Japan 🇯🇵",
      responsibilities: [
        "Lead a development team of [Add team size here] software engineers, orchestrating task division and feature implementation",
        "Design and develop robust enterprise applications in the healthcare, billing, and system integration sectors",
        "Analyze complex business requirements and convert them into maintainable system architectures",
        "Perform detailed code reviews, maintaining clean standards across the codebase and mentoring junior developers",
        "Coordinate project tasks, communicate directly with clients and stakeholders on requirements, and deliver updates",
        "Troubleshoot business-critical production issues and perform query optimization on multi-terabyte SQL Server databases"
      ],
      technologies: [
        "C#",
        ".NET",
        "ASP.NET MVC",
        "ASP.NET Web Forms",
        "ASP.NET Web API",
        "SQL Server",
        "JavaScript",
        "Git",
        "SVN"
      ],
      achievements: [
        "Modernized legacy ASP.NET Web Forms applications to modern REST API layers, reducing system maintenance cost by [Add performance improvement here]",
        "Led database refactoring and query optimization campaigns, speeding up report generation time by [Add performance improvement here] for a system serving offline and online clinics",
        "Delivered billing workflows integration that processes transaction volumes totaling [Add measurable result here] monthly without latency regressions"
      ]
    },
    {
      role: "Senior .NET Developer",
      company: "Consulting & Enterprise Business Systems",
      dates: "2013 — 2015",
      location: "International / Remote",
      responsibilities: [
        "Designed and authored Web API endpoints and integrations with third-party web services",
        "Created complex stored procedures, triggers, custom functions, and optimized execution plans in SQL Server",
        "Developed responsive frontends using HTML5, CSS3, JavaScript, and jQuery for back-office systems"
      ],
      technologies: [
        "C#",
        "ASP.NET Web API",
        "SQL Server",
        "jQuery",
        "REST APIs",
        "Visual Studio"
      ],
      achievements: [
        "Integrated billing APIs with custom transaction verification pipelines, improving transaction error handling reliability by [Add measurable result here]",
        "Built enterprise dashboard using ASP.NET MVC and jQuery that is used by over [Add number of users here] administrators daily"
      ]
    }
  ];

  const careerStages = [
    {
      title: "Early Career",
      description: "Began coding with C# and .NET, building solid desktop and initial web applications."
    },
    {
      title: ".NET Developer",
      description: "Focused heavily on SQL Server database tuning, backend service development, and web frameworks."
    },
    {
      title: "Senior Developer",
      description: "Took responsibility for custom integrations, enterprise databases, and legacy refactoring."
    },
    {
      title: "Project Lead",
      description: "Started coordinating development sprints, conducting code reviews, and coaching engineers."
    },
    {
      title: "Japan Experience",
      description: "Adapted high engineering standards to the structured business environments and corporate culture of Japan."
    }
  ];

  return (
    <section id="experience" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Professional Experience
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            10+ years of engineering enterprise systems and leading teams
          </p>
        </motion.div>

        {/* Career Journey */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 text-center mb-8">
            Career Journey
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {careerStages.map((stage, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-800 text-center"
              >
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto mb-3 font-semibold text-sm">
                  {index + 1}
                </div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1 text-sm uppercase tracking-wider">
                  {stage.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4 md:ml-6 max-w-5xl mx-auto space-y-16 pl-8 md:pl-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <span className="absolute -left-12 md:-left-16 top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow ring-8 ring-slate-50 dark:ring-slate-900">
                <Briefcase className="h-4 w-4" />
              </span>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {exp.dates}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-blue-600" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="text-sm font-bold text-slate-700 dark:text-slate-300 tracking-wide uppercase bg-slate-100 dark:bg-slate-900 px-3 py-1 rounded inline-block">
                  {exp.company}
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Responsibilities
                  </h4>
                  <ul className="space-y-2 pl-4 list-disc text-slate-700 dark:text-slate-300">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Key Achievements
                  </h4>
                  <div className="grid gap-3">
                    {exp.achievements.map((ach, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950"
                      >
                        <Award className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-800 dark:text-slate-200">
                          {ach}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 text-xs font-semibold rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
