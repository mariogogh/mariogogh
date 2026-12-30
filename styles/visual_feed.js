const feedLifecycle = new AbortController();
const portfolioSheet = document.querySelector("#portfolio-sheet");
const sheetSurface = portfolioSheet?.querySelector(".portfolio-sheet__surface");
const sheetContent = portfolioSheet?.querySelector(".portfolio-sheet__content");
const sheetCloseButton = portfolioSheet?.querySelector(".portfolio-sheet__close");
const reduceFeedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let sheetImage = null;
let sheetSourceElement = null;
let sheetSourceImage = null;
let sheetSourceVisibility = "";
let sheetFocusTarget = null;
let sheetAnimation = null;
let sheetDrag = null;
let sheetClosing = false;

const createSpringFrames = (from, to, duration = 0.42) => {
    const steps = 24;
    const omega = 14;
    const terminal = 1 - (1 + omega * duration) * Math.exp(-omega * duration);

    return Array.from({ length: steps + 1 }, (_, index) => {
        const time = duration * index / steps;
        const raw = 1 - (1 + omega * time) * Math.exp(-omega * time);
        const progress = index === steps ? 1 : raw / terminal;
        const interpolate = key => from[key] + (to[key] - from[key]) * progress;

        return {
            offset: index / steps,
            transform: `translate3d(${interpolate("x")}px, ${interpolate("y")}px, 0) scale(${interpolate("sx")}, ${interpolate("sy")})`,
            opacity: interpolate("opacity")
        };
    });
};

const animateSpring = (element, from, to, onfinish, duration = 0.42) => {
    const animation = element.animate(createSpringFrames(from, to, duration), {
        duration: duration * 1000,
        easing: "linear",
        fill: "both"
    });
    animation.onfinish = () => {
        onfinish?.();
        animation.cancel();
    };
    return animation;
};

function resetPortfolioSheet() {
    sheetAnimation?.cancel();
    sheetAnimation = null;
    if (sheetSourceImage) sheetSourceImage.style.visibility = sheetSourceVisibility;
    sheetSurface?.style.removeProperty("transform");
    sheetSurface?.style.removeProperty("opacity");
    portfolioSheet?.style.removeProperty("--sheet-backdrop-opacity");
    document.body.classList.remove("sheet-open");
    sheetImage = null;
    sheetSourceElement = null;
    sheetSourceImage = null;
    sheetFocusTarget?.focus({ preventScroll: true });
    sheetFocusTarget = null;
    sheetClosing = false;
}

function closePortfolioSheet() {
    if (!portfolioSheet?.open || sheetClosing) return;
    sheetClosing = true;

    if (sheetAnimation) {
        if (sheetImage) sheetImage.style.transform = getComputedStyle(sheetImage).transform;
        sheetAnimation.cancel();
        sheetAnimation = null;
    }

    if (reduceFeedMotion.matches) {
        portfolioSheet.close();
        return;
    }
    if (typeof sheetSurface.animate !== "function") {
        portfolioSheet.close();
        return;
    }

    if (sheetImage && sheetSourceElement) {
        const source = sheetSourceImage || sheetSourceElement;
        const sourceRect = source.getBoundingClientRect();
        const imageRect = sheetImage.getBoundingClientRect();

        if (sourceRect.width && sourceRect.height && imageRect.width && imageRect.height) {
            const fromTransform = getComputedStyle(sheetImage).transform;
            const toTransform = `translate3d(${sourceRect.left - imageRect.left}px, ${sourceRect.top - imageRect.top}px, 0) scale(${sourceRect.width / imageRect.width}, ${sourceRect.height / imageRect.height})`;
            sheetAnimation = sheetImage.animate([
                { transform: fromTransform, opacity: 1 },
                { transform: toTransform, opacity: 0.92 }
            ], {
                duration: 300,
                easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
                fill: "both"
            });
            sheetAnimation.onfinish = () => portfolioSheet.close();
            return;
        }
    }

    sheetAnimation = sheetSurface.animate([
        { transform: getComputedStyle(sheetSurface).transform, opacity: 1 },
        { transform: "translate3d(0, 12px, 0) scale(0.985)", opacity: 0 }
    ], { duration: 180, easing: "ease-out", fill: "both" });
    sheetAnimation.onfinish = () => portfolioSheet.close();
}

