document.addEventListener("DOMContentLoaded", () => {
    const avatar = document.querySelector(".logo-link");
    const header = document.querySelector(".site-header");
    const intro = document.querySelector(".intro-statement");
    if (!avatar || !header || !intro) return;

    const stickers = [
        "images/stickers/00_stickers_olar.png",
        "images/stickers/01_stickers_sk8.png",
        "images/stickers/02_stickers_vailaefaz.png",
        "images/stickers/03_stickers_nice02.png",
        "images/stickers/04_stickers_pen.png",
        "images/stickers/05_stickers_it_isfine.png",
        "images/stickers/06_stickers_star.png",
        "images/stickers/07_stickers_moka.png",
        "images/stickers/08_stickers_gira.png",
        "images/stickers/09_stickers_cawabanga.png",
        "images/stickers/10_stickers_cogu.png",
        "images/stickers/11_stickers_nice01.png",
        "images/stickers/12_stickers_victory.png",
        "images/stickers/13_stickers_rock_rock.png",
        "images/stickers/14_stickers_erick.png",
        "images/stickers/15_stickers_pentool.png.png",
        "images/stickers/16_stickers_work.png.png",
        "images/stickers/17_stickers_onair.png.png",
        "images/stickers/18_stickers_bomb.png.png",
        "images/stickers/19_stickers_he_man.png.png",
        "images/stickers/20_stickers_godzila.png.png",
        "images/stickers/21_stickers_figma.png.png",
        "images/stickers/22_stickers_itworks.png.png",
        "images/stickers/23_stickers_fish.png",
        "images/stickers/24_stickers_stamp.png",
        "images/stickers/25_stickers_et.png",
        "images/stickers/26_stickers_fresh.png",
        "images/stickers/27_stickers_2027.png",
        "images/stickers/28_stickers_eye_.png",
        "images/stickers/29_stickers_work_remote.png",
    ];

    const pageConfigs = {
        home: { delay: 3500, count: 1, positions: ["top-left"], isFixed: true, shouldAutoLoad: true },
        about: { delay: 2500, count: 2, positions: ["top-right", "center-right"], isFixed: true, shouldAutoLoad: true },
        feed: { delay: 2000, count: 1, positions: ["top-left"], isFixed: true, shouldAutoLoad: true },
        archive: { delay: 2000, count: 2, positions: ["top-right", "center-right"], isFixed: true, shouldAutoLoad: true },
        contact: { delay: 1000, count: 8, positions: ["top-left", "top-right", "center-left", "center-right", "bottom-left", "bottom-right", "top-center", "bottom-center"], isFixed: true, shouldAutoLoad: true, fillFooter: true },
    };

    const activeStickers = new Set();
    let nextSticker = 0;
    let sessionPeelSticker = null;
    let autoLoadTimer = null;
    let currentPage = "home";

    const detectCurrentPage = () => {
        const scrollY = window.scrollY;
        const aboutSection = document.getElementById("about");
        const worksSection = document.getElementById("works");
        const contactSection = document.getElementById("contact");

        if (contactSection && scrollY + window.innerHeight >= contactSection.offsetTop) {
            return "contact";
        }
        if (worksSection && scrollY >= worksSection.offsetTop - 100) {
            return "feed";
        }
        if (aboutSection && scrollY >= aboutSection.offsetTop - 100) {
            return "about";
        }
        return "home";
    };

    const getPositionCoordinates = (positionKey, isFillFooter = false) => {
        const width = Math.min(180, Math.max(96, window.innerWidth * 0.24));
        const padding = 24;

        const positions = {
            "top-left": {
                left: padding,
                top: 100,
            },
            "top-right": {
                left: window.innerWidth - width - padding,
                top: 100,
            },
            "top-center": {
                left: (window.innerWidth - width) / 2,
                top: 100,
            },
            "center-left": {
                left: padding,
                top: window.innerHeight / 2,
            },
            "center-right": {
                left: window.innerWidth - width - padding,
                top: window.innerHeight / 2 + 100,
            },
            "bottom-left": {
                left: padding,
                top: window.innerHeight - width - padding,
            },
            "bottom-right": {
                left: window.innerWidth - width - padding,
                top: window.innerHeight - width - padding,
            },
            "bottom-center": {
                left: (window.innerWidth - width) / 2,
                top: window.innerHeight - width - padding,
            },
        };

        return positions[positionKey] || { left: padding, top: 100 };
    };

    const removeSticker = sticker => {
        activeStickers.delete(sticker);
        sticker.remove();
    };

    const dropSticker = sticker => {
        if (!activeStickers.has(sticker) || sticker.classList.contains("is-falling")) return;

        sticker.classList.remove("is-dragging", "is-entering", "is-fixed");
        sticker.classList.add("is-falling");
        window.setTimeout(() => removeSticker(sticker), 750);
    };

    const updateHeaderVisibility = () => {
        const visible = intro.getBoundingClientRect().top <= window.innerHeight;
        if (!visible && header.contains(document.activeElement)) {
            document.activeElement.blur();
        }
        header.classList.toggle("is-visible", visible);
        header.inert = !visible;
        header.setAttribute("aria-hidden", String(!visible));
    };

    const createSticker = (index, isFixed = false, position = null, hasPeel = false) => {
        const sticker = document.createElement("button");
        sticker.type = "button";
        sticker.className = `easter-egg-sticker is-entering${isFixed ? " is-fixed" : ""}${hasPeel ? " has-peel" : ""}`;
        sticker.setAttribute(
            "aria-label",
            `Sticker surpresa ${index + 1}. Arraste para baixo ou pressione Enter para dispensar.`
        );
        sticker.addEventListener("animationend", event => {
            if (event.animationName === "easter-egg-drop-in") {
                sticker.classList.remove("is-entering");
            }
        }, { once: true });

        const image = document.createElement("img");
        image.src = stickers[index];
        image.alt = "";
        image.draggable = false;
        sticker.append(image);

        const width = Math.min(180, Math.max(96, window.innerWidth * 0.24));
        const rotation = Math.round(Math.random() * 20 - 10);

        if (position) {
            const coords = getPositionCoordinates(position);
            sticker.style.left = `${coords.left}px`;
            sticker.style.top = `${coords.top}px`;
        } else {
            const maxLeft = Math.max(8, window.innerWidth - width - 16);
            const minLeft = Math.min(72, maxLeft);
            const maxTop = Math.max(16, window.innerHeight - width - 24);
            const minTop = Math.min(88, maxTop);
            sticker.style.left = `${Math.round(minLeft + Math.random() * (maxLeft - minLeft))}px`;
            sticker.style.top = `${Math.round(minTop + Math.random() * (maxTop - minTop))}px`;
        }

        sticker.style.setProperty("--sticker-rotation", `${rotation}deg`);
        sticker.style.setProperty("--fall-rotation", `${Math.round(Math.random() * 36 - 18)}deg`);
        sticker.style.setProperty("--fall-x", `${Math.round(Math.random() * 120 - 60)}px`);

        let pointerId = null;
        let pointerStartX = 0;
        let pointerStartY = 0;
        let stickerStartLeft = 0;
        let stickerStartTop = 0;

        sticker.addEventListener("pointerdown", event => {
            if (event.button !== 0 || sticker.classList.contains("is-falling")) return;

            event.preventDefault();
            const bounds = sticker.getBoundingClientRect();
            pointerId = event.pointerId;
            pointerStartX = event.clientX;
            pointerStartY = event.clientY;
            stickerStartLeft = bounds.left;
            stickerStartTop = bounds.top;
            sticker.classList.add("is-dragging");
            sticker.setPointerCapture(pointerId);
        });

        sticker.addEventListener("pointermove", event => {
            if (event.pointerId !== pointerId || sticker.classList.contains("is-falling")) return;

            const left = Math.max(
                0,
                Math.min(
                    window.innerWidth - sticker.getBoundingClientRect().width,
                    stickerStartLeft + event.clientX - pointerStartX
                )
            );
            const top = stickerStartTop + event.clientY - pointerStartY;
            sticker.style.left = `${left}px`;
            sticker.style.top = `${top}px`;

            if (top >= window.innerHeight) dropSticker(sticker);
        });

        const endDrag = event => {
            if (event.pointerId !== pointerId) return;

            pointerId = null;
            sticker.classList.remove("is-dragging");
        };

        sticker.addEventListener("pointerup", endDrag);
        sticker.addEventListener("pointercancel", endDrag);
        sticker.addEventListener("keydown", event => {
            if (event.key !== "Enter" && event.key !== " ") return;

            event.preventDefault();
            dropSticker(sticker);
        });

        document.body.append(sticker);
        activeStickers.add(sticker);
        return sticker;
    };

    const addStickerManual = () => {
        const index = nextSticker;
        nextSticker = (nextSticker + 1) % stickers.length;
        createSticker(index, false, null, false);
    };

    const loadAutoStickers = () => {
        const newPage = detectCurrentPage();
        
        if (newPage !== currentPage) {
            currentPage = newPage;
            clearTimeout(autoLoadTimer);
            
            const config = pageConfigs[currentPage];
            if (!config || !config.shouldAutoLoad) return;

            autoLoadTimer = window.setTimeout(() => {
                const hasAutoStickers = Array.from(activeStickers).some(s => s.classList.contains("is-fixed"));
                if (hasAutoStickers) return;

                const positionsArray = config.positions;
                const count = config.count;

                for (let i = 0; i < count; i++) {
                    const index = nextSticker;
                    nextSticker = (nextSticker + 1) % stickers.length;
                    const position = positionsArray[i] || positionsArray[0];
                    const hasPeel = !sessionPeelSticker && i === 0;

                    const sticker = createSticker(index, config.isFixed, position, hasPeel);

                    if (hasPeel) {
                        sessionPeelSticker = sticker;
                    }
                }
            }, config.delay);
        }
    };

    avatar.addEventListener("click", addStickerManual);
    window.addEventListener("scroll", () => {
        updateHeaderVisibility();
        loadAutoStickers();
        activeStickers.forEach(sticker => {
            if (!sticker.classList.contains("is-fixed") && !sticker.classList.contains("is-dragging")) {
                dropSticker(sticker);
            }
        });
    }, { passive: true });
    window.addEventListener("resize", updateHeaderVisibility, { passive: true });

    updateHeaderVisibility();
    loadAutoStickers();
});
