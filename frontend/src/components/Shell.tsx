"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import ErrorBoundary from "./ErrorBoundary";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SmoothScroll from "./SmoothScroll";

export default function Shell({ doc, children }: { doc: string; children: ReactNode }) {
    return (
        <ErrorBoundary>
            <LazyMotion features={domAnimation} strict>
                <MotionConfig reducedMotion="user">
                    <div className="relative isolate min-h-screen flex flex-col">
                        <div aria-hidden="true" className="dot-field -z-10" />
                        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:border focus:border-accent focus:bg-surface focus:px-4 focus:py-2 focus:text-bone">
                            Skip to content
                        </a>
                        <SmoothScroll />
                        <Navbar doc={doc} />
                        <main id="main-content" className="flex-1">
                            {children}
                        </main>
                        <Footer />
                    </div>
                </MotionConfig>
            </LazyMotion>
        </ErrorBoundary>
    );
}