window.openPortfolioSheet = options => {
    if (!portfolioSheet || !sheetContent || !sheetSurface
        || typeof portfolioSheet.showModal !== "function" || portfolioSheet.open) {
        return false;
    }

    const {
        title = "Artwork by Mário Gogh",
        imageSrc,
        imageAlt = title,
        href,
        linkTarget = "_self",
        sourceElement,
        sourceImage,
        focusElement
    } = options;
    const source = sourceImage || sourceElement;
    const sourceRect = source?.getBoundingClientRect();
    sheetSourceElement = sourceElement || null;
    sheetSourceImage = sourceImage || null;
    sheetSourceVisibility = sourceImage?.style.visibility || "";
    sheetFocusTarget = focusElement || null;
    sheetClosing = false;
    portfolioSheet.style.removeProperty("--sheet-backdrop-opacity");
    sheetContent.replaceChildren();

    const heading = document.createElement("h2");
    heading.className = "portfolio-sheet__title";
    heading.id = "portfolio-sheet-title";
    heading.textContent = title;
    sheetContent.append(heading);

    sheetImage = null;
    if (imageSrc) {
        sheetImage = document.createElement("img");
        sheetImage.className = "portfolio-sheet__image";
        sheetImage.src = imageSrc;
        sheetImage.alt = imageAlt;
        sheetImage.decoding = "async";
        sheetContent.append(sheetImage);
    }

    if (href) {
        const sourceLink = document.createElement("a");
        sourceLink.className = "portfolio-sheet__link";
        sourceLink.href = href;
        sourceLink.target = linkTarget;
        sourceLink.rel = linkTarget === "_blank" ? "noopener noreferrer" : "";
        sourceLink.textContent = "Open original project";
        sheetContent.append(sourceLink);
    }

    if (sheetSourceImage) sheetSourceImage.style.visibility = "hidden";
    portfolioSheet.showModal();
    document.body.classList.add("sheet-open");
    sheetCloseButton?.focus({ preventScroll: true });

    requestAnimationFrame(() => {
        if (!sheetImage || !sourceRect || reduceFeedMotion.matches
            || typeof sheetImage.animate !== "function") return;
        const targetRect = sheetImage.getBoundingClientRect();
        if (!targetRect.width || !targetRect.height || !sourceRect.width || !sourceRect.height) return;

        sheetAnimation = animateSpring(sheetImage, {
            x: sourceRect.left - targetRect.left,
            y: sourceRect.top - targetRect.top,
            sx: sourceRect.width / targetRect.width,
            sy: sourceRect.height / targetRect.height,
            opacity: 0.96
        }, { x: 0, y: 0, sx: 1, sy: 1, opacity: 1 }, () => {
            if (sheetImage) {
                sheetImage.style.transform = "translate3d(0, 0, 0) scale(1)";
                sheetImage.style.opacity = "1";
            }
            sheetAnimation = null;
        });
    });

    return true;
};

sheetCloseButton?.addEventListener("click", closePortfolioSheet, {
    signal: feedLifecycle.signal
});

portfolioSheet?.addEventListener("cancel", event => {
    event.preventDefault();
    closePortfolioSheet();
}, { signal: feedLifecycle.signal });

document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !portfolioSheet?.open) return;
    event.preventDefault();
    closePortfolioSheet();
}, { capture: true, signal: feedLifecycle.signal });

portfolioSheet?.addEventListener("click", event => {
    if (event.target === portfolioSheet) closePortfolioSheet();
}, { signal: feedLifecycle.signal });

