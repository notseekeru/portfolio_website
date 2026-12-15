"use client";

import { useEffect, useRef } from "react";

export default function LazyVideo({ src, className }: { src: string; className?: string }) {
    const ref = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    if (!el.getAttribute("src")) el.setAttribute("src", src);
                    el.play().catch(() => {});
                } else {
                    el.pause();
                }
            },
            { rootMargin: "200px" },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [src]);

    return <video ref={ref} muted loop playsInline preload="none" className={className} />;
}
