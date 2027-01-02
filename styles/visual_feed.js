document.addEventListener("DOMContentLoaded", () => {
    const gallery = document.querySelector("#panel-all .gallery");
    const filters = document.querySelector(".feed-filters");
    const filterStatus = document.querySelector(".feed-filter-status");
    if (!gallery || !filters) return;

    const items = Array.from(gallery.querySelectorAll(".item-gallery"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lifecycle = new AbortController();
    const colors = ["#F9E098", "#DA9E01", "#D9DDCB", "#022720", "#7BACA4", "#066454"];
    let filter = "all";
    let eagerImages = 0;

    // Filled brand icons: Phosphor (MIT) and Simple Icons (CC0); see visual_feed_icons.LICENSE.
    const platforms = {
        instagram: {
            label: "Instagram",
            icon: '<path d="M176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24ZM128,176a48,48,0,1,1,48-48A48.05,48.05,0,0,1,128,176Zm60-96a12,12,0,1,1,12-12A12,12,0,0,1,188,80Zm-28,48a32,32,0,1,1-32-32A32,32,0,0,1,160,128Z"/>'
        },
        behance: {
            label: "Behance",
            icon: '<path d="M92,120H64V96H92a12,12,0,0,1,0,24Zm4,16H64v32H96a16,16,0,0,0,0-32Zm80-16a24,24,0,0,0-22.62,16h45.24A24,24,0,0,0,176,120Zm64-64V200a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V56A16,16,0,0,1,32,40H224A16,16,0,0,1,240,56ZM144,88a8,8,0,0,0,8,8h48a8,8,0,0,0,0-16H152A8,8,0,0,0,144,88Zm-16,64a32,32,0,0,0-14.13-26.53A28,28,0,0,0,92,80H56a8,8,0,0,0-8,8v88a8,8,0,0,0,8,8H96A32,32,0,0,0,128,152Zm88-8a40,40,0,1,0-13.54,30,8,8,0,0,0-10.59-12,24,24,0,0,1-38.49-10H208A8,8,0,0,0,216,144Z"/>'
        },
        youtube: {
            label: "YouTube",
            icon: '<path d="M234.33,69.52a24,24,0,0,0-14.49-16.4C185.56,39.88,131,40,128,40s-57.56-.12-91.84,13.12a24,24,0,0,0-14.49,16.4C19.08,79.5,16,97.74,16,128s3.08,48.5,5.67,58.48a24,24,0,0,0,14.49,16.41C69,215.56,120.4,216,127.34,216h1.32c6.94,0,58.37-.44,91.18-13.11a24,24,0,0,0,14.49-16.41c2.59-10,5.67-28.22,5.67-58.48S236.92,79.5,234.33,69.52Zm-73.74,65-40,28A8,8,0,0,1,108,156V100a8,8,0,0,1,12.59-6.55l40,28a8,8,0,0,1,0,13.1Z"/>'
        },
        threads: {
            label: "Threads",
            icon: '<path d="M138.62,128a53.54,53.54,0,0,1,13.1,1.63c-.57,8.21-3.34,15-8.11,19.61A23.89,23.89,0,0,1,127,156c-11.87,0-15-7.58-15-12.07C112,133,125.8,128,138.62,128ZM224,128c0,65.12-35.89,104-96,104S32,193.12,32,128,67.89,24,128,24,224,62.88,224,128ZM72,128c0-43.07,18.32-64,56-64,26.34,0,43,10.08,50.81,30.83a8,8,0,0,0,15-5.66C180.9,55.14,150.9,48,128,48c-26.1,0-45.52,8.7-57.72,25.86C60.8,87.19,56,105.4,56,128s4.8,40.81,14.28,54.14C82.48,199.3,101.9,208,128,208c24.45,0,39.82-8.8,48.41-16.18,10.76-9.25,17.19-21.89,17.19-33.82,0-14.3-6.59-26.79-18.56-35.17a54.16,54.16,0,0,0-7.77-4.5c-2.09-14.65-10-25.75-22.34-31.07C130.43,81,112,83.93,101.21,94.19a8,8,0,0,0,11,11.62c5.43-5.14,16.79-8,26.4-3.85a20.05,20.05,0,0,1,10.77,10.92,68.89,68.89,0,0,0-10.76-.85C113.53,112,96,125.15,96,143.93c0,16.27,13,28.07,31,28.07a40,40,0,0,0,27.75-11.29c4.7-4.59,10.11-12.2,12.17-24A25.55,25.55,0,0,1,177.6,158c0,13.71-15.76,34-49.6,34C90.32,192,72,171.07,72,128Z"/>'
        },
        linkedin: {
            label: "LinkedIn",
            icon: '<path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24ZM96,176a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0ZM88,96a12,12,0,1,1,12-12A12,12,0,0,1,88,96Zm96,80a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140Z"/>'
        },
        unsplash: {
            label: "Unsplash",
            viewBox: "-2 -2 28 28",
            icon: '<path d="M7.5 6.75V0h9v6.75h-9zm9 3.75H24V24H0V10.5h7.5v6.75h9V10.5z"/>'
        },
        spotify: {
            label: "Spotify",
            icon: '<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm31.07,145.74a8,8,0,0,1-10.81,3.33,42.79,42.79,0,0,0-40.52,0,8,8,0,0,1-7.48-14.14,59.33,59.33,0,0,1,55.48,0A8,8,0,0,1,159.07,169.74Zm16-28a8,8,0,0,1-10.82,3.3,77.07,77.07,0,0,0-72.48,0,8,8,0,0,1-7.52-14.12,93,93,0,0,1,87.52,0A8,8,0,0,1,175.06,141.76Zm16-28a8,8,0,0,1-10.83,3.29,110.62,110.62,0,0,0-104.46,0,8,8,0,0,1-7.54-14.12,126.67,126.67,0,0,1,119.54,0A8,8,0,0,1,191.06,113.76Z"/>'
        },
        soundcloud: {
            label: "SoundCloud",
            icon: '<path d="M24,120v48a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0ZM48,88a8,8,0,0,0-8,8v96a8,8,0,0,0,16,0V96A8,8,0,0,0,48,88Zm32-8a8,8,0,0,0-8,8V192a8,8,0,0,0,16,0V88A8,8,0,0,0,80,80Zm32-32a8,8,0,0,0-8,8V192a8,8,0,0,0,16,0V56A8,8,0,0,0,112,48Zm110.84,58.34A80,80,0,0,0,144,40h-4a4,4,0,0,0-4,4V196a4,4,0,0,0,4,4h67.21c25.58,0,47.27-19.72,48.71-45.26A48.06,48.06,0,0,0,222.84,106.34Z"/>'
        },
        dribbble: {
            label: "Dribbble",
            icon: '<path d="M93.27,36.86a4,4,0,0,1,.82-7.19,103.94,103.94,0,0,1,88.66,9.95,4,4,0,0,1,1,5.87,153.32,153.32,0,0,1-41.89,37A169.43,169.43,0,0,0,93.27,36.86ZM127.58,90a153,153,0,0,0-56-46.91,3.94,3.94,0,0,0-4,.33,104.41,104.41,0,0,0-38.34,52,4,4,0,0,0,3,5.16A152.34,152.34,0,0,0,64,104,151,151,0,0,0,127.58,90Zm103.8,26.69A103.81,103.81,0,0,0,202.19,55.2a4,4,0,0,0-6,.34,169.15,169.15,0,0,1-45.69,40.4,167.73,167.73,0,0,1,13.55,29.9A167.64,167.64,0,0,1,208,120,169.35,169.35,0,0,1,227,121.07,4,4,0,0,0,231.38,116.72Zm-62.91,24.5a167.7,167.7,0,0,1,4.45,38.47,168,168,0,0,1-4.11,36.85A4,4,0,0,0,174.5,221a104.25,104.25,0,0,0,56.57-79.25,4,4,0,0,0-3.49-4.49,152.44,152.44,0,0,0-59.11,4Zm-19.64-10.45a151.76,151.76,0,0,0-12.39-27.21A167,167,0,0,1,64,120a168.4,168.4,0,0,1-34.88-3.65,4,4,0,0,0-4.81,3.56q-.31,4-.32,8.09a103.72,103.72,0,0,0,33,75.91,4,4,0,0,0,6.15-.92A169,169,0,0,1,148.83,130.77ZM75.69,213.25a4,4,0,0,0,1.52,5.48,103.88,103.88,0,0,0,68.85,11.69,3.93,3.93,0,0,0,3.06-2.65,152.6,152.6,0,0,0,7.8-48.08,151.3,151.3,0,0,0-3.74-33.46A152.94,152.94,0,0,0,75.69,213.25Z"/>'
        },
        figma: {
            label: "Figma",
            icon: '<path d="M192,96a40,40,0,0,0-24-72H96A40,40,0,0,0,72,96a40,40,0,0,0,1.37,65A44,44,0,1,0,144,196V160a40,40,0,1,0,48-64Zm-64,56H96a24,24,0,0,1,0-48h32Zm40-64H144V40h24a24,24,0,0,1,0,48Z"/>'
        },
        bandcamp: {
            label: "Bandcamp",
            viewBox: "-2 -2 28 28",
            icon: '<path d="M8.5 6h13.5l-7 12h-13z"/>'
        },
        external: {
            label: "external site",
            viewBox: "0 0 24 24",
            icon: '<path d="M7 3h14v14h-4V9.83l-9.59 9.58-2.83-2.82L14.17 7H7z"/>'
        }
    };

    const setRevealed = (item, revealed) => {
        item.classList.toggle("feed-item-revealed", revealed);
        item.querySelector(".feed-image-frame")?.classList.toggle("feed-image-revealed", revealed);
    };

    const getEmbedLink = iframe => {
        if (!iframe) return "";
        try {
            const url = new URL(iframe.src);
            if (url.hostname === "www.youtube.com" || url.hostname === "youtube.com") {
                return `https://www.youtube.com/watch?v=${url.pathname.split("/").filter(Boolean).pop()}`;
            }
            if (url.hostname === "open.spotify.com") {
                return `https://open.spotify.com${url.pathname.replace("/embed", "")}`;
            }
            if (url.hostname === "w.soundcloud.com") {
                const track = url.searchParams.get("url");
                if (track && !track.includes("api.soundcloud.com")) return track;
            }
        } catch (error) {
            console.warn("Could not read the embedded media URL:", error);
        }
        return iframe.src;
    };

    const getPlatform = (item, href) => {
        const selected = Array.from(item.classList).find(name => name.startsWith("feed-platform-"));
        if (selected) {
            const name = selected.slice("feed-platform-".length);
            if (Object.hasOwn(platforms, name)) return name;
        }
        try {
            const host = new URL(href).hostname.replace(/^www\./, "");
            if (host.includes("instagram")) return "instagram";
            if (host.includes("behance")) return "behance";
            if (host.includes("youtube") || host.includes("youtu.be")) return "youtube";
            if (host.includes("threads")) return "threads";
            if (host.includes("linkedin")) return "linkedin";
            if (host.includes("unsplash")) return "unsplash";
            if (host.includes("spotify")) return "spotify";
            if (host.includes("soundcloud")) return "soundcloud";
            if (host.includes("dribbble")) return "dribbble";
            if (host.includes("figma")) return "figma";
            if (host.includes("bandcamp")) return "bandcamp";
        } catch {
            return "external";
        }
        return "external";
    };

    const addCaption = (item, anchor, title, href) => {
        if (!anchor || !href) return;
        const platform = getPlatform(item, href);
        const caption = document.createElement("div");
        caption.className = "feed-caption";
        caption.setAttribute("aria-hidden", "true");
        const label = document.createElement("div");
        label.className = "feed-caption__title";
        label.textContent = title;
        const icon = document.createElement("div");
        icon.className = "feed-caption__icon";
        icon.innerHTML = `<svg viewBox="${platforms[platform].viewBox || "0 0 256 256"}" fill="currentColor" focusable="false">${platforms[platform].icon}</svg>`;
        caption.append(label, icon);
        anchor.append(caption);
        anchor.setAttribute("aria-label", `${title} on ${platforms[platform].label}`);
        const description = item.dataset.feedDescription;
        if (description && description !== title) anchor.setAttribute("aria-description", description);
    };

    const entries = items.map((item, index) => {
        const image = item.querySelector("img");
        const video = item.querySelector("video");
        const iframe = item.querySelector("iframe");
        const anchor = item.querySelector("a[href]");
        const categories = (item.dataset.feedCategory || "").split(/\s+/).filter(Boolean);
        const id = item.dataset.feedId || "";
        const entry = {
            item, image, iframe, categories,
            title: item.dataset.feedTitle || image?.alt || iframe?.title || "Artwork by Mário Gogh",
            href: item.dataset.feedHref || anchor?.href || getEmbedLink(iframe),
            eligible: Boolean(id && (image || video || iframe))
        };
        if (!entry.eligible) return entry;

        if (image) {
            const visual = image.closest("picture") || image;
            const frame = document.createElement("span");
            frame.className = "feed-image-frame";
            frame.style.setProperty("--feed-placeholder-color", colors[index % colors.length]);
            visual.parentNode.insertBefore(frame, visual);
            frame.append(visual);
            image.loading = eagerImages < 8 ? "eager" : "lazy";
            image.decoding = "async";
            if (eagerImages < 4) image.fetchPriority = "high";
            eagerImages++;

            const reveal = () => {
                if (image.naturalWidth) setRevealed(item, true);
                else frame.classList.add("feed-image-failed");
            };
            if (image.complete) reveal();
            else {
                image.addEventListener("load", reveal, { once: true, signal: lifecycle.signal });
                image.addEventListener("error", () => frame.classList.add("feed-image-failed"), {
                    once: true, signal: lifecycle.signal
                });
            }
        } else if (video) {
            video.preload = "metadata";
            setRevealed(item, true);
        } else if (iframe) {
            setRevealed(item, true);
        }

        if (anchor) {
            anchor.classList.add("feed-image-link");
            if (anchor.target === "_blank") anchor.relList.add("noopener", "noreferrer");
            addCaption(item, anchor, entry.title, entry.href);
        } else if (iframe && entry.href) {
            item.classList.add("feed-embed-item");
            const link = document.createElement("a");
            link.className = "feed-embed-link";
            link.href = entry.href;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            addCaption(item, link, entry.title, entry.href);
            item.append(link);
        }
        return entry;
    });

    const eligible = entries.filter(entry => entry.eligible);
    const updateFilters = () => {
        const visible = filter === "all" ? entries : entries.filter(entry => entry.categories.includes(filter));
        const visibleSet = new Set(visible);
        entries.forEach(entry => { entry.item.hidden = !visibleSet.has(entry); });
        filters.querySelectorAll(".feed-filter").forEach(button => {
            button.setAttribute("aria-pressed", String(button.dataset.feedFilter === filter));
        });
        if (filterStatus) filterStatus.textContent = `${visible.length} ${visible.length === 1 ? "item" : "items"} shown.`;
    };

    filters.addEventListener("click", event => {
        const button = event.target.closest(".feed-filter");
        if (!button) return;
        filter = button.dataset.feedFilter;
        updateFilters();
    }, { signal: lifecycle.signal });

    if (!reducedMotion.matches) document.documentElement.classList.add("feed-motion-ready");
    updateFilters();
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const image = entry.target.querySelector("img");
                if (image) image.loading = "eager";
                observer.unobserve(entry.target);
            });
        }, { rootMargin: "600px 0px" });
        eligible.forEach(entry => observer.observe(entry.item));
        window.addEventListener("pagehide", () => observer.disconnect(), { once: true });
    }
    window.addEventListener("pagehide", () => lifecycle.abort(), { once: true });
});
