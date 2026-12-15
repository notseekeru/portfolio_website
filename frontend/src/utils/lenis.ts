import type Lenis from "lenis";

let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
    instance = lenis;
};

export const scrollToTarget = (target: HTMLElement | number) => {
    if (instance) {
        instance.scrollTo(target);
    } else if (typeof target === "number") {
        window.scrollTo({ top: target });
    } else {
        target.scrollIntoView();
    }
};
