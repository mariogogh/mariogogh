document.addEventListener("DOMContentLoaded", () => {
    const items = [...document.querySelectorAll("#panel-all .gallery .item-gallery")]
        .filter(item => item.querySelector("img"));

    if (!items.length) return;

    const colors = ["#F9E098", "#DA9E01", "#D9DDCB", "#022720", "#7BACA4", "#066454"];
    const revealEndViewportRatio = 0.75;
    const initialImageScale = 0.92;
    const activeItems = new Set();
    const states = new Map();
    let updateFrame = 0;
    let observer;

    const reveal = (item, state) => {
        state.frame.style.setProperty("--feed-cover-opacity", "0");
        state.frame.style.setProperty("--feed-cover-scale", String(initialImageScale));
        state.frame.style.setProperty("--feed-image-scale", "1");
        state.frame.classList.add("feed-image-revealed");
        activeItems.delete(item);
        observer?.unobserve(item);
    };

    const updateProgress = () => {
        updateFrame = 0;
        const viewportHeight = window.innerHeight || 1;
        const revealStart = viewportHeight;
        const revealEnd = viewportHeight * revealEndViewportRatio;
        const revealDistance = revealStart - revealEnd;

        activeItems.forEach(item => {
            const state = states.get(item);
            const progress = Math.min(1, Math.max(
                0,
                (revealStart - item.getBoundingClientRect().top) / revealDistance
            ));

            if (progress >= 1) {
                state.passedRevealPoint = true;
                if (state.imageReady) reveal(item, state);
                return;
            }

            if (!state.imageReady) return;

            state.frame.style.setProperty("--feed-cover-opacity", (1 - progress).toFixed(3));
            state.frame.style.setProperty(
                "--feed-cover-scale",
                (1 - (1 - initialImageScale) * progress).toFixed(3)
            );
            state.frame.style.setProperty(
                "--feed-image-scale",
                (initialImageScale + (1 - initialImageScale) * progress).toFixed(3)
            );
        });
    };

    const scheduleProgressUpdate = () => {
        if (updateFrame) return;
        updateFrame = window.requestAnimationFrame(updateProgress);
    };

    if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                const state = states.get(entry.target);
                if (entry.isIntersecting) {
                    activeItems.add(entry.target);
                    return;
                }

                activeItems.delete(entry.target);
                if (entry.boundingClientRect.top < 0) {
                    state.passedRevealPoint = true;
                    if (state.imageReady) reveal(entry.target, state);
                }
            });
            scheduleProgressUpdate();
        }, { threshold: 0 });
    }

    items.forEach((item, index) => {
        const image = item.querySelector("img");
        const frame = document.createElement("span");
        frame.className = "feed-image-frame";
        frame.style.setProperty("--feed-placeholder-color", colors[index % colors.length]);
        image.parentNode.insertBefore(frame, image);
        frame.append(image);
        image.closest("a")?.classList.add("feed-image-link");
        image.loading = "lazy";

        const state = {
            frame,
            imageReady: image.complete && image.naturalWidth > 0,
            passedRevealPoint: false
        };
        states.set(item, state);

        const handleError = () => reveal(item, state);

        if (image.complete && !state.imageReady) {
            handleError();
            return;
        }

        if (!state.imageReady) {
            image.addEventListener("load", () => {
                state.imageReady = true;
                if (state.passedRevealPoint) {
                    reveal(item, state);
                } else {
                    scheduleProgressUpdate();
                }
            }, { once: true });
            image.addEventListener("error", handleError, { once: true });
        }

        if (observer) {
            observer.observe(item);
        } else {
            activeItems.add(item);
        }
    });

    window.addEventListener("scroll", scheduleProgressUpdate, { passive: true });
    window.addEventListener("resize", scheduleProgressUpdate, { passive: true });
    scheduleProgressUpdate();
});
