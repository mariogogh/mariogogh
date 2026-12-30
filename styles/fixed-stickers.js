document.documentElement.classList.add('stickers-enabled');

document.addEventListener('DOMContentLoaded', () => {
    const stickers = document.querySelectorAll('.sticker-drag');
    let topZIndex = 10;

    stickers.forEach((sticker) => {
        let isDragging = false;
        let startX = 0;
        let startY = 0;
        let currentX = 0;
        let currentY = 0;

        sticker.addEventListener('pointerdown', (e) => {
            isDragging = true;
            sticker.classList.add('is-dragging');
            sticker.setPointerCapture(e.pointerId);

            // Traz o sticker arrastado para a frente dos outros
            topZIndex += 1;
            sticker.style.zIndex = topZIndex;

            startX = e.clientX;
            startY = e.clientY;
        });

        sticker.addEventListener('pointermove', (e) => {
            if (!isDragging) return;

            const dx = e.clientX - startX;
            const dy = e.clientY - startY;

            sticker.style.transform = `translate(${currentX + dx}px, ${currentY + dy}px)`;
        });

        const endDrag = (e) => {
            if (!isDragging) return;
            isDragging = false;
            sticker.classList.remove('is-dragging');

            currentX += e.clientX - startX;
            currentY += e.clientY - startY;
        };

        sticker.addEventListener('pointerup', endDrag);
        sticker.addEventListener('pointercancel', endDrag);
    });

    const revealStickers = () => {
        requestAnimationFrame(() => {
            stickers.forEach((sticker) => sticker.classList.add('is-visible'));
        });
    };

    if (document.readyState === 'complete') {
        revealStickers();
    } else {
        window.addEventListener('load', revealStickers, { once: true });
    }
});