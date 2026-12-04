document.addEventListener("DOMContentLoaded", () => {
    const items = [...document.querySelectorAll("#panel-all .gallery .item-gallery")]
        .filter(item => item.querySelector("img"));

    if (!items.length) return;

    const colors = ["#F9E098", "#DA9E01", "#D9DDCB", "#022720", "#7BACA4", "#066454"];
    const revealEndViewportRatio = 0.25;
    const revealDelayViewportRatio = 0.15;
    const activeItems = new Set();
    const states = new Map();
    let updateFrame = 0;
    let observer;

    const setRevealed = (state, revealed) => {
        state.revealed = revealed;
        state.frame.classList.toggle("feed-image-revealed", revealed);
    };

    const updateProgress = () => {
        updateFrame = 0;
        const viewportHeight = window.innerHeight || 1;
        const revealStart = viewportHeight;
        const revealEnd = viewportHeight * revealEndViewportRatio;
        const revealDelay = viewportHeight * revealDelayViewportRatio;
        const revealDistance = revealStart - revealEnd - revealDelay;

        activeItems.forEach(item => {
            const state = states.get(item);
            const progress = Math.min(1, Math.max(
                0,
                (revealStart - item.getBoundingClientRect().top - revealDelay) / revealDistance
            ));

            if (!state.imageReady || state.failed) return;

            if (!state.revealed && progress >= 0.72) {
                setRevealed(state, true);
            } else if (state.revealed && progress <= 0.28) {
                setRevealed(state, false);
            }
        });
    };

    const scheduleProgressUpdate = () => {
        if (updateFrame) return;
        updateFrame = window.requestAnimationFrame(updateProgress);
    };

    if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    activeItems.add(entry.target);
                    return;
                }

                activeItems.delete(entry.target);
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
            failed: false,
            revealed: false
        };
        states.set(item, state);

        const handleError = () => {
            state.failed = true;
            state.frame.classList.add("feed-image-failed");
            setRevealed(state, true);
        };

        if (image.complete && !state.imageReady) {
            handleError();
            return;
        }

        if (!state.imageReady) {
            image.addEventListener("load", () => {
                state.imageReady = true;
                scheduleProgressUpdate();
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
