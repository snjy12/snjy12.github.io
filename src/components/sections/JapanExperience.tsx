"use client";

import { motion } from "framer-motion";

export default function JapanExperience() {
  const points = [
    {
      title: "Adaptation to Japanese Development Processes",
      description: "Working within structured testing paradigms, detailed documentation schemas, and strict quality assurance protocols common in enterprise systems in Japan."
    },
    {
      title: "Japanese Workplace Culture & Communication",
      description: "Effective communication and collaboration with local teammates and stakeholders, navigating corporate guidelines, and professional respect."
    },
    {
      title: "Continuous Japanese Language Learning",
      description: "Gradually studying Japanese syntax and vocabulary to better communicate technical requirements directly and review local specifications."
    },
    {
      title: "Interest in Technology & Business Practices",
      description: "Analyzing local system infrastructure requirements, understanding business constraints, and aligning solutions with organizational principles."
    }
  ];

  return (
    <section id="japan" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative h-[450px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 flex flex-col justify-end p-8"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent z-10"></div>
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-red-500/10 rounded-full blur-2xl"></div>

            <div className="absolute inset-x-0 bottom-0 top-1/3 flex items-end justify-between px-6 gap-2 z-0 opacity-40">
              <div className="w-[10%] h-[75%] bg-slate-800 rounded-t-lg"></div>
              <div className="w-[15%] h-[90%] bg-slate-700 rounded-t-lg"></div>
              <div className="w-[12%] h-[60%] bg-slate-800 rounded-t-lg"></div>
              <div className="w-[20%] h-[100%] bg-slate-750 rounded-t-lg"></div>
              <div className="w-[10%] h-[50%] bg-slate-800 rounded-t-lg"></div>
              <div className="w-[15%] h-[80%] bg-slate-700 rounded-t-lg"></div>
            </div>

            <div className="relative z-20 space-y-4">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-400">
                Japan-Based Engineering Experience
              </span>
              <h3 className="text-3xl font-bold text-white">
                Bridging International Practices with Local Engineering Projects
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Managing communication boundaries, analyzing complex specifications, and implementing reliable backend solutions within Japanese business requirements.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-mono font-bold uppercase tracking-wider mb-4">
                Engineering in Japan 🇯🇵
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                Bringing international software experience into the Japanese technology environment.
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Operating inside a Japanese workplace culture requires a specific blend of precision, quality commitment, and collaboration. I align my global technical experience with local processes to deliver stable enterprise software.
              </p>
            </div>

            <div className="grid gap-6">
              {points.map((point, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1">
                      {point.title}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
