"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import type { BlogMeta } from "../utils/blogLoader";
import { toUtcDate } from "../utils/date";
import { fade, maskRise, slideIn, stagger, revealViewport } from "../utils/reveal";

const POSTS_PER_PAGE = 6;
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

export default function Blog({ posts }: { posts: BlogMeta[] }) {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    const visibleBlogs = posts.slice(startIndex, startIndex + POSTS_PER_PAGE);

    useEffect(() => {
        const sync = () => {
            const page = Number(new URLSearchParams(window.location.search).get("blog-page"));
            setCurrentPage(Number.isInteger(page) && page >= 1 && page <= totalPages ? page : 1);
        };
        sync();
        window.addEventListener("popstate", sync);
        return () => window.removeEventListener("popstate", sync);
    }, [totalPages]);

    const goToPage = (page: number) => {
        setCurrentPage(page);
        const url = new URL(window.location.href);
        if (page === 1) url.searchParams.delete("blog-page");
        else url.searchParams.set("blog-page", String(page));
        window.history.pushState(null, "", url.toString());
    };

    return (
        <div id="blog" className="py-16 sm:py-20 lg:py-24">
            <div className="max-w-shell mx-auto px-6 sm:px-8 lg:px-12">
                <m.div variants={stagger(0.07)} initial="hidden" whileInView="show" viewport={revealViewport} className="mb-16">
                    <m.span variants={slideIn} className="font-mono text-xs tracking-widest text-accent">
                        02 / WRITING
                    </m.span>
                    <m.h2 variants={maskRise} className="font-display text-4xl lg:text-6xl text-bone mt-3 mb-5">
                        Blog
                    </m.h2>
                    <m.p variants={fade} className="text-muted max-w-lg">
                        Thoughts, guides, and things I’ve learned along the way.
                        <span className="text-xs block mt-1">&gt; AI assisted writing.</span>
                    </m.p>
                </m.div>

                {posts.length === 0 ? (
                    <p className="text-muted text-center py-20">No posts yet. Check back soon.</p>
                ) : (
                    <AnimatePresence mode="wait">
                        <m.ol
                            key={currentPage}
                            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } }, exit: { opacity: 0, transition: { duration: 0.15, staggerChildren: 0.02, staggerDirection: -1 } } }}
                            initial="hidden"
                            whileInView="show"
                            exit="exit"
                            viewport={revealViewport}
                            className="divide-y divide-border border-y border-border"
                        >
                            {visibleBlogs.map((post, i) => (
                                <m.li key={post.slug} variants={slideIn}>
                                    <BlogRow post={post} index={startIndex + i} first={startIndex + i === 0} />
                                </m.li>
                            ))}
                        </m.ol>
                    </AnimatePresence>
                )}

                {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-4 mt-10">
                        <button type="button" onClick={() => goToPage(Math.max(1, currentPage - 1))} disabled={currentPage === 1} className="text-sm font-mono text-muted hover:text-accent disabled:opacity-40 disabled:pointer-events-none transition-colors">
                            ← Prev
                        </button>
                        <span className="text-xs font-mono text-muted">
                            {currentPage} / {totalPages}
                        </span>
                        <button type="button" onClick={() => goToPage(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages} className="text-sm font-mono text-muted hover:text-accent disabled:opacity-40 disabled:pointer-events-none transition-colors">
                            Next →
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

interface BlogRowProps {
    post: BlogMeta;
    index: number; // 0-based page-relative
    first: boolean;
}

function fmtDate(date: string): string {
    if (!date) return "";
    return DATE_FORMAT.format(toUtcDate(date));
}

function Arrow() {
    return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M7 17L17 7M17 7H7M17 7V17" />
        </svg>
    );
}

function BlogRow({ post, index, first }: BlogRowProps) {
    const numeral = String(index + 1).padStart(2, "0");

    if (first) {
        return (
            <article>
                <Link href={`/blog/${post.slug}`} className="group grid cursor-pointer gap-x-8 py-10 lg:grid-cols-12">
                    {/* oversized index numeral */}
                    <div className="lg:col-span-2 select-none">
                        <span className="font-display text-7xl lg:text-8xl leading-none text-muted/30 group-hover:text-accent/50 transition-colors">{numeral}</span>
                    </div>
                    <div className="lg:col-span-10">
                        <div className="flex items-center gap-3 mb-3 flex-wrap">
                            <span className="font-mono text-xs tracking-widest text-accent">{post.favorite ? "FEATURED" : "LATEST"}</span>
                            <span className="text-xs font-mono text-muted">{fmtDate(post.date)}</span>
                            {post.github && <span className="text-xs font-mono text-muted">· source ↗</span>}
                        </div>
                        <h2 className="font-display text-3xl lg:text-5xl text-bone group-hover:text-accent transition-colors leading-tight">{post.title}</h2>
                        <p className="mt-4 max-w-2xl text-muted leading-relaxed">{post.description}</p>
                        <div className="mt-6 inline-flex items-center gap-2 text-accent font-mono text-sm transition-transform duration-200 group-hover:translate-x-1">
                            Read
                            <Arrow />
                        </div>
                    </div>
                </Link>
            </article>
        );
    }

    return (
        <article>
            <Link href={`/blog/${post.slug}`} className="group grid cursor-pointer items-baseline gap-x-8 py-6 lg:grid-cols-12">
                <div className="lg:col-span-1 select-none">
                    <span className="font-display text-2xl text-muted/40 group-hover:text-accent transition-colors">{numeral}</span>
                </div>
                <div className="lg:col-span-8">
                    <h3 className="font-display text-xl text-bone group-hover:text-accent transition-colors leading-snug">{post.title}</h3>
                    {post.description && <p className="mt-1 text-sm text-muted line-clamp-2">{post.description}</p>}
                </div>
                <div className="lg:col-span-3 flex items-center justify-between gap-4 lg:justify-end">
                    <span className="text-xs font-mono text-muted">{fmtDate(post.date)}</span>
                    <span className="text-muted group-hover:text-accent transition-colors">
                        <Arrow />
                    </span>
                </div>
            </Link>
        </article>
    );
}
