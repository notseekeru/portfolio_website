"use client";

import { useEffect } from "react";
import type { BlogMeta } from "../utils/blogLoader";
import Hero from "./Hero";
import Blog from "./Blog";
import Projects from "./Projects";
import Contact from "./Contact";
import InfrastructureDiagram from "./InfrastructureDiagram";

export default function Home({ posts, doc }: { posts: BlogMeta[]; doc: string }) {
    useEffect(() => {
        const scrollToHash = () => {
            const hash = window.location.hash;
            if (hash) {
                requestAnimationFrame(() => {
                    const el = document.getElementById(hash.substring(1));
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                });
            } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        };
        scrollToHash();
        window.addEventListener("hashchange", scrollToHash);
        return () => window.removeEventListener("hashchange", scrollToHash);
    }, []);

    return (
        <div>
            <div id="home">
                <Hero doc={doc} />
            </div>
            <div id="projects" className="bg-surface">
                <Projects posts={posts} />
            </div>
            <div id="infrastructure-diagram" className="py-24">
                <InfrastructureDiagram />
            </div>
            <div id="blog" className="bg-surface">
                <Blog posts={posts} />
            </div>
            <div id="contact">
                <Contact />
            </div>
        </div>
    );
}
