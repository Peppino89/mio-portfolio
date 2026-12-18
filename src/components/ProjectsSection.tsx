"use client";

import { motion } from "framer-motion";
import { Code2, Server, GitBranch, ExternalLink } from 'lucide-react';
import { projects } from '../data/projects';

export default function ProjectSection() { 
    return (

        <section
            id="projects"
            aria-labelledby="project-title"
            className="relative px-6 py-20 sm:py-24"
        >
            <div className="max-w-6xl mx-auto">
                { /**Intestazione */}
                <div className="mb-12">
                    <span className="text-sky-400 font-semibold text-sm tracking-wider uppercase">
                       Progetti
                    </span>
                    <h2 id="projects-title" className="text-3xl sm:text-4xl font-bold text-white mt-2">
                    Dal codice alle applicazioni
                    </h2>
                    <p className="text-slate-400 mt-3 max-w-2xl leading-relaxed">
                        Una sezione dei miei progetti personali, tra interfacce frontend e API backend.
                  </p>
                </div>

                { /**Card */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.article
                            key={project.id}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex flex-col rounded-2xl border border-slate-800/80 bg-[#112240]/80 p-6 sm:p-8 shadow-xl hover:border-sky-500/40 transition-colors"
                        >
                            <div className="flex items-center justify-between gap-4 mb-6">
                                <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
                                    {project.category === 'Backend' ?
                                        (<Server className="w-6 h-6" aria-hidden="true"/>)
                                        :
                                        (<Code2 className="w-6 h-6" aria-hidden="true" />)
                                    

                                    }
                                </div>
                                <span className="text-xs font-semibold text-sky-300 bg-sky-500/10 rounded-full px-3 py-1">
                                    { project.category}
                              </span>
                            </div>
                            <h3 className="text-xl sm:text-2xl font-bold text-white">
                                {project.title}
                            </h3>
                            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-3">
                                {project.description}
                            </p>
                            { /**Tecnologie */}
                            <ul
                                aria-label="{`Tecnologie di ${project.title}`}"
                                className="flex flex-wrap gap-2 mt-6 mb-8"
                            >

                                {project.stack.map((tecnology) => (
                                    <li key={tecnology} className="px-3 py-1 rounded-lg bg-[#0a192f] border border-slate-700/70 text-xs text-slate-300">
                                        { tecnology }
                                    </li>
                                ))}
                            </ul>
                            { /**Link */}
                            <div className="mt-auto pt-5 border-t border-slate-700/60 flex flex-wrap items-center gap-5">
                                <a
                                    href={project.repositoryUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Codice sorgente di ${project.title} su GitHub`}
                                    className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
                                >
                                    <GitBranch className="w-4 h-4" aria-hidden="true" />
                                    Codice sorgente
                                </a>

                                {project.demoUrl && (
                                    <a
                                        href={project.demoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Apri la demo di ${project.title}`}
                                        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
                                    >
                                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                                        Demo
                                    </a>
                                )}
                                </div>
                        </motion.article>
                    ))}
               </div>
            </div>

        </section>

    );
}