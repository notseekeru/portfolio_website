"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

interface Wall {
    report: (id: string, visible: boolean) => void;
    isPlaying: (id: string) => boolean;
    frozen: boolean;
}

const WallContext = createContext<Wall | null>(null);

export function VideoWall({ locked, children }: { locked: boolean; children: ReactNode }) {
    const [visible, setVisible] = useState<Set<string>>(() => new Set());
    const [frozen, setFrozen] = useState(false);

    useEffect(() => {
        const query = window.matchMedia("(prefers-reduced-motion: reduce)");
        const sync = () => setFrozen(query.matches);
        sync();
        query.addEventListener("change", sync);
        return () => query.removeEventListener("change", sync);
    }, []);

    const report = useCallback((id: string, isVisible: boolean) => {
        setVisible((prev) => {
            if (prev.has(id) === isVisible) return prev;
            const next = new Set(prev);
            if (isVisible) next.add(id);
            else next.delete(id);
            return next;
        });
    }, []);

    const isPlaying = useCallback((id: string) => !frozen && !locked && visible.has(id), [frozen, locked, visible]);

    const value = useMemo(() => ({ report, isPlaying, frozen }), [report, isPlaying, frozen]);

    return <WallContext.Provider value={value}>{children}</WallContext.Provider>;
}

export function useVideoWall() {
    const wall = useContext(WallContext);
    if (!wall) throw new Error("useVideoWall requires a VideoWall provider");
    return wall;
}

export default function LazyVideo({ id, src, className }: { id: string; src: string; className?: string }) {
    const ref = useRef<HTMLVideoElement>(null);
    const { report, isPlaying, frozen } = useVideoWall();
    const playing = isPlaying(id);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => report(id, entry.isIntersecting));
        observer.observe(el);
        return () => {
            observer.disconnect();
            report(id, false);
        };
    }, [id, report]);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (frozen || !playing) {
            el.pause();
            return;
        }
        if (!el.getAttribute("src")) el.setAttribute("src", src);
        el.play().catch(() => {});
    }, [frozen, playing, src]);

    return <video ref={ref} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className={className} />;
}
