document.addEventListener("DOMContentLoaded", () => {
    const heading = document.querySelector(".intro-statement");
    const highlight = heading?.querySelector(".intro-statement__highlight");
    if (!heading || !highlight) return;

    const textNodes = [];
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    const wordElements = [];
    textNodes.forEach(node => {
        const fragment = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
                fragment.append(document.createTextNode(part));
                return;
            }

            const word = document.createElement("span");
            word.className = "text-reveal__word";
            word.textContent = part;
            word.style.setProperty("--word-order", wordElements.length);
            wordElements.push(word);
            fragment.append(word);
        });
        node.replaceWith(fragment);
    });

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let revealStarted = false;
    let textRevealed = false;
    let scrollFrame = 0;

    const updateHighlight = () => {
        scrollFrame = 0;
        const bottom = highlight.getBoundingClientRect().bottom;
        if (bottom < 0 && !revealStarted) {
            revealAll();
        }

        heading.classList.toggle("has-scroll-highlight",
            !motionPreference.matches && textRevealed && bottom <= window.innerHeight * 0.85);
    };

    const scheduleHighlight = () => {
        if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateHighlight);
    };

    window.addEventListener("scroll", scheduleHighlight, { passive: true });
    window.addEventListener("resize", scheduleHighlight);
    motionPreference.addEventListener("change", scheduleHighlight);

    const finishReveal = () => {
        if (revealStarted || !wordElements.every(word => word.classList.contains("is-visible"))) return;
        revealStarted = true;
        const animations = wordElements.flatMap(word => word.getAnimations()
            .filter(animation => animation.transitionProperty === "transform"));
        Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
            textRevealed = true;
            scheduleHighlight();
        });
    };

    const revealAll = () => {
        wordElements.forEach(word => word.classList.add("is-visible"));
        finishReveal();
    };

    if (motionPreference.matches || !("IntersectionObserver" in window)) {
        revealAll();
        updateHighlight();
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        });
        finishReveal();
    }, { rootMargin: "0px 0px -28% 0px", threshold: 0 });

    wordElements.forEach(word => observer.observe(word));
    updateHighlight();
});
