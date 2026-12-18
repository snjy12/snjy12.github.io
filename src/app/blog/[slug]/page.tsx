import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticleBySlug } from "@/data/articles";

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: "Article not found" };
  }

  return {
    title: `${article.title} | Sanjaya Prasad Chaudhary`,
    description: article.summary,
  };
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${article.date}T00:00:00Z`));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="border-b border-blue-800 bg-blue-900 text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <Link href="/" className="font-semibold tracking-tight">
            Sanjaya Prasad Chaudhary
          </Link>
          <Link
            href="/#blog"
            className="text-sm font-medium text-blue-100 transition-colors hover:text-white"
          >
            Back to Technical Blog &amp; Insights
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <Link
          href="/#blog"
          className="text-sm font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-300 dark:hover:text-blue-200"
        >
          All articles
        </Link>

        <article className="mt-8">
          <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
            <span className="rounded-full bg-blue-100 px-3 py-1 font-semibold text-blue-800 dark:bg-blue-950 dark:text-blue-200">
              {article.category}
            </span>
            <time dateTime={article.date}>{formattedDate}</time>
            <span>{article.readTime}</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-6 border-l-4 border-blue-600 pl-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            {article.summary}
          </p>

          <div className="mt-12 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-7 text-slate-700 dark:text-slate-300">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-5 list-disc space-y-2 pl-6 text-base leading-7 text-slate-700 dark:text-slate-300 marker:text-blue-600">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>

        <footer className="mt-16 border-t border-slate-200 pt-8 dark:border-slate-800">
          <p className="text-slate-600 dark:text-slate-400">
            Have a question or want to discuss an engineering challenge?
          </p>
          <Link
            href="/#contact"
            className="mt-3 inline-flex font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-300 dark:hover:text-blue-200"
          >
            Get in touch
          </Link>
        </footer>
      </main>
    </div>
  );
}
