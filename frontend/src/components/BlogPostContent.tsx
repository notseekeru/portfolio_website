"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import * as m from "motion/react-m";
import type { BlogMeta } from "../utils/blogLoader";
import { toUtcDate } from "../utils/date";
import { fade, maskRise, stagger } from "../utils/reveal";
import { ArrowLeftIcon } from "./icons/Icons";
import MermaidRenderer from "./MermaidRenderer";
import SyntaxHighlighter from "./SyntaxHighlighter";
import type { SyntheticEvent } from "react";

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
});

export default function BlogPostContent({ post, html }: { post: BlogMeta; html: string }) {
    const contentRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, []);

    const formattedDate = post.date ? DATE_FORMAT.format(toUtcDate(post.date)) : "";

    return (
        <div className="min-h-screen pt-28 pb-24">
            <m.div variants={stagger(0.08)} initial="hidden" animate="show" className="max-w-3xl mx-auto px-6">
                <m.div variants={fade}>
                    <Link href="/#blog" className="inline-flex items-center gap-2 text-sm font-mono text-muted hover:text-accent transition-colors duration-200 mb-10">
                        <ArrowLeftIcon size={14} />
                        Back to Blog
                    </Link>
                </m.div>

                <m.div variants={stagger(0.06)}>
                    {formattedDate && (
                        <m.span variants={fade} className="font-mono text-xs text-accent/70">
                            {formattedDate}
                        </m.span>
                    )}
                    <m.h1 variants={maskRise} className="font-display text-3xl lg:text-5xl text-bone mt-2 mb-6 leading-tight">
                        {post.title}
                    </m.h1>

                    {post.image && (
                        <div className="rounded-xl overflow-hidden border border-border mb-10">
                            <img
                                src={post.image}
                                alt={post.title}
                                width={1200}
                                height={630}
                                className="w-full h-full object-cover"
                                onError={(e: SyntheticEvent<HTMLImageElement>) => {
                                    const parent = e.currentTarget.parentElement;
                                    if (parent) {
                                        parent.style.display = "none";
                                    }
                                }}
                            />
                        </div>
                    )}

                    {/* biome-ignore lint/security/noDangerouslySetInnerHtml: blog content is rendered from sanitized markdown */}
                    <div ref={contentRef} className="blog-prose" dangerouslySetInnerHTML={{ __html: html }} />
                </m.div>
                <SyntaxHighlighter containerRef={contentRef} deps={[post.slug]} />
                <MermaidRenderer containerRef={contentRef} deps={[post.slug]} />
            </m.div>
        </div>
    );
}
