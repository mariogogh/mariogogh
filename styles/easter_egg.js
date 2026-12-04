document.addEventListener("DOMContentLoaded", () => {
    const avatar = document.querySelector(".logo-link");
    const header = document.querySelector(".site-header");
    const intro = document.querySelector(".intro-statement");
    if (!avatar || !header || !intro) return;

    const stickers = [
        "images/stickers/sticker_paul.png",
        "images/stickers/sticker_keyboard_cat.png",
        "images/stickers/sticker_david.png",
        "images/stickers/sticker_cat.png",
        "images/stickers/sticker_bowie.png",
        "images/stickers/sticker_hello.png",
        "images/stickers/sticker_cage.png",
        "images/stickers/sticker_cat.png",
        "images/stickers/sticker_bird.png",
        "images/stickers/sticker_amazing.png"
    ];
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

    const updateHeaderVisibility = () => {
        const visible = intro.getBoundingClientRect().top <= window.innerHeight;
        if (!visible && header.contains(document.activeElement)) {
            document.activeElement.blur();
        }
        header.classList.toggle("is-visible", visible);
        header.inert = !visible;
        header.setAttribute("aria-hidden", String(!visible));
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
    window.addEventListener(
        "scroll",
        () => {
            updateHeaderVisibility();
            activeStickers.forEach(dropSticker);
        },
        { passive: true }
    );
    window.addEventListener("resize", updateHeaderVisibility, { passive: true });
    updateHeaderVisibility();
});