portfolioSheet?.addEventListener("close", resetPortfolioSheet, {
    signal: feedLifecycle.signal
});

sheetSurface?.addEventListener("pointerdown", event => {
    if (!portfolioSheet?.open || reduceFeedMotion.matches || !event.isPrimary
        || event.button !== 0 || typeof sheetSurface.animate !== "function"
        || !(event.target instanceof Element)) return;
    if (!event.target.closest(".portfolio-sheet__drag-handle, .portfolio-sheet__image")) return;

    if (sheetAnimation) {
        if (sheetImage) sheetImage.style.transform = getComputedStyle(sheetImage).transform;
        sheetAnimation.cancel();
        sheetAnimation = null;
    }

    sheetDrag = {
        pointerId: event.pointerId,
        startY: event.clientY,
        lastY: event.clientY,
        lastTime: event.timeStamp,
        velocity: 0
    };
    sheetSurface.setPointerCapture(event.pointerId);
}, { passive: true, signal: feedLifecycle.signal });

sheetSurface?.addEventListener("pointermove", event => {
    if (!sheetDrag || sheetDrag.pointerId !== event.pointerId) return;
    const deltaY = event.clientY - sheetDrag.startY;
    const resistedY = deltaY >= 0 ? deltaY * 0.58 : deltaY * 0.2;
    const scale = 1 - Math.min(0.025, Math.abs(deltaY) / 600 * 0.025);
    const opacity = 1 - Math.min(0.35, Math.abs(deltaY) / 600);
    const elapsed = Math.max(1, event.timeStamp - sheetDrag.lastTime);
    sheetDrag.velocity = (event.clientY - sheetDrag.lastY) / elapsed;
    sheetDrag.lastY = event.clientY;
    sheetDrag.lastTime = event.timeStamp;
    sheetSurface.style.transform = `translate3d(0, ${resistedY}px, 0) scale(${scale})`;
    sheetSurface.style.opacity = String(opacity);
    portfolioSheet?.style.setProperty("--sheet-backdrop-opacity", String(opacity));
}, { passive: true, signal: feedLifecycle.signal });

const settleSheetDrag = event => {
    if (!sheetDrag || sheetDrag.pointerId !== event.pointerId) return;
    const drag = sheetDrag;
    sheetDrag = null;
    const deltaY = event.clientY - drag.startY;
    if (deltaY > 100 || drag.velocity > 0.65) {
        closePortfolioSheet();
        return;
    }

    const scale = 1 - Math.min(0.025, Math.abs(deltaY) / 600 * 0.025);
    const opacity = 1 - Math.min(0.35, Math.abs(deltaY) / 600);
    const from = {
        x: 0,
        y: deltaY >= 0 ? deltaY * 0.58 : deltaY * 0.2,
        sx: scale,
        sy: scale,
        opacity
    };
    sheetSurface.style.removeProperty("transform");
    sheetSurface.style.removeProperty("opacity");
    sheetAnimation = animateSpring(sheetSurface, from, {
        x: 0,
        y: 0,
        sx: 1,
        sy: 1,
        opacity: 1
    }, () => {
        portfolioSheet?.style.removeProperty("--sheet-backdrop-opacity");
        sheetAnimation = null;
    });
};

sheetSurface?.addEventListener("pointerup", settleSheetDrag, {
    passive: true,
    signal: feedLifecycle.signal
});
sheetSurface?.addEventListener("pointercancel", settleSheetDrag, {
    passive: true,
    signal: feedLifecycle.signal
});

