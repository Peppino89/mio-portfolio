"use client";

"use client";

import { motion, useReducedMotion } from "framer-motion";
import { experiences } from "@/data/experiences";

export default function ExperienceSection() {
    const reduceMotion = useReducedMotion();

    return (
        <section
            id="experience"
            aria-labelledby="experience-title"
            className="relative px-6 py-20 sm:py-24"
        >
            <div className="max-w-6xl mx-auto">
                {/* Intestazione */}
                <div className="mb-12">
                    <span className="text-sky-400 font-semibold text-sm tracking-wider uppercase">
                        Esperienza
                    </span>

                    <h2
                        id="experience-title"
                        className="text-3xl sm:text-4xl font-bold text-white mt-2"
                    >
                        Esperienze & Tecnologie
                    </h2>

                    <p className="text-slate-400 mt-3 max-w-2xl leading-relaxed">
                        Il mio percorso tra sviluppo frontend, backend
                        e integrazione di sistemi.
                    </p>
                </div>

                {/* Timeline */}
                <ol className="relative ml-2 border-l border-slate-800 space-y-8">
                    {experiences.map((experience, index) => (
                        <motion.li
                            key={experience.id}
                            initial={
                                reduceMotion ? false : { opacity: 0, y: 20 }
                            }
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.45, delay: index * 0.08 }}
                            className="relative pl-6 sm:pl-10"
                        >
                            {/* Punto sulla linea */}
                            <span
                                aria-hidden="true"
                                className={`absolute -left-1.5 top-8 w-3 h-3 rounded-full border border-sky-400 ${experience.current
                                        ? "bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.5)]"
                                        : "bg-[#050d1a]"
                                    }`}
                            />

                            <article
                                className={`rounded-2xl border bg-[#112240]/80 p-6 sm:p-8 ${experience.current
                                        ? "border-sky-500/40"
                                        : "border-slate-800/80"
                                    }`}
                            >
                                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                    <p className="text-sm font-medium text-slate-400">
                                        {experience.period}
                                    </p>

                                    {experience.current && (
                                        <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-300">
                                            <span
                                                aria-hidden="true"
                                                className="w-1.5 h-1.5 rounded-full bg-sky-400"
                                            />
                                            In corso
                                        </span>
                                    )}
                                </div>

                                <h3 className="text-xl sm:text-2xl font-bold text-white">
                                    {experience.role}
                                </h3>

                                <p className="mt-2 text-sm sm:text-base font-medium text-sky-300">
                                    {experience.company}
                                </p>

                                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                                    {experience.description}
                                </p>

                                {experience.stack.length > 0 && (
                                    <div className="mt-6">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                            {experience.current
                                                ? "Stack del progetto"
                                                : "Tecnologie utilizzate"}
                                        </p>

                                        <ul className="flex flex-wrap gap-2 mt-3">
                                            {experience.stack.map((technology) => (
                                                <li
                                                    key={technology}
                                                    className="rounded-lg border border-slate-700/70 bg-[#0a192f] px-3 py-1 text-xs text-slate-300"
                                                >
                                                    {technology}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </article>
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>
    );
}