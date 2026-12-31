document.addEventListener("DOMContentLoaded", () => {
    const avatar = document.querySelector(".logo-link");
    const header = document.querySelector(".site-header");
    const intro = document.querySelector(".intro-statement");
    if (!avatar || !header || !intro) return;

    const stickers = window.portfolioStickers;
    if (!stickers?.length) {
        console.warn("The portfolio sticker catalog is empty or unavailable.");
        return;
    }

    const activeStickers = new Map();
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const getStickerWidth = () => Math.min(180, Math.max(96, window.innerWidth * 0.24));
    let audioContext = null;
    let clickSound = null;
    let nextSticker = 0;

    const envelope = (time, attack, length, fall) => {
        if (time >= length) return 0;
        if (time < attack) return (time / attack) ** 1.3;
        return ((length - time) / (length - attack)) ** fall;
    };

    const createClickSound = context => {
        const rate = context.sampleRate;
        const buffer = context.createBuffer(1, Math.ceil(rate * 0.06), rate);
        const samples = buffer.getChannelData(0);
        const omega = 2 * Math.PI * 2900 / rate;
        const alpha = Math.sin(omega) / (2 * 1.25);
        const cosine = Math.cos(omega);
        const b0 = alpha / (1 + alpha);
        const b2 = -b0;
        const a1 = -2 * cosine / (1 + alpha);
        const a2 = (1 - alpha) / (1 + alpha);
        const sweep = Math.log(180 / 880) / 0.025;
        let x1 = 0;
        let x2 = 0;
        let y1 = 0;
        let y2 = 0;
        let peak = 0;

        for (let index = 0; index < samples.length; index++) {
            const time = index / rate;
            const noise = Math.random() * 2 - 1;
            const filtered = b0 * noise + b2 * x2 - a1 * y1 - a2 * y2;
            x2 = x1;
            x1 = noise;
            y2 = y1;
            y1 = filtered;
            if (time > 0.045) continue;

            let phase = 2 * Math.PI * 880 * Math.expm1(sweep * Math.min(time, 0.025)) / sweep;
            if (time > 0.025) phase += 2 * Math.PI * 180 * (time - 0.025);
            const body = Math.sin(phase) * envelope(time, 0.0005, 0.028, 2) * 0.115;
            const snap = filtered * envelope(time, 0.0004, 0.021, 2.4) * 0.8;
            samples[index] = body + snap;
            peak = Math.max(peak, Math.abs(samples[index]));
        }

        if (peak > 0) {
            for (let index = 0; index < samples.length; index++) {
                samples[index] *= 0.18 / peak;
            }
        }
        return buffer;
    };

    const playClick = () => {
        if (!AudioContext) return;
        if (!audioContext || audioContext.state === "closed") {
            audioContext = new AudioContext();
            clickSound = null;
        }

        const context = audioContext;
        const play = () => {
            if (context.state !== "running") return;

            if (!clickSound) clickSound = createClickSound(context);
            const source = context.createBufferSource();
            source.buffer = clickSound;
            source.connect(context.destination);
            source.start(context.currentTime);
        };

        if (context.state === "suspended" || context.state === "interrupted") {
            context.resume().then(play).catch(error => {
                console.warn("Could not play the sticker click sound:", error);
            });
        } else {
            play();
        }
    };

    const cancelScheduledDrop = (sticker, collection = activeStickers) => {
        if (!collection.has(sticker)) return;
        const timer = collection.get(sticker);
        if (timer === null) return;
        window.clearTimeout(timer);
        collection.set(sticker, null);
    };

    const dropSticker = (sticker, delay = 0, collection = activeStickers) => {
        if (!collection.has(sticker)) return;
        const timer = collection.get(sticker);
        if (delay > 0 && timer !== null) return;
        cancelScheduledDrop(sticker, collection);
        if (delay > 0) {
            collection.set(sticker, window.setTimeout(() => dropSticker(sticker, 0, collection), delay));
            return;
        }

        collection.delete(sticker);
        sticker.classList.remove("is-dragging", "is-entering");
        sticker.classList.add("is-falling");
        window.setTimeout(() => sticker.remove(), 750);
    };

    const dropStickersOnScroll = (collection = activeStickers) => {
        const pending = Array.from(collection.keys())
            .filter(sticker => collection.get(sticker) === null);
        for (let index = pending.length - 1; index > 0; index--) {
            const randomIndex = Math.floor(Math.random() * (index + 1));
            [pending[index], pending[randomIndex]] = [pending[randomIndex], pending[index]];
        }

        const stagger = Math.min(160, 800 / Math.max(1, pending.length - 1));
        pending.forEach((sticker, index) => {
            const jitter = Math.floor(Math.random() * Math.min(60, stagger / 2));
            dropSticker(sticker, Math.round(index * stagger + jitter), collection);
        });
    };

    const updateHeaderVisibility = () => {
        const visible = intro.getBoundingClientRect().top <= window.innerHeight
            && !window.portfolioNavigation.getState().footerHidden;
        if (!visible && header.contains(document.activeElement)) {
            document.activeElement.blur();
        }
        header.classList.toggle("is-visible", visible);
        header.inert = !visible;
        header.setAttribute("aria-hidden", String(!visible));
    };

    const addSticker = () => {
        playClick();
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

        const width = getStickerWidth();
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
            cancelScheduledDrop(sticker);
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
        activeStickers.set(sticker, null);
    };

    avatar.addEventListener("click", addSticker);
    window.addEventListener("scroll", () => {
        updateHeaderVisibility();
        dropStickersOnScroll();
    }, { passive: true });
    window.addEventListener("resize", updateHeaderVisibility, { passive: true });
    updateHeaderVisibility();

    const footer = document.querySelector(".site-footer");
    const archive = document.querySelector(".archive_works");
    const footerLayer = footer?.querySelector(".footer-stickers");
    if (!footer || !archive || !footerLayer) return;

    const footerStickers = new Map();
    let availableStickers = [];
    let availableSlots = [];
    let footerIdleTimer = null;
    let footerSpawnTimer = null;
    let footerVisible = false;
    let footerCount = 0;
    let footerLayout = null;
    let footerZIndex = 1;

    const shuffle = values => {
        const result = [...values];
        for (let index = result.length - 1; index > 0; index--) {
            const randomIndex = Math.floor(Math.random() * (index + 1));
            [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
        }
        return result;
    };

    const clearFooterTimers = () => {
        window.clearTimeout(footerIdleTimer);
        window.clearTimeout(footerSpawnTimer);
        footerIdleTimer = null;
        footerSpawnTimer = null;
    };

    const getFooterLayout = () => {
        const width = footer.clientWidth;
        const height = footer.clientHeight;
        const columns = Math.max(3, Math.min(8, Math.floor(width / 140)));
        const rows = Math.ceil(stickers.length / columns);
        const size = getStickerWidth();
        const slots = Array.from({ length: stickers.length }, (_, index) => {
            const column = index % columns;
            const row = Math.floor(index / columns);
            return [((column + 0.5) / columns) * width, ((row + 0.5) / rows) * height];
        });
        return { width, height, size, slots, cellWidth: width / columns, cellHeight: height / rows };
    };

    const positionFooterSticker = (sticker, slot) => {
        const [x, y] = footerLayout.slots[slot];
        const jitterX = Number(sticker.dataset.footerJitterX || 0) * footerLayout.cellWidth;
        const jitterY = Number(sticker.dataset.footerJitterY || 0) * footerLayout.cellHeight;
        const stickerHeight = sticker.offsetHeight || footerLayout.size;
        sticker.style.left = `${Math.max(4, Math.min(footerLayout.width - footerLayout.size - 4, x + jitterX - footerLayout.size / 2))}px`;
        sticker.style.top = `${Math.max(4, Math.min(footerLayout.height - stickerHeight - 4, y + jitterY - stickerHeight / 2))}px`;
        sticker.style.setProperty("--footer-sticker-size", `${footerLayout.size}px`);
    };

    const focusFooterSticker = sticker => {
        const current = footerLayer.querySelector('.footer-sticker[tabindex="0"]');
        if (current && current !== sticker) current.tabIndex = -1;
        sticker.tabIndex = 0;
        sticker.focus({ preventScroll: true });
    };

    const enableFooterDrag = sticker => {
        let drag = null;

        sticker.addEventListener("pointerdown", event => {
            if (event.button !== 0 || sticker.classList.contains("is-falling")) return;
            event.preventDefault();
            cancelScheduledDrop(sticker, footerStickers);
            focusFooterSticker(sticker);
            const bounds = sticker.getBoundingClientRect();
            const footerBounds = footer.getBoundingClientRect();
            drag = {
                id: event.pointerId, x: event.clientX, y: event.clientY,
                left: bounds.left - footerBounds.left, top: bounds.top - footerBounds.top
            };
            sticker.style.zIndex = ++footerZIndex;
            sticker.classList.add("is-dragging");
            sticker.setPointerCapture(event.pointerId);
        });

        sticker.addEventListener("pointermove", event => {
            if (!drag || drag.id !== event.pointerId) return;
            const left = Math.max(0, Math.min(footer.clientWidth - sticker.offsetWidth, drag.left + event.clientX - drag.x));
            const top = Math.max(0, Math.min(footer.clientHeight - sticker.offsetHeight, drag.top + event.clientY - drag.y));
            sticker.style.left = `${left}px`;
            sticker.style.top = `${top}px`;
        });

        const endDrag = event => {
            if (!drag || drag.id !== event.pointerId) return;
            drag = null;
            sticker.classList.remove("is-dragging");
        };
        sticker.addEventListener("pointerup", endDrag);
        sticker.addEventListener("pointercancel", endDrag);
        sticker.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                const next = Array.from(footerStickers.keys()).find(item => item !== sticker);
                dropSticker(sticker, 0, footerStickers);
                if (next) focusFooterSticker(next);
                return;
            }
            if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
            event.preventDefault();
            const items = Array.from(footerStickers.keys());
            const index = items.indexOf(sticker);
            const step = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
            focusFooterSticker(items[(index + step + items.length) % items.length]);
        });
    };

    const spawnFooterSticker = () => {
        if (!footerVisible || footerCount >= stickers.length) {
            window.clearTimeout(footerSpawnTimer);
            footerSpawnTimer = null;
            return;
        }
        if (!availableStickers.length) availableStickers = shuffle(stickers);
        if (!availableSlots.length) availableSlots = shuffle(footerLayout.slots.map((_, index) => index));

        const sticker = document.createElement("button");
        sticker.type = "button";
        sticker.className = "easter-egg-sticker footer-sticker is-entering";
        sticker.tabIndex = footerStickers.size ? -1 : 0;
        const image = document.createElement("img");
        const source = availableStickers.pop();
        const index = stickers.indexOf(source);
        sticker.setAttribute("aria-label", `Sticker ${index + 1}. Drag to move, or press Enter to dismiss.`);
        image.addEventListener("load", () => positionFooterSticker(sticker, Number(sticker.dataset.footerSlot)), { once: true });
        image.src = source;
        image.alt = "";
        image.draggable = false;
        sticker.append(image);

        sticker.dataset.footerSlot = availableSlots.pop();
        sticker.dataset.footerJitterX = (Math.random() - 0.5) * 0.75;
        sticker.dataset.footerJitterY = (Math.random() - 0.5) * 0.75;
        positionFooterSticker(sticker, Number(sticker.dataset.footerSlot));
        sticker.style.setProperty("--sticker-rotation", `${Math.round(Math.random() * 20 - 10)}deg`);
        sticker.style.setProperty("--fall-rotation", `${Math.round(Math.random() * 36 - 18)}deg`);
        sticker.style.setProperty("--fall-x", `${Math.round(Math.random() * 120 - 60)}px`);
        sticker.addEventListener("animationend", event => {
            if (event.animationName === "easter-egg-drop-in") sticker.classList.remove("is-entering");
        }, { once: true });
        enableFooterDrag(sticker);
        footerLayer.append(sticker);
        footerStickers.set(sticker, null);
        footerCount++;

        if (footerCount >= stickers.length) {
            window.clearTimeout(footerSpawnTimer);
            footerSpawnTimer = null;
        }
    };

    const scheduleFooterSticker = () => {
        if (footerCount >= stickers.length) return;
        footerSpawnTimer = window.setTimeout(() => {
            footerSpawnTimer = null;
            spawnFooterSticker();
            scheduleFooterSticker();
        }, 120 + Math.random() * 220);
    };

    const updateFooterVisibility = () => {
        const visible = window.portfolioNavigation.getState().footerReached;
        if (visible === footerVisible) return;
        footerVisible = visible;
        if (visible) return;

        clearFooterTimers();
        dropStickersOnScroll(footerStickers);
        footerCount = 0;
        availableSlots = [];
    };

    const idleFooterStickers = () => {
        clearFooterTimers();
        if (!footerVisible) return;
        footerLayout = getFooterLayout();
        footerIdleTimer = window.setTimeout(() => {
            footerIdleTimer = null;
            spawnFooterSticker();
            scheduleFooterSticker();
        }, 2400);
    };

    window.addEventListener("scroll", () => {
        updateFooterVisibility();
        if (!footerVisible) return;
        dropStickersOnScroll(footerStickers);
        footerCount = 0;
        availableSlots = [];
        idleFooterStickers();
    }, { passive: true });
    window.addEventListener("resize", () => {
        updateFooterVisibility();
        footerLayout = getFooterLayout();
        const used = new Set();
        footerStickers.forEach((_, sticker) => {
            const slot = Number(sticker.dataset.footerSlot);
            used.add(slot);
            positionFooterSticker(sticker, slot);
        });
        availableSlots = shuffle(footerLayout.slots.map((_, index) => index).filter(index => !used.has(index)));
        idleFooterStickers();
    }, { passive: true });
    window.addEventListener("load", () => {
        updateFooterVisibility();
        idleFooterStickers();
    }, { once: true });
    updateFooterVisibility();
    idleFooterStickers();
});