document.addEventListener("DOMContentLoaded", () => {
    const items = [...document.querySelectorAll("#panel-all .gallery .item-gallery")]
        .filter(item => item.querySelector("img"));

    if (!items.length) return;

    const colors = ["#F9E098", "#DA9E01", "#D9DDCB", "#022720", "#7BACA4", "#066454"];
    const activeItems = new Set();
    const states = new Map();
    let updateFrame = 0;
    let observer;

    const setRevealed = (item, state, revealed) => {
        state.revealed = revealed;
        state.frame.classList.toggle("feed-image-revealed", revealed);
        item.classList.toggle("feed-item-revealed", revealed);
    };

    const updateProgress = () => {
        updateFrame = 0;
        const viewportHeight = window.innerHeight || 1;
        const revealStart = viewportHeight;
        const revealEnd = viewportHeight * 0.25;
        const revealDelay = viewportHeight * 0.15;
        const revealDistance = revealStart - revealEnd - revealDelay;

        activeItems.forEach(item => {
            const state = states.get(item);
            const progress = Math.min(1, Math.max(
                0,
                (revealStart - item.getBoundingClientRect().top - revealDelay) / revealDistance
            ));

            if (!state.imageReady || state.failed) return;
            if (!state.revealed && progress >= 0.72) setRevealed(item, state, true);
            else if (state.revealed && progress <= 0.28) setRevealed(item, state, false);
        });
    };

    const scheduleProgressUpdate = () => {
        if (updateFrame) return;
        updateFrame = window.requestAnimationFrame(updateProgress);
    };

    if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) activeItems.add(entry.target);
                else activeItems.delete(entry.target);
            });
            scheduleProgressUpdate();
        }, { threshold: 0 });
    }

    items.forEach((item, index) => {
        const image = item.querySelector("img");
        const anchor = image.closest("a[href]");
        const frame = document.createElement("span");
        const visual = image.closest("picture") || image;
        frame.className = "feed-image-frame";
        frame.style.setProperty("--feed-placeholder-color", colors[index % colors.length]);
        visual.parentNode.insertBefore(frame, visual);
        frame.append(visual);
        anchor?.classList.add("feed-image-link");
        image.loading = "lazy";
        image.decoding = "async";

        const state = {
            frame,
            imageReady: image.complete && image.naturalWidth > 0,
            failed: false,
            revealed: false
        };
        states.set(item, state);

        const handleError = () => {
            state.failed = true;
            frame.classList.add("feed-image-failed");
            setRevealed(item, state, true);
        };

        if (image.complete && !state.imageReady) {
            handleError();
        } else if (!state.imageReady) {
            image.addEventListener("load", () => {
                state.imageReady = true;
                scheduleProgressUpdate();
            }, { once: true, signal: feedLifecycle.signal });
            image.addEventListener("error", handleError, {
                once: true,
                signal: feedLifecycle.signal
            });
        }

        anchor?.addEventListener("click", event => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                return;
            }

            const opened = window.openPortfolioSheet({
                title: image.alt || "Artwork by Mário Gogh",
                imageSrc: image.currentSrc || image.src,
                imageAlt: image.alt,
                href: anchor.href,
                linkTarget: anchor.target || "_self",
                sourceElement: anchor,
                sourceImage: image,
                focusElement: anchor
            });
            if (opened) event.preventDefault();
        }, { signal: feedLifecycle.signal });

        if (observer) observer.observe(item);
        else activeItems.add(item);
    });

    if (!reduceFeedMotion.matches) {
        document.documentElement.classList.add("feed-motion-ready");
    }

    window.addEventListener("scroll", scheduleProgressUpdate, {
        passive: true,
        signal: feedLifecycle.signal
    });
    window.addEventListener("resize", scheduleProgressUpdate, {
        passive: true,
        signal: feedLifecycle.signal
    });
    window.addEventListener("pagehide", () => {
        observer?.disconnect();
        if (updateFrame) window.cancelAnimationFrame(updateFrame);
    }, { once: true });
    scheduleProgressUpdate();
});

window.addEventListener("pagehide", () => {
    portfolioSheet?.close();
    feedLifecycle.abort();
}, { once: true });
