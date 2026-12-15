"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, GitBranch, ExternalLink, Sparkles } from "lucide-react";


export default function Hero() {
    return (
        <section
            id="about"
            className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-grid-pattern"
        >
            {/* Bagliori luminosi sullo sfondo */}
            <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-indigo-600/20 blur-[130px]" />
            <div className="pointer-events-none absolute bottom-10 right-10 w-[350px] h-[350px] rounded-full bg-cyan-500/10 blur-[120px]" />

            <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
                {/* Colonna Testo */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="lg:col-span-7 space-y-6"
                >
                    {/* Badge stato professionale */}
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-xs sm:text-sm text-zinc-300 shadow-inner">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                        </span>
                        <span>Web Developer</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
                        Ciao, sono{" "}
                        <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                            Giuseppe Giordano
                        </span>
                    </h1>

                    <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
                        Sviluppo applicazioni web moderne, veloci e curate nei dettagli.
                        Attualmente impegnato in progetti enterprise presso{" "}
                        <strong className="text-zinc-200 font-semibold">Accenture</strong>{" "}
                        (tramite MatrixConsulting), unisco solidità tecnica e attenzione
                        all&apos;esperienza utente per trasformare idee in prodotti digitali
                        concreti.
                    </p>

                    {/* Pulsanti CTA */}
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                        <a
                            href="#projects"
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25 transition hover:-translate-y-0.5"
                        >
                            Esplora i progetti
                            <ArrowRight className="w-4 h-4" />
                        </a>

                        <a
                            href="/cv.pdf"
                            download
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-zinc-200 transition hover:-translate-y-0.5"
                        >
                            <Download className="w-4 h-4 text-indigo-400" />
                            Scarica CV
                        </a>
                    </div>

                    {/* Link Social */}
                    <div className="flex items-center gap-5 pt-4 text-zinc-400">
                        <a
                            href="https://github.com/Peppino89"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm hover:text-white transition"
                        >
                            <GitBranch className="w-4 h-4" />
                            GitHub
                        </a>
                        <span className="text-zinc-700">•</span>
                        <a
                            href="https://www.linkedin.com/in/giuseppegiordano89"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm hover:text-white transition"
                        >
                            <ExternalLink className="w-4 h-4 text-sky-400" />
                            LinkedIn
                        </a>
                    </div>

                </motion.div>

                {/* Colonna Immagine Profilo con effetto luminoso */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="lg:col-span-5 flex justify-center"
                >
                    <div className="relative group">
                        {/* Alone sfumato rotante dietro la foto */}
                        <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-indigo-500 via-cyan-400 to-purple-600 opacity-60 blur-lg group-hover:opacity-90 transition duration-500" />

                        {/* Cornice foto */}
                        <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden border border-zinc-700/80 bg-zinc-900 shadow-2xl">
                            <Image
                                src="/profile.jpeg"
                                alt="Giuseppe Giordano - Web Developer"
                                fill
                                priority
                                className="object-cover object-[center_20%] scale-110 group-hover:scale-115 transition duration-500"
                            />


                        </div>

                        {/* Card fluttuante in basso a sinistra */}
                        <motion.div
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-5 -left-5 bg-zinc-900/95 backdrop-blur-md border border-zinc-800 px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3"
                        >
                            <div className="p-2 rounded-lg bg-indigo-500/15 text-indigo-400">
                                <Sparkles className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs text-zinc-400">Focus principale</p>
                                <p className="text-sm font-semibold text-white">
                                    Frontend & Full-Stack
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
