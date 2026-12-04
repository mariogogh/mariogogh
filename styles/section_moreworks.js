const gridItems = document.querySelectorAll(".project_grid");
const preview = document.querySelector(".image-preview");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (preview && !reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame = 0;

    const animatePreview = () => {
        currentX += (targetX - currentX) * 0.18;
        currentY += (targetY - currentY) * 0.18;
        preview.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

        if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
            frame = window.requestAnimationFrame(animatePreview);
        } else {
            frame = 0;
        }
    };

    const movePreview = (event) => {
        const halfWidth = preview.offsetWidth / 2;
        const halfHeight = preview.offsetHeight / 2;
        targetX = Math.min(window.innerWidth - halfWidth, Math.max(halfWidth, event.clientX + 10));
        targetY = Math.min(window.innerHeight - halfHeight, Math.max(halfHeight, event.clientY + 10));

        if (!frame) frame = window.requestAnimationFrame(animatePreview);
    };

    gridItems.forEach((item) => {
        item.addEventListener("mouseenter", (event) => {
            const imageUrl = item.getAttribute("data-image");
            if (!imageUrl) return;

            preview.style.backgroundImage = `url(${imageUrl})`;
            preview.style.opacity = "1";
            movePreview(event);
        });

        item.addEventListener("mouseleave", () => {
            preview.style.opacity = "0";
        });

        item.addEventListener("mousemove", movePreview);
    });
}