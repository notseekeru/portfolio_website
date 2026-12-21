"use client";

import Link from "next/link";
import personalData from "../data/personalData";
import CopyPortfolio from "./CopyPortfolio";
import GitHubActivity from "./GitHubActivity";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons/Icons";

export default function Hero({ doc }: { doc: string }) {
    return (
        <section className="py-16 sm:py-20 lg:py-32 relative">
            <div className="mx-auto max-w-shell px-6 sm:px-8 lg:px-12 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center">
                <div>
                    <span className="enter-slide inline-block bg-ink/40 border border-border text-muted font-mono text-xs tracking-widest px-3 py-1 mb-8">{personalData.location}</span>
                    <h1 className="enter-rise font-display text-5xl lg:text-7xl leading-tight text-bone" style={{ animationDelay: "60ms" }}>
                        Hi, I’m
                        <br />
                        <span className="text-accent">{personalData.name}</span>
                    </h1>
                    <h2 className="enter-rise mt-6 text-lg lg:text-xl text-muted leading-relaxed max-w-xl" style={{ animationDelay: "120ms" }}>
                        {personalData.title}
                    </h2>
                    <p className="enter-fade mt-8 text-base text-muted leading-relaxed max-w-xl" style={{ animationDelay: "180ms" }}>
                        {personalData.bio}
                    </p>

                    <div className="enter-rise mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "240ms" }}>
                        <Link href="/#contact" className="px-6 py-3.5 bg-accent text-ink font-semibold text-sm hover:bg-accent/85 transition-colors">
                            Get in Touch
                        </Link>
                        <Link href="/#projects" className="px-6 py-3.5 border border-border text-bone font-medium text-sm hover:border-accent hover:text-accent transition-colors">
                            View Work
                        </Link>
                    </div>

                    <div className="enter-fade mt-12 flex items-center gap-6" style={{ animationDelay: "300ms" }}>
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

                    <div className="enter-fade mt-6" style={{ animationDelay: "360ms" }}>
                        <CopyPortfolio doc={doc} />
                    </div>
                </div>

                <div className="enter-photo relative hidden sm:block">
                    <div className="relative w-64 h-64 lg:w-80 lg:h-80 ml-auto">
                        <div className="h-full w-full overflow-hidden border border-border bg-surface">
                            <img src={personalData.profilePicture} alt={personalData.name} width={800} height={600} fetchPriority="high" className="h-full w-full object-cover" />
                        </div>
                        <span className="absolute -bottom-4 -left-4 h-16 w-16 bg-amber text-ink flex items-center justify-center text-2xl font-display">{personalData.name.charAt(0)}</span>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-shell px-6 sm:px-8 lg:px-12">
                <GitHubActivity />
            </div>
        </section>
    );
}
