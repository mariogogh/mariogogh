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
        "images/stickers/15_stickers_pentool.png",
        "images/stickers/16_stickers_work.png",
        "images/stickers/17_stickers_onair.png",
        "images/stickers/18_stickers_bomb.png",
        "images/stickers/19_stickers_he_man.png",
        "images/stickers/20_stickers_godzila.png",
        "images/stickers/21_stickers_figma.png",
        "images/stickers/22_stickers_itworks.png",
        "images/stickers/23_stickers_fish.png",
        "images/stickers/24_stickers_stamp.png",
        "images/stickers/25_stickers_et.png",
        "images/stickers/26_stickers_fresh.png",
        "images/stickers/27_stickers_2027.png",
        "images/stickers/28_stickers_eye_.png",
        "images/stickers/29_stickers_work_remote.png",
    ];

    const canHover = window.matchMedia("(hover: hover)");
    let headerHideTimer;

    const activeStickers = new Set();
    let nextSticker = 0;

    const removeSticker = sticker => {
        activeStickers.delete(sticker);
        sticker.remove();
    };

    const dropSticker = sticker => {
        if (!activeStickers.has(sticker) || sticker.classList.contains("is-falling")) return;

        sticker.classList.remove("is-dragging", "is-entering");
        sticker.classList.add("is-falling");
        window.setTimeout(() => removeSticker(sticker), 750);
    };

    const isPastHero = () => intro.getBoundingClientRect().top <= window.innerHeight;

    const setHeaderVisible = visible => {
        if (!visible && header.contains(document.activeElement)) {
            document.activeElement.blur();
        }
        header.classList.toggle("is-visible", visible);
        header.inert = !visible;
        header.setAttribute("aria-hidden", String(!visible));
    };

    const hideHeader = () => {
        clearTimeout(headerHideTimer);
        setHeaderVisible(false);
    };

    const scheduleHeaderHide = () => {
        clearTimeout(headerHideTimer);
        headerHideTimer = window.setTimeout(() => {
            // Mantém a navbar enquanto o avatar estiver em uso
            const inUse = (canHover.matches && header.matches(":hover"))
                || header.querySelector(":focus-visible");
            if (!inUse) hideHeader();
        }, navHideDelay); // definido em about.js
    };

    const showHeaderWhileScrolling = () => {
        setHeaderVisible(isPastHero());
        scheduleHeaderHide();
    };

    const addSticker = () => {
        const index = nextSticker;
        nextSticker = (nextSticker + 1) % stickers.length;

        const sticker = document.createElement("button");
        sticker.type = "button";
        sticker.className = "easter-egg-sticker is-entering";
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
        const maxLeft = Math.max(8, window.innerWidth - width - 16);
        const minLeft = Math.min(72, maxLeft);
        const maxTop = Math.max(16, window.innerHeight - width - 24);
        const minTop = Math.min(88, maxTop);
        const rotation = Math.round(Math.random() * 20 - 10);

        sticker.style.left = `${Math.round(minLeft + Math.random() * (maxLeft - minLeft))}px`;
        sticker.style.top = `${Math.round(minTop + Math.random() * (maxTop - minTop))}px`;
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
    };

    avatar.addEventListener("click", addSticker);
    window.addEventListener("scroll", () => {
        showHeaderWhileScrolling();
        activeStickers.forEach(dropSticker);
    }, { passive: true });
    // Resize (ex.: barra do navegador no celular) não deve reexibir a navbar
    window.addEventListener("resize", () => {
        if (!isPastHero()) hideHeader();
    }, { passive: true });
    header.addEventListener("pointerleave", scheduleHeaderHide);
    header.addEventListener("focusout", scheduleHeaderHide);

    onSlideshowInteraction(hideHeader);

    showHeaderWhileScrolling();
});
