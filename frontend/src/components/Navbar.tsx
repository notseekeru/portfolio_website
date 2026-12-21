"use client";

import { useState, useEffect, useRef, type MouseEvent } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { slideIn, stagger } from "../utils/reveal";
import { scrollToTarget } from "../utils/lenis";

import personalData from "../data/personalData";
import CopyPortfolio from "./CopyPortfolio";

const navLinks = [
    { label: "Home", path: "/#home" },
    { label: "Projects", path: "/#projects" },
    { label: "Infrastructure", path: "/#infrastructure-diagram" },
    { label: "Blog", path: "/#blog" },
    { label: "Contact", path: "/#contact" },
];

export default function Navbar({ doc }: { doc: string }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();

    const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (pathname !== "/") return;
        const el = document.getElementById(path.replace("/#", ""));
        if (!el) return;
        event.preventDefault();
        if (window.location.pathname + window.location.hash !== path) window.history.pushState(null, "", path);
        scrollToTarget(el);
    };

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        handleScroll();
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const prevPathname = useRef(pathname);
    useEffect(() => {
        if (prevPathname.current !== pathname) {
            setMenuOpen(false);
            prevPathname.current = pathname;
        }
    }, [pathname]);

    useEffect(() => {
        const sectionIds = navLinks.map((l) => l.path.replace("/#", "")).filter((id) => id !== "");
        const observers: IntersectionObserver[] = [];

        for (const id of sectionIds) {
            const el = document.getElementById(id);
            if (!el) continue;
            const observer = new IntersectionObserver(
                (entries) => {
                    for (const entry of entries) {
                        if (entry.isIntersecting) {
                            window.history.replaceState({}, "", `${window.location.pathname}${window.location.search}#${id}`);
                        }
                    }
                },
                { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
            );
            observer.observe(el);
            observers.push(observer);
        }

        return () => {
            for (const o of observers) o.disconnect();
        };
    }, []);

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 pt-[env(safe-area-inset-top)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] transition-[background-color,border-color,backdrop-filter] duration-300 ${scrolled ? "bg-ink/90 backdrop-blur-md border-b border-border" : "bg-transparent"}`}>
            <nav className="max-w-shell mx-auto px-6 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
                <Link
                    href="/"
                    onClick={(event) => {
                        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                        if (pathname !== "/") return;
                        event.preventDefault();
                        scrollToTarget(0);
                    }}
                    className="font-serif text-lg font-medium text-bone"
                >
                    {personalData.name}
                </Link>

                <ul className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <li key={link.path}>
                            <Link href={link.path} onClick={(event) => handleNavClick(event, link.path)} className="group relative text-sm text-muted hover:text-accent transition-colors duration-200">
                                {link.label}
                                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="hidden md:flex items-center gap-3">
                    <CopyPortfolio doc={doc} />
                    <a href={`mailto:${personalData?.email}`} className="inline-flex items-center gap-2 text-xs font-mono px-4 py-2 border border-border text-muted hover:text-accent hover:border-accent transition-colors duration-200">
                        Email
                    </a>
                </div>

                <button type="button" onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 p-2" aria-label="Toggle menu" aria-expanded={menuOpen} aria-controls="mobile-menu">
                    <span className={`block w-5 h-0.5 bg-muted transition-[transform,opacity] duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
                    <span className={`block w-5 h-0.5 bg-muted transition-[transform,opacity] duration-300 ${menuOpen ? "opacity-0" : ""}`} />
                    <span className={`block w-5 h-0.5 bg-muted transition-[transform,opacity] duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
                </button>
            </nav>

            <AnimatePresence initial={false}>
                {menuOpen && (
                    <m.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22, ease: "easeOut" }} id="mobile-menu" className="md:hidden bg-ink/95 backdrop-blur-md border-b border-border">
                        <m.ul variants={stagger(0.06)} initial="hidden" animate="show" className="max-w-shell mx-auto px-6 sm:px-8 lg:px-12 py-4 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <m.li key={link.path} variants={slideIn}>
                                    <Link
                                        href={link.path}
                                        onClick={(event) => {
                                            handleNavClick(event, link.path);
                                            setMenuOpen(false);
                                        }}
                                        className="block text-sm text-muted hover:text-accent transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </m.li>
                            ))}
                        </m.ul>
                    </m.div>
                )}
            </AnimatePresence>
        </header>
    );
}
