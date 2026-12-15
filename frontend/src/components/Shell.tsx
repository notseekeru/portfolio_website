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
                        <SmoothScroll />
                        <Navbar doc={doc} />
                        <main className="flex-1">{children}</main>
                        <Footer />
                    </div>
                </MotionConfig>
            </LazyMotion>
        </ErrorBoundary>
    );
}
