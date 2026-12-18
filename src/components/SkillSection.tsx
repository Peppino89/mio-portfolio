"use client";

import { motion } from "framer-motion";
import { Code2, Server, Wrench } from "lucide-react";

type Skill = {
    name: string;
    level: number; // da 0 a 100
    label: string;
};

type SkillCategory = {
    title: string;
    icon: React.ReactNode;
    skills: Skill[];
};

const skillCategories: SkillCategory[] = [
    {
        title: "Frontend Development",
        icon: <Code2 className="w-5 h-5 text-sky-400" />,
        skills: [
            { name: "HTML5 & CSS3", level: 75, label: "Solido" },
            { name: "JavaScript / TypeScript", level: 65, label: "Intermedio" },
            { name: "Angular", level: 65, label: "Intermedio" },
            { name: "React", level: 60, label: "Intermedio" },
            { name: "Next.js", level: 40, label: "In apprendimento" },
            { name: "Tailwind CSS", level: 30, label: "In apprendimento" },
        ],
    },
    {
        title: "Backend & Programmazione",
        icon: <Server className="w-5 h-5 text-cyan-400" />,
        skills: [
            { name: "Java / Spring Boot", level: 65, label: "Intermedio" },
            { name: "Node.js / REST API", level: 60, label: "Intermedio" },
            { name: "SQL / Database relazionali", level: 55, label: "Intermedio" },
        ],
    },
    {
        title: "Strumenti & Workflow",
        icon: <Wrench className="w-5 h-5 text-indigo-400" />,
        skills: [
            { name: "Git & GitHub", level: 70, label: "Solido" },
            { name: "Agile / Scrum", level: 60, label: "Esperienza in team" },
        ],
    },
];

export default function SkillsSection() {
    return (
        <section id="skills" className="py-5 px-6 relative">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5 }}
                    className="mb-14"
                >
                    <span className="text-sky-400 font-semibold text-sm tracking-wider uppercase">
                        Competenze Tecniche
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                        Linguaggi & Tecnologie
                    </h2>
                    <p className="text-slate-400 mt-3 max-w-2xl">
                        Le tecnologie che utilizzo nei progetti personali e nelle esperienze
                        professionali, insieme a quelle che sto approfondendo.
                    </p>
                </motion.div>
                {/* Breve storia personale */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.05 }}
                    className="mb-12 bg-[#112240]/60 border border-slate-800/80 rounded-2xl p-6 sm:p-7"
                >
                    <h3 className="text-base font-bold text-sky-400 uppercase tracking-wider mb-2">
                        La mia storia
                    </h3>
                    <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                        Quello che è iniziato come curiosità per il mondo dell&apos;informatica e
                        per capire come nascono le applicazioni dietro uno schermo è diventato il
                        mio percorso professionale. Tra studi in Informatica, esperienze in
                        contesti strutturati come Capgemini e Accenture e percorsi mirati su
                        React, Next.js, Angular e Java/Spring Boot, ho imparato ad apprezzare
                        soprattutto il momento in cui un problema complesso prende forma in
                        un&apos;interfaccia chiara e un&apos;architettura affidabile.
                    </p>
                </motion.div>


                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {skillCategories.map((category, catIndex) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                            className="bg-[#112240]/80 backdrop-blur-sm border border-slate-800/80 rounded-2xl p-6 shadow-xl hover:border-sky-500/40 transition"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/20">
                                    {category.icon}
                                </div>
                                <h3 className="font-bold text-lg text-white">
                                    {category.title}
                                </h3>
                            </div>

                            <div className="space-y-5">
                                {category.skills.map((skill, skillIndex) => (
                                    <div key={skill.name}>
                                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm mb-1.5">
                                            <span className="font-medium text-slate-200">
                                                {skill.name}
                                            </span>
                                            <span className="text-xs font-semibold text-sky-400">
                                                {skill.label} • {skill.level}%
                                            </span>
                                        </div>

                                        {/* Traccia barra */}
                                        <div className="w-full h-2.5 bg-[#0a192f] rounded-full overflow-hidden border border-slate-800">
                                            {/* Barra animata */}
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{
                                                    duration: 0.9,
                                                    delay: 0.2 + skillIndex * 0.1,
                                                    ease: "easeOut",
                                                }}
                                                className="h-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-400 shadow-[0_0_10px_rgba(56,189,248,0.5)]"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

