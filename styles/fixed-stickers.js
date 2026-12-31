document.documentElement.classList.add('stickers-enabled');

document.addEventListener('DOMContentLoaded', () => {
    const stickers = Array.from(document.querySelectorAll('.sticker-drag'));
    const hero = document.querySelector('.hero_A');
    const loadingScreen = document.getElementById('loading-screen');
    let loadingFinished = !loadingScreen;
    let revealTimer = null;
    let visible = false;
    let topZIndex = 10;
    let previousScroll = window.scrollY;
    let inHero = window.scrollY <= 24;
    const dragStates = new Map();
    const fallTimers = new Map();

    stickers.forEach((sticker) => {
        const drag = { active: false, pointer: null, startX: 0, startY: 0, x: 0, y: 0 };
        dragStates.set(sticker, drag);

        sticker.addEventListener('pointerdown', (e) => {
            if (e.button !== 0 || !sticker.classList.contains('is-visible')) return;
            drag.active = true;
            drag.pointer = e.pointerId;
            sticker.classList.add('is-dragging');
            sticker.setPointerCapture(e.pointerId);

            // Traz o sticker arrastado para a frente dos outros
            topZIndex += 1;
            sticker.style.zIndex = topZIndex;

            drag.startX = e.clientX;
            drag.startY = e.clientY;
        });

        sticker.addEventListener('pointermove', (e) => {
            if (!drag.active || drag.pointer !== e.pointerId) return;

            const dx = e.clientX - drag.startX;
            const dy = e.clientY - drag.startY;

            sticker.style.transform = `translate(${drag.x + dx}px, ${drag.y + dy}px)`;
        });

        const endDrag = (e) => {
            if (!drag.active || drag.pointer !== e.pointerId) return;
            drag.active = false;
            drag.pointer = null;
            sticker.classList.remove('is-dragging');

            drag.x += e.clientX - drag.startX;
            drag.y += e.clientY - drag.startY;
        };

        sticker.addEventListener('pointerup', endDrag);
        sticker.addEventListener('pointercancel', endDrag);
    });

    const isHeroTop = () => hero && window.scrollY <= 24 && hero.getBoundingClientRect().bottom > 0;

    const clearReveal = () => {
        window.clearTimeout(revealTimer);
        revealTimer = null;
    };

    const clearFalls = () => {
        fallTimers.forEach(timer => window.clearTimeout(timer));
        fallTimers.clear();
        stickers.forEach(sticker => sticker.classList.remove('is-falling'));
    };

    const revealStickers = () => {
        if (revealTimer !== null || visible || !loadingFinished || !isHeroTop()) return;
        revealTimer = window.setTimeout(() => {
            revealTimer = null;
            if (!loadingFinished || !isHeroTop()) return;
            clearFalls();
            stickers.forEach(sticker => {
                const drag = dragStates.get(sticker);
                drag.active = false;
                drag.pointer = null;
                drag.x = 0;
                drag.y = 0;
                sticker.style.removeProperty('transform');
                sticker.classList.remove('is-dragging');
                sticker.classList.add('is-visible');
            });
            visible = true;
        }, 2000);
    };

    const fallStickers = () => {
        clearReveal();
        if (!visible) return;
        visible = false;
        const order = [...stickers];
        for (let index = order.length - 1; index > 0; index--) {
            const randomIndex = Math.floor(Math.random() * (index + 1));
            [order[index], order[randomIndex]] = [order[randomIndex], order[index]];
        }
        const stagger = Math.min(160, 800 / Math.max(1, order.length - 1));
        order.forEach((sticker, index) => {
            const jitter = Math.floor(Math.random() * Math.min(60, stagger / 2));
            const timer = window.setTimeout(() => {
                const drag = dragStates.get(sticker);
                if (drag.pointer !== null && sticker.hasPointerCapture(drag.pointer)) {
                    sticker.releasePointerCapture(drag.pointer);
                }
                drag.active = false;
                drag.pointer = null;
                sticker.classList.remove('is-visible', 'is-dragging');
                sticker.style.setProperty('--fall-x', `${Math.round(Math.random() * 120 - 60)}px`);
                sticker.style.setProperty('--fall-rotation', `${Math.round(Math.random() * 36 - 18)}deg`);
                sticker.classList.add('is-falling');
                fallTimers.set(sticker, window.setTimeout(() => {
                    sticker.classList.remove('is-falling');
                    fallTimers.delete(sticker);
                }, 750));
            }, Math.round(index * stagger + jitter));
            fallTimers.set(sticker, timer);
        });
    };

    window.addEventListener('scroll', () => {
        const scroll = window.scrollY;
        if (scroll === previousScroll) return;
        const wasInHero = inHero;
        inHero = isHeroTop();
        if (scroll > previousScroll || !inHero) fallStickers();
        if (inHero && (!wasInHero || scroll === 0)) revealStickers();
        previousScroll = scroll;
    }, { passive: true });

    if (loadingScreen) {
        window.addEventListener('portfolio:loading-complete', () => {
            loadingFinished = true;
            revealStickers();
        }, { once: true });
    }

    revealStickers();
});