(() => {
    const cases = Array.from(document.querySelectorAll("#panel-cases .carousele"));
    if (!cases.length) return;

    const data = {
        "case-itau": { color: "#ec5a01", ink: "#131313" },
        "case-likeminded": { color: "#b7a88e", ink: "#131313" },
        "case-squareone": { color: "#101010", ink: "#ffffff" },
        "case-creditas": { color: "#d0d0d0", ink: "#131313" },
        "case-ame": {
            color: "#b48f6a", ink: "#131313",
            outcomes: [
                ["Screens created", "1,234", "On the first exploration."],
                ["User interviews", "21h", "Of interviews and tests."],
                ["Design versions", "200", "Across design explorations."]
            ]
        },
        "case-prism": {
            color: "#052c4e", ink: "#ffffff",
            outcomes: [
                ["Total funding", "$24M", "Total funding reported for Prism.AI."],
                ["Tags in Prism.AI", "2M", "A key asset to empower users and tools."]
            ]
        },
        "case-cuckoo": { color: "#01a74f", ink: "#131313" }
    };

    const create = (tag, className, text) => {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (text) element.textContent = text;
        return element;
    };

    const clean = element => {
        element.querySelectorAll("[data-aos]").forEach(node => {
            Array.from(node.attributes).forEach(attribute => {
                if (attribute.name.startsWith("data-aos")) node.removeAttribute(attribute.name);
            });
            node.classList.remove("aos-init", "aos-animate");
        });
        return element;
    };

    const getCredits = (carousel, slideshow) => {
        const credits = [];
        let after = false;
        Array.from(carousel.children).forEach(child => {
            if (child === slideshow) { after = true; return; }
            if (!after || !child.matches(".content-full-screen")) return;
            child.querySelectorAll(".box-R-2collumn").forEach(block => {
                const label = block.querySelector(".eyebrown")?.textContent.trim().replace(/\s+/g, " ");
                if (!label) return;
                const content = Array.from(block.children).filter(node => !node.classList.contains("eyebrown"));
                if (!content.length) return;
                credits.push({ label, content: content.map(node => clean(node.cloneNode(true))) });
            });
            child.remove();
        });
        return credits;
    };

    const makeDetail = () => {
        const slide = create("div", "slide case-slide case-detail");
        slide.setAttribute("data-case-mobile-hidden", "");
        slide.setAttribute("role", "group");
        slide.setAttribute("aria-label", "Project details");
        const grid = create("div", "case-grid case-detail__grid");
        [
            ["The Problem", "Project context placeholder. Add a short description of the challenge here."],
            ["Design Solution", "Design approach placeholder. Describe the direction and the thinking behind it."],
            ["Solution", "Solution placeholder. Explain what changed and why it matters."],
            ["What I Did", ""]
        ].forEach(([heading, copy]) => {
            const section = create("section", "case-detail__section");
            section.append(create("h4", "", heading));
            if (copy) section.append(create("p", "", copy));
            else {
                const tags = create("div", "case-detail__tags");
                ["Visual identity", "Branding", "Icon"].forEach(tag => tags.append(create("span", "case-detail__tag", tag)));
                section.append(tags);
            }
            grid.append(section);
        });
        slide.append(grid);
        return slide;
    };

    const makeResults = (config = {}) => {
        const slide = create("div", "slide case-slide case-results");
        slide.setAttribute("role", "group");
        slide.setAttribute("aria-label", "Project results");
        const grid = create("div", "case-grid case-results__grid");
        grid.append(create("h4", "case-results__title", "The Result"));
        const metrics = config.outcomes || [
            ["Client impact", "—", "Add a verified project outcome here."],
            ["Partnership", "—", "Add the duration or scope of the collaboration."],
            ["What changed", "—", "Add the most meaningful change for the client."]
        ];
        metrics.forEach(([label, value, copy], index) => {
            const metric = create("section", `case-metric${index === 2 ? " case-metric--wide" : ""}`);
            metric.append(create("p", "case-metric__label", label), create("p", "case-metric__value", value), create("p", "case-metric__copy", copy));
            grid.append(metric);
        });
        slide.append(grid);
        return slide;
    };

    const makeCredits = (credits, nextHeading, isLast) => {
        const slide = create("div", "slide case-slide case-credits");
        slide.setAttribute("data-case-mobile-hidden", "");
        slide.setAttribute("role", "group");
        slide.setAttribute("aria-label", "Project credits");
        const grid = create("div", "case-grid case-credits__grid");
        grid.append(create("h4", "case-credits__title", "Credits"));
        const list = create("div", "case-credits__list");
        const order = ["TEAM", "FEATURED ON", "WHAT I DID", "AGENCY / STUDIO", "COMPANY", "YEAR"];
        [...credits].sort((a, b) => {
            const ai = order.indexOf(a.label);
            const bi = order.indexOf(b.label);
            return (ai < 0 ? order.length : ai) - (bi < 0 ? order.length : bi);
        }).forEach(({ label, content }) => {
            const item = create("section", "case-credit");
            item.append(create("p", "case-credit__label", label));
            content.forEach(node => item.append(node));
            list.append(item);
        });
        grid.append(list);
        if (nextHeading) {
            const next = create("a", "case-next");
            next.href = `#${nextHeading.id}`;
            next.textContent = `${isLast ? "Back to first case" : "Next case"}: ${nextHeading.textContent.trim()} →`;
            grid.append(next);
        }
        slide.append(grid);
        return slide;
    };

    const scrollToCase = heading => {
        if (!heading) return;
        let top = 0;
        for (let node = heading; node; node = node.offsetParent) top += node.offsetTop;
        const margin = Number.parseFloat(getComputedStyle(heading).scrollMarginTop) || 0;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (window.location.hash !== `#${heading.id}`) window.history.pushState(null, "", `#${heading.id}`);
        heading.focus({ preventScroll: true });
        window.scrollTo({ top: Math.max(0, top - margin), behavior: reduced ? "instant" : "smooth" });
    };

    const fitCaseSlide = (slideshow, slide) => {
        if (!window.matchMedia("(max-width: 768px)").matches || !slide?.classList.contains("case-slide")) return;
        const grid = slide.querySelector(".case-grid");
        if (!grid) return;
        const previousHeight = grid.style.height;
        grid.style.height = "auto";
        const height = Math.ceil(grid.scrollHeight);
        grid.style.height = previousHeight;
        const kind = slide.classList.contains("case-detail") ? "detail"
            : slide.classList.contains("case-results") ? "results" : "credits";
        slideshow.style.setProperty(`--case-${kind}-height`, `${height}px`);
    };

    cases.forEach((carousel, index) => {
        const heading = carousel.querySelector(".name_project[id]");
        const slideshow = carousel.querySelector(".slideshow-container");
        if (!heading || !slideshow) return;
        heading.tabIndex = -1;
        const nextHeading = cases[(index + 1) % cases.length].querySelector(".name_project[id]");
        const config = data[heading.id] || {};
        carousel.dataset.case = heading.id;
        slideshow.dataset.case = heading.id;
        if (config.color) slideshow.style.setProperty("--case-color", config.color);
        if (config.ink) slideshow.style.setProperty("--case-ink", config.ink);

        const credits = getCredits(carousel, slideshow);
        const intro = carousel.querySelector(".content-full-screen .section-hero-elements");
        if (intro) {
            intro.classList.add("case-grid", "case-intro-grid");
            const boxes = Array.from(intro.children).filter(child => child.matches(".box-R-2collumn"));
            boxes[0]?.classList.add("case-title");
            boxes[1]?.classList.add("case-summary");
            const work = create("div", "box-R-2collumn case-work");
            work.append(create("p", "case-work__label", "The work"));
            const existing = credits.find(credit => credit.label === "WHAT I DID");
            if (existing) existing.content.forEach(node => work.append(node.cloneNode(true)));
            else work.append(create("p", "", "Project scope and contributions."));
            intro.append(work);
        }

        const original = Array.from(slideshow.querySelectorAll(":scope > .slide"));
        if (!original.length) return;
        const detail = makeDetail();
        const results = makeResults(config);
        const creditsSlide = makeCredits(credits.filter(credit => credit.label !== "OUTCOMES"), nextHeading, index === cases.length - 1);
        const anchor = original[1] || slideshow.querySelector(".prev");
        slideshow.insertBefore(detail, anchor);
        slideshow.insertBefore(results, anchor);
        slideshow.insertBefore(creditsSlide, slideshow.querySelector(".prev"));
        creditsSlide.addEventListener("click", event => {
            if (!event.target.closest(".case-next")) return;
            event.preventDefault();
            event.stopPropagation();
            scrollToCase(nextHeading);
        }, true);
        const observer = new MutationObserver(() => {
            const active = slideshow.querySelector(".slide.active");
            if (active?.classList.contains("case-slide")) window.requestAnimationFrame(() => fitCaseSlide(slideshow, active));
        });
        [detail, results, creditsSlide].forEach(slide => observer.observe(slide, { attributes: true, attributeFilter: ["class"] }));
        window.addEventListener("resize", () => fitCaseSlide(slideshow, slideshow.querySelector(".slide.active")), { passive: true });
    });

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const desktopCases = window.matchMedia("(min-width: 769px)");
    const cursor = create("div", "case-cursor");
    cursor.setAttribute("aria-hidden", "true");
    cursor.dataset.direction = "left";
    const cursorImages = {
        open: "images/svg/case-hand-open.svg",
        grab: "images/svg/case-hand-grab.svg"
    };
    Object.values(cursorImages).forEach(src => { const preload = new Image(); preload.src = src; });
    const cursorImage = document.createElement("img");
    cursorImage.className = "case-cursor__hand";
    cursorImage.src = cursorImages.open;
    cursorImage.alt = "";
    cursor.append(cursorImage);
    document.body.append(cursor);
    let activeContainer = null;
    let idleTimer = null;
    let dragging = false;
    let startX = 0;

    const stopInteraction = (delay = 0) => {
        window.clearTimeout(idleTimer);
        idleTimer = null;
        if (delay && activeContainer) {
            activeContainer.classList.remove("is-interacting");
            activeContainer.classList.add("is-idle");
            document.documentElement.classList.remove("case-carousel-active");
            document.documentElement.classList.add("case-carousel-idle");
            const container = activeContainer;
            idleTimer = window.setTimeout(() => {
                if (activeContainer !== container) return;
                stopInteraction();
            }, delay);
            return;
        }
        activeContainer?.classList.remove("is-interacting", "is-idle");
        document.documentElement.classList.remove("case-carousel-active", "case-carousel-idle");
        activeContainer = null;
    };

    const interact = container => {
        if (!container || !desktopCases.matches) return;
        if (activeContainer !== container) stopInteraction();
        activeContainer = container;
        container.classList.add("is-interacting");
        container.classList.remove("is-idle");
        document.documentElement.classList.add("case-carousel-active");
        document.documentElement.classList.remove("case-carousel-idle");
        window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => {
            if (dragging) return;
            container.classList.remove("is-interacting");
            container.classList.add("is-idle");
            document.documentElement.classList.remove("case-carousel-active");
            document.documentElement.classList.add("case-carousel-idle");
        }, 2000);
    };

    const getContainer = target => target instanceof Element ? target.closest("#panel-cases .slideshow-container") : null;

    const setCursorDirection = direction => {
        if (cursor.dataset.direction !== direction) cursor.dataset.direction = direction;
    };

    const pointerSide = (container, x) => {
        const bounds = container.getBoundingClientRect();
        return x < bounds.left + bounds.width / 2 ? "left" : "right";
    };

    const hoverDirection = (container, x) => pointerSide(container, x) === "left" ? "right" : "left";

    document.addEventListener("pointermove", event => {
        const container = getContainer(event.target);
        if (!container) {
            cursor.classList.remove("is-visible");
            return;
        }
        if (dragging) interact(container);
        if (finePointer.matches && desktopCases.matches && event.pointerType === "mouse") {
            const overControl = event.target.closest("button, a");
            cursor.classList.toggle("is-visible", !overControl);
            cursor.style.setProperty("--cursor-x", `${event.clientX}px`);
            cursor.style.setProperty("--cursor-y", `${event.clientY}px`);
            if (!dragging) setCursorDirection(hoverDirection(container, event.clientX));
        }
        if (dragging) {
            const slide = container.querySelector(".slide.active");
            const delta = event.clientX - startX;
            if (Math.abs(delta) > 8) setCursorDirection(delta < 0 ? "left" : "right");
            slide?.style.setProperty("--carousel-drag-rotation", `${Math.max(-2.8, Math.min(2.8, delta / 50))}deg`);
        }
    }, { passive: true });

    desktopCases.addEventListener("change", () => {
        if (!desktopCases.matches) stopInteraction();
    });

    document.addEventListener("pointerdown", event => {
        const container = getContainer(event.target);
        if (!container || event.target.closest("button, a")) return;
        dragging = true;
        startX = event.clientX;
        setCursorDirection(pointerSide(container, event.clientX));
        cursorImage.src = cursorImages.grab;
        cursor.classList.add("is-pressed");
        container.querySelector(".slide.active")?.style.setProperty("--carousel-drag-rotation", "0deg");
        interact(container);
    }, { passive: true });

    const endDrag = event => {
        dragging = false;
        cursorImage.src = cursorImages.open;
        cursor.classList.remove("is-pressed");
        if (event.type === "pointerup" && event.pointerType === "mouse" && activeContainer) {
            setCursorDirection(hoverDirection(activeContainer, event.clientX));
        }
        if (activeContainer) interact(activeContainer);
    };
    document.addEventListener("pointerup", endDrag, { passive: true });
    document.addEventListener("pointercancel", endDrag, { passive: true });

    cases.forEach(carousel => {
        const container = carousel.querySelector(".slideshow-container");
        container?.addEventListener("pointerleave", () => {
            cursor.classList.remove("is-visible");
            if (!dragging && !container.classList.contains("is-interacting")) stopInteraction(4000);
        }, { passive: true });
        container?.addEventListener("keydown", event => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") interact(container);
        });
        container?.addEventListener("click", event => {
            if (event.target.closest(".prev, .next")) interact(container);
        });
    });

    const updateCursorMode = () => document.documentElement.classList.toggle("case-cursor-ready", finePointer.matches && desktopCases.matches);
    updateCursorMode();
    finePointer.addEventListener("change", updateCursorMode);
    desktopCases.addEventListener("change", updateCursorMode);
})();
