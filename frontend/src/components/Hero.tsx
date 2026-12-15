"use client";

import Link from "next/link";
import * as m from "motion/react-m";
import type { Variants } from "motion/react";
import personalData from "../data/personalData";
import CopyPortfolio from "./CopyPortfolio";
import GitHubActivity from "./GitHubActivity";
import { stagger } from "../utils/reveal";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons/Icons";

const enterRise: Variants = {
    hidden: { y: 16 },
    show: { y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const enterSlide: Variants = {
    hidden: { x: -24 },
    show: { x: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function Hero({ doc }: { doc: string }) {
    return (
        <section className="py-16 sm:py-20 lg:py-32 relative">
            <div className="mx-auto max-w-shell px-6 sm:px-8 lg:px-12 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center">
                <m.div variants={stagger(0.06)} initial="hidden" animate="show">
                    <m.span variants={enterSlide} className="inline-block bg-ink/40 border border-border text-muted font-mono text-xs tracking-widest px-3 py-1 mb-8">
                        {personalData.location}
                    </m.span>
                    <m.h1 variants={enterRise} className="font-display text-5xl lg:text-7xl leading-tight text-bone">
                        Hi, I'm
                        <br />
                        <span className="text-accent">{personalData.name}</span>
                    </m.h1>
                    <m.h2 variants={enterRise} className="mt-6 text-lg lg:text-xl text-muted leading-relaxed max-w-xl">
                        {personalData.title}
                    </m.h2>
                    <p className="mt-8 text-base text-muted leading-relaxed max-w-xl">{personalData.bio}</p>

                    <m.div variants={enterRise} className="mt-10 flex flex-wrap items-center gap-4">
                        <Link href="/#contact" className="px-6 py-3.5 bg-accent text-ink font-semibold text-sm hover:bg-accent/85 transition-colors">
                            Get in touch
                        </Link>
                        <Link href="/#projects" className="px-6 py-3.5 border border-border text-bone font-medium text-sm hover:border-accent hover:text-accent transition-colors">
                            View work
                        </Link>
                    </m.div>

                    <div className="mt-12 flex items-center gap-6">
                        <div className="flex items-center gap-5">
                            <a href={personalData.github} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent transition-colors" aria-label="GitHub">
                                <GitHubIcon size={20} />
                            </a>
                            <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent transition-colors" aria-label="LinkedIn">
                                <LinkedInIcon size={20} />
                            </a>
                            <a href={`mailto:${personalData.email}`} className="text-muted hover:text-accent transition-colors" aria-label="Email">
                                <MailIcon size={20} />
                            </a>
                        </div>
                        <span className="hidden sm:inline-flex items-center gap-2 text-sm text-muted">● {personalData.status}</span>
                    </div>

                    <div className="mt-6">
                        <CopyPortfolio doc={doc} />
                    </div>
                </m.div>

                <m.div initial={{ x: 36 }} animate={{ x: 0 }} transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }} className="relative hidden sm:block">
                    <div className="relative w-64 h-64 lg:w-80 lg:h-80 ml-auto">
                        <div className="h-full w-full overflow-hidden border border-border bg-surface">
                            <img src={personalData.profilePicture} alt={personalData.name} className="h-full w-full object-cover" />
                        </div>
                        <span className="absolute -bottom-4 -left-4 h-16 w-16 bg-amber text-ink flex items-center justify-center text-2xl font-display">{personalData.name.charAt(0)}</span>
                    </div>
                </m.div>
            </div>

            <div className="mx-auto max-w-shell px-6 sm:px-8 lg:px-12">
                <GitHubActivity />
            </div>
        </section>
    );
}
