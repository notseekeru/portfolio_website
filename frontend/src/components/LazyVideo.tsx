"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

const MAX_PLAYING = 3;
const ROTATE_MS = 3000;

interface Wall {
    report: (id: string, visible: boolean) => void;
    setHovered: (id: string | null) => void;
    isPlaying: (id: string) => boolean;
    frozen: boolean;
}

const WallContext = createContext<Wall | null>(null);

export function VideoWall({ locked, children }: { locked: boolean; children: ReactNode }) {
    const [visible, setVisible] = useState<Set<string>>(() => new Set());
    const [picked, setPicked] = useState<Set<string>>(() => new Set());
    const [hovered, setHovered] = useState<string | null>(null);
    const [frozen, setFrozen] = useState(false);
    const visibleRef = useRef(visible);

    useEffect(() => {
        visibleRef.current = visible;
    }, [visible]);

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

    const anyVisible = visible.size > 0;

    useEffect(() => {
        if (frozen || !anyVisible) {
            setPicked(new Set());
            return;
        }
        const pick = () => {
            const ids = [...visibleRef.current];
            for (let i = ids.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [ids[i], ids[j]] = [ids[j], ids[i]];
            }
            const next = new Set(ids.slice(0, MAX_PLAYING));
            console.assert(
                [...next].every((id) => visibleRef.current.has(id)),
                "video wall picked an offscreen video",
            );
            setPicked(next);
        };
        pick();
        const timer = setInterval(pick, ROTATE_MS);
        return () => clearInterval(timer);
    }, [frozen, anyVisible]);

    const isPlaying = useCallback(
        (id: string) => {
            if (frozen || locked) return false;
            if (hovered) return id === hovered;
            return picked.has(id) && visible.has(id);
        },
        [frozen, locked, hovered, picked, visible],
    );

    const value = useMemo(() => ({ report, setHovered, isPlaying, frozen }), [report, isPlaying, frozen]);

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
