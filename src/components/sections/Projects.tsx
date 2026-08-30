"use client";

import { motion } from "framer-motion";
import { ExternalLink, ArrowRight, Server, Database, Code, Shield, Zap } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      id: "hospital-management",
      title: "Hospital & Doctor Management System",
      category: "Enterprise Healthcare",
      tagline: "Enterprise healthcare management platform for hospital operations",
      description:
        "Comprehensive enterprise system designed to manage hospital operations, doctors, patients, appointments, and complex administrative workflows across multiple departments.",
      businessProblem:
        "Healthcare facilities needed a unified system to coordinate patient records, doctor schedules, appointments, billing, and administrative operations while maintaining HIPAA-like compliance and audit trails.",
      myResponsibility: [
        "Backend development using ASP.NET MVC and Web Forms",
        "Database architecture and stored procedure development",
        "RESTful API development for mobile and third-party integrations",
        "Business logic implementation for complex healthcare workflows",
        "System maintenance and bug resolution",
        "Requirement analysis with healthcare administrators"
      ],
      architecture: {
        layers: [
          "ASP.NET MVC / Web Forms (Presentation)",
          "ASP.NET Web API (Service Layer)",
          "Business Logic Layer (C#)",
          "Data Access Layer",
          "SQL Server (Database)"
        ]
      },
      technologies: [
        "C#",
        "ASP.NET MVC",
        "ASP.NET Web Forms",
        "ASP.NET Web API",
        "SQL Server",
        "JavaScript",
        "jQuery"
      ],
      challenges: [
        "Designing reliable workflows for complex hospital and doctor management operations",
        "Ensuring data integrity across patient records, appointments, and billing systems",
        "Optimizing database queries for report generation with large patient datasets",
        "Implementing role-based access control for different user types (admins, doctors, nurses, staff)"
      ],
      myContribution:
        "Led backend and database development, implemented critical workflows, and ensured system reliability. [Add specific measurable outcomes when available]",
      confidential: true
    },
    {
      id: "billboardplanet",
      title: "BillboardPlanet — Billing & API Integration",
      category: "Financial / Billing",
      tagline: "Business system with third-party API integration and billing workflows",
      description:
        "Enterprise billing system featuring external API integration, complex transaction processing, automated billing workflows, and financial reporting capabilities.",
      businessProblem:
        "The business needed to integrate multiple third-party billing APIs, process transactions reliably, handle edge cases in payment workflows, and generate accurate financial reports.",
      myResponsibility: [
        "Third-party API integration and error handling",
        "SQL Server stored procedures and functions for billing logic",
        "Transaction processing and data validation",
        "Financial reporting query optimization",
        "API response logging and monitoring"
      ],
      architecture: {
        layers: [
          "External API (Third-party)",
          "Integration Layer (C# / ASP.NET)",
          "Business Logic",
          "SQL Server (Stored Procedures / Functions)",
          "Billing / Reporting"
        ]
      },
      technologies: [
        "C#",
        "ASP.NET Web API",
        "SQL Server",
        "Stored Procedures",
        "Functions",
        "REST APIs",
        "JSON"
      ],
      challenges: [
        "Handling API failures and implementing retry logic",
        "Ensuring transaction consistency across multiple systems",
        "Processing high-volume billing data efficiently",
        "Implementing comprehensive error logging for debugging production issues"
      ],
      myContribution:
        "Developed the API integration layer, wrote complex stored procedures for billing calculations, and optimized database performance. [Add specific performance improvements when available]",
      confidential: true
    },
    {
      id: "enterprise-platform",
      title: "Enterprise Management Platform",
      category: "Management Systems",
      tagline: "Scalable enterprise platform with user management and business workflows",
      description:
        "Large-scale enterprise platform featuring user management, role-based access control, complex business workflows, reporting, and API integrations.",
      businessProblem:
        "Organization required a centralized platform to manage users, roles, permissions, business processes, and generate reports while integrating with existing systems.",
      myResponsibility: [
        "User and role management system development",
        "Business workflow implementation",
        "Database design and optimization",
        "API development for system integrations",
        "Report generation and data export features",
        "Performance optimization"
      ],
      architecture: {
        layers: [
          "Presentation Layer (ASP.NET MVC)",
          "API / Application Layer",
          "Business Logic",
          "Data Access Layer",
          "SQL Server"
        ]
      },
      technologies: [
        "C#",
        "ASP.NET MVC",
        "ASP.NET Web API",
        "SQL Server",
        "JavaScript",
        "jQuery",
        "Entity Framework"
      ],
      challenges: [
        "Designing scalable role-based access control",
        "Optimizing complex reporting queries",
        "Maintaining backwards compatibility during feature additions",
        "Ensuring system performance with growing user base"
      ],
      myContribution:
        "Contributed to system architecture, implemented core features, and optimized database performance. [Add specific metrics when available]",
      confidential: true
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Project Showcase
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Engineering case studies from healthcare, billing, and enterprise systems
          </p>
        </motion.div>

        {/* Confidentiality Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 p-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50"
        >
          <p className="text-sm text-slate-600 dark:text-slate-400 text-center">
            <Shield className="w-4 h-4 inline-block mr-2" />
            Selected projects contain confidential business information. Technical descriptions have been generalized to respect client and employer confidentiality.
          </p>
        </motion.div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-950"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-lg text-slate-600 dark:text-slate-400">
                    {project.tagline}
                  </p>
                </div>
              </div>

              <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Business Problem */}
              <div className="mb-6">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-2">
                  <Code className="w-4 h-4" />
                  Business Problem
                </h4>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.businessProblem}
                </p>
              </div>

              {/* Architecture */}
              <div className="mb-6">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                  <Server className="w-4 h-4" />
                  System Architecture
                </h4>
                <div className="space-y-2">
                  {project.architecture.layers.map((layer, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="flex-1 p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm font-medium text-slate-800 dark:text-slate-200 text-center">
                        {layer}
                      </div>
                      {idx < project.architecture.layers.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* My Responsibility */}
              <div className="mb-6">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  My Responsibility
                </h4>
                <ul className="space-y-1 pl-4 list-disc text-slate-700 dark:text-slate-300">
                  {project.myResponsibility.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* Technical Challenges */}
              <div className="mb-6">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Technical Challenges
                </h4>
                <ul className="space-y-1 pl-4 list-disc text-slate-700 dark:text-slate-300">
                  {project.challenges.map((challenge, idx) => (
                    <li key={idx}>{challenge}</li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                  <Database className="w-4 h-4" />
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 text-sm font-semibold rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* My Contribution */}
              <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
                <h4 className="text-sm font-bold uppercase tracking-wider text-blue-900 dark:text-blue-300 mb-2">
                  My Contribution
                </h4>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.myContribution}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
