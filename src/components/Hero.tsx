"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, GitBranch, ExternalLink, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      {/* Bagliori luminosi sullo sfondo */}
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-sky-500/15 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-10 right-10 w-[350px] h-[350px] rounded-full bg-cyan-400/10 blur-[120px]" />

      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Colonna Testo */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Badge stato professionale */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#112240]/90 border border-slate-700/80 text-xs sm:text-sm text-slate-200 shadow-inner">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span>Full Stack Developer • Web, API &amp; Cloud</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
            Ciao, sono{" "}
            <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-400 bg-clip-text text-transparent">
              Giuseppe Giordano
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Appassionato di informatica e programmazione, lavoro come{" "}
            <strong className="text-white font-semibold">
              Full Stack Developer
            </strong>{" "}
            tra frontend{" "}
            <strong className="text-sky-300 font-semibold">
              React, Next.js, Angular e TypeScript
            </strong>{" "}
            e backend{" "}
            <strong className="text-white font-semibold">
              Node.js e Java / Spring Boot
            </strong>{" "}
            su database relazionali e NoSQL. Abituato a lavorare in team Agile,
            disponibile in presenza, ibrido e full remote.
          </p>

          {/* Mantra / Motto personale */}
          <blockquote className="border-l-2 border-sky-400 pl-4 py-0.5 text-sm sm:text-base italic text-sky-200/90">
            &ldquo;Curiosità per capire come funzionano le cose, metodo per
            costruirle bene.&rdquo;
          </blockquote>

          {/* Pulsanti CTA */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-lg shadow-sky-500/25 transition hover:-translate-y-0.5"
            >
              Esplora i progetti
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold bg-[#112240] hover:bg-slate-800 border border-slate-700/80 text-slate-200 transition hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4 text-sky-400" />
              Scarica CV
            </a>
          </div>

          {/* Link Social */}
          <div className="flex items-center gap-5 pt-4 text-slate-400">
            <a
              href="https://github.com/Peppino89"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm hover:text-white transition"
            >
              <GitBranch className="w-4 h-4" />
              GitHub
            </a>
            <span className="text-slate-600">•</span>
            <a
              href="https://www.linkedin.com"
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
            <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-sky-500 via-cyan-300 to-blue-600 opacity-60 blur-lg group-hover:opacity-90 transition duration-500" />

            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden border border-slate-700/80 bg-[#112240] shadow-2xl">
              <Image
                src="/profile.jpg"
                alt="Giuseppe Giordano - Full Stack Web Developer"
                fill
                priority
                className="object-cover object-[center_20%] scale-110 group-hover:scale-115 transition duration-500"
              />
            </div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-5 -left-5 bg-[#112240]/95 backdrop-blur-md border border-slate-700/80 px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3"
            >
              <div className="p-2 rounded-lg bg-sky-500/15 text-sky-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Stack principale</p>
                <p className="text-sm font-semibold text-white">
                  React • Angular • Java
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
