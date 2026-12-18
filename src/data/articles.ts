export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Article = {
  slug: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  summary: string;
  sections: ArticleSection[];
};

export const articles: Article[] = [
  {
    slug: "aspnet-mvc-vs-core",
    title: "ASP.NET MVC vs ASP.NET Core: An Enterprise Migration Perspective",
    date: "2026-08-15",
    category: "Frameworks",
    readTime: "8 min read",
    summary:
      "Key architectural differences, migration benefits, and practical strategies for transitioning legacy enterprise applications from ASP.NET MVC to .NET Core.",
    sections: [
      {
        heading: "Why the distinction matters",
        paragraphs: [
          "ASP.NET MVC on the .NET Framework and ASP.NET Core share familiar concepts, but they are different application platforms. Core brings a modular hosting model, cross-platform support, built-in dependency injection, and a unified approach to building web APIs and user interfaces.",
          "For an enterprise system, the goal of a migration is not simply to change the target framework. It is to reduce operational constraints while preserving the behaviors that users and integrated systems rely on.",
        ],
      },
      {
        heading: "Plan the migration around dependencies",
        paragraphs: [
          "Start with an inventory of projects, packages, authentication flows, background jobs, database access, and external integrations. This reveals which parts can move directly and which depend on APIs or libraries that need replacement.",
          "A small vertical slice is a better first milestone than a large rewrite. It tests the deployment pipeline and architecture with a complete user-facing flow before the team commits to a broader migration.",
        ],
        bullets: [
          "Record the current runtime, package versions, and hosting assumptions.",
          "Separate business rules from framework-specific code where practical.",
          "Choose a low-risk feature to validate routing, data access, and deployment.",
          "Keep compatibility tests for important user and integration workflows.",
        ],
      },
      {
        heading: "Migrate incrementally and verify behavior",
        paragraphs: [
          "An incremental approach limits the size of each change and makes regressions easier to isolate. Teams can migrate a service or feature at a time, compare behavior, and use telemetry to identify problems that automated tests may not cover.",
          "The target architecture should be simpler to operate and maintain. Treat the migration as an opportunity to remove obsolete dependencies, clarify ownership boundaries, and improve deployment repeatability without changing unrelated business behavior.",
        ],
      },
    ],
  },
  {
    slug: "sql-server-query-optimization",
    title: "SQL Server Query Optimization: Lessons from the Field",
    date: "2026-07-28",
    category: "Databases",
    readTime: "10 min read",
    summary:
      "Practical database optimization techniques including index design, parameter sensitivity, execution plan analysis, and reducing unnecessary work in enterprise queries.",
    sections: [
      {
        heading: "Measure before tuning",
        paragraphs: [
          "A slow query is a symptom, not a diagnosis. First establish which requests are slow, how often they run, how many rows they process, and whether the delay is caused by CPU, reads, blocking, or application-side work.",
          "Capture a repeatable baseline before changing indexes or query text. Without one, a change that feels faster in a small test may make the production workload less predictable.",
        ],
      },
      {
        heading: "Design indexes for real workloads",
        paragraphs: [
          "Indexes can reduce reads, but every additional index also consumes storage and adds work to writes. Build them around the columns and access patterns used by important queries rather than adding one for every predicate.",
        ],
        bullets: [
          "Check whether existing indexes already cover the query.",
          "Use key columns for the filtering and ordering pattern, then include only useful projected columns.",
          "Review write overhead and index maintenance alongside read improvements.",
          "Validate index changes against representative data volumes.",
        ],
      },
      {
        heading: "Read execution plans as evidence",
        paragraphs: [
          "An execution plan helps explain how SQL Server expects to retrieve and combine rows. Look for large estimated-versus-actual row differences, repeated lookups, spills, and scans over much larger sets than the result requires.",
          "The plan is a guide, not a scorecard. A scan can be the right choice for a small table, and a seek is not automatically efficient if it is repeated many times.",
        ],
      },
      {
        heading: "Validate the improvement",
        paragraphs: [
          "Test with representative parameters and data distributions, then compare duration, logical reads, CPU, and concurrency effects. Check correctness as well as speed: query rewrites must preserve null handling, ordering requirements, and transaction behavior.",
          "Keep the change understandable and document what workload it improves. That makes future tuning safer when data volumes and product requirements evolve.",
        ],
      },
    ],
  },
  {
    slug: "stored-procedures-vs-app-logic",
    title: "Stored Procedures vs. Application Logic: Designing the Data Layer",
    date: "2026-06-12",
    category: "Architecture",
    readTime: "7 min read",
    summary:
      "A practical look at where business logic belongs, balancing database performance with code maintainability, version control, and testability.",
    sections: [
      {
        heading: "Choose based on ownership and responsibility",
        paragraphs: [
          "There is no universal rule that business logic belongs entirely in the database or entirely in the application. The right boundary depends on who owns the behavior, how it is tested, and whether it is fundamentally about data consistency or broader business workflows.",
          "The important thing is to avoid splitting one rule across layers in a way that makes it unclear which implementation is authoritative.",
        ],
      },
      {
        heading: "Where stored procedures fit",
        paragraphs: [
          "Stored procedures can be useful for set-based operations, carefully controlled data updates, and queries that benefit from keeping a well-defined operation close to the data. They can also provide a stable interface for consumers when the database team owns that contract.",
        ],
        bullets: [
          "Use them for data-intensive operations where measured performance justifies the choice.",
          "Keep parameters and result shapes explicit and documented.",
          "Version and deploy procedure changes through the same review process as application code.",
        ],
      },
      {
        heading: "Where application logic fits",
        paragraphs: [
          "Application code is often the clearer home for orchestration, domain decisions, and rules that need rich unit testing or integration with other services. Keeping those behaviors in the application can make dependencies and change history easier to follow.",
          "A thin data-access layer can make database calls easier to test without hiding the shape or cost of the underlying queries.",
        ],
      },
      {
        heading: "Make the boundary explicit",
        paragraphs: [
          "A balanced design keeps data integrity close to the database while keeping business workflows in the application. Document the contract between the two, test it from both sides, and avoid implementing the same rule twice.",
          "When performance becomes a concern, measure the actual workload and move only the specific operation that benefits. Clear ownership is more valuable than choosing a layer based on habit.",
        ],
      },
    ],
  },
  {
    slug: "working-in-japan-software-engineer",
    title: "Working as a Software Engineer in Japan: Culture & Process",
    date: "2026-05-20",
    category: "Career",
    readTime: "6 min read",
    summary:
      "Reflections on communication, planning, quality practices, and adapting to a new professional environment as an international engineer in Japan.",
    sections: [
      {
        heading: "Communication is part of delivery",
        paragraphs: [
          "Working across languages and cultural expectations makes clear communication especially valuable. Confirming the goal, constraints, and decision owner early can prevent a technically correct solution from missing the business need.",
          "Written summaries help teams keep context across meetings and time zones. Record decisions, open questions, and next actions in a format that teammates can review later.",
        ],
      },
      {
        heading: "Planning and review build shared confidence",
        paragraphs: [
          "Structured planning and review can make responsibilities and quality expectations visible. Breaking work into small deliverables gives the team regular opportunities to surface risks and adjust before they become expensive.",
          "A useful review focuses on intent as well as implementation: what behavior is changing, how it will be tested, and what the operational impact might be.",
        ],
      },
      {
        heading: "Treat quality as a team activity",
        paragraphs: [
          "Testing is most effective when it is part of the development workflow rather than a final handoff. Automated checks, clear acceptance criteria, and practical feedback loops help engineers share responsibility for dependable releases.",
          "When a process is unfamiliar, ask how it supports the team's goals before proposing changes. This creates room to learn local context while still contributing ideas from previous experience.",
        ],
      },
      {
        heading: "A practical approach for international engineers",
        paragraphs: [
          "Be explicit about assumptions, invite clarification, and make progress visible. These habits help bridge differences in language and working style without relying on stereotypes or guesswork.",
          "The most sustainable way to adapt is to combine respect for established practices with thoughtful, evidence-based improvements. Strong engineering outcomes come from the whole team understanding both the system and the people who depend on it.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug);
}
