"use client";

import { useCallback, useEffect, useRef, useState } from "react";

async function copyText(text: string): Promise<boolean> {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        // Clipboard API blocked (non-secure context / permissions). Fall back to
        // a transient-selection copy so the affordance still works over plain http.
        try {
            const ta = document.createElement("textarea");
            ta.value = text;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand("copy");
            document.body.removeChild(ta);
            return ok;
        } catch {
            return false;
        }
    }
}

const PREVIEW_CHARS = 600;

export default function CopyPortfolio({ doc }: { doc: string }) {
    const [open, setOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const scheduleClose = useCallback(() => {
        if (leaveTimer.current) clearTimeout(leaveTimer.current);
        leaveTimer.current = setTimeout(() => setOpen(false), 250);
    }, []);

    const openPreview = useCallback(() => {
        if (leaveTimer.current) clearTimeout(leaveTimer.current);
        setOpen(true);
    }, []);

    const handleClick = useCallback(async () => {
        setOpen(false);
        const ok = await copyText(doc);
        setCopied(ok);
        if (ok) setTimeout(() => setCopied(false), 1600);
    }, [doc]);

    useEffect(
        () => () => {
            if (leaveTimer.current) clearTimeout(leaveTimer.current);
        },
        [],
    );

    const previewBody = `${doc.slice(0, PREVIEW_CHARS)}${doc.length > PREVIEW_CHARS ? "…" : ""}`;

    return (
        <div className="relative">
            <button
                type="button"
                onClick={handleClick}
                onMouseEnter={openPreview}
                onMouseLeave={scheduleClose}
                onFocus={openPreview}
                onBlur={scheduleClose}
                onKeyDown={(event) => {
                    if (event.key === "Escape") setOpen(false);
                }}
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls={open ? "copy-ai-preview" : undefined}
                className="inline-flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 border border-border text-xs font-mono text-muted hover:text-accent hover:border-accent transition-colors duration-200"
            >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="14" height="14" x="8" y="8" rx="2" />
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                </svg>
                <span aria-live="polite">{copied ? "Copied ✓" : "Copy to AI"}</span>
            </button>

            {open && (
                <div id="copy-ai-preview" role="dialog" aria-label="Copy portfolio preview" onMouseEnter={openPreview} onMouseLeave={scheduleClose} className="absolute right-0 top-full mt-2 z-[60] w-[24rem] max-w-[calc(100vw-2rem)] border border-border bg-surface shadow-2xl">
                    <div className="px-3 py-2 border-b border-border bg-ink/60">
                        <p className="font-mono text-[11px] uppercase tracking-widest text-muted">Copy Portfolio to AI</p>
                    </div>
                    <pre className="max-h-56 overflow-auto overscroll-contain px-3 py-2 font-mono text-[11px] leading-relaxed text-bone whitespace-pre-wrap break-words" data-lenis-prevent>
                        {previewBody}
                    </pre>
                    <div className="px-3 py-2 border-t border-border">
                        <p className="text-[11px] text-muted leading-relaxed">One click stacks profile → projects → infra diagram → latest 4 blogs, framed for an AI review.</p>
                    </div>
                </div>
            )}
        </div>
    );
}
