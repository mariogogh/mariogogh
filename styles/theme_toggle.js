document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    const surfaces = document.querySelectorAll(".theme-surface");
    if (!button || !surfaces.length) return;

    const root = document.documentElement;
    let scrollFrame = 0;

    const updateLabel = () => {
        button.setAttribute("aria-label", root.dataset.theme === "light"
            ? "Switch to dark mode"
            : "Switch to light mode");
    };

    const updateVisibility = () => {
        scrollFrame = 0;
        const first = surfaces[0].getBoundingClientRect();
        const last = surfaces[surfaces.length - 1].getBoundingClientRect();
        const visible = first.top <= window.innerHeight && last.bottom > 0;
        if (!visible && document.activeElement === button) button.blur();
        button.classList.toggle("is-visible", visible);
        button.inert = !visible;
        button.setAttribute("aria-hidden", String(!visible));
    };

    const scheduleVisibility = () => {
        if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateVisibility);
    };

    button.addEventListener("click", () => {
        const theme = root.dataset.theme === "light" ? "dark" : "light";
        root.dataset.theme = theme;
        updateLabel();
        try {
            localStorage.setItem("portfolio-theme", theme);
        } catch (error) {
            console.warn("Could not save the theme:", error);
        }
    });

    window.addEventListener("scroll", scheduleVisibility, { passive: true });
    window.addEventListener("resize", scheduleVisibility);
    window.addEventListener("load", scheduleVisibility);
    if ("ResizeObserver" in window) {
        const observer = new ResizeObserver(scheduleVisibility);
        surfaces.forEach(surface => observer.observe(surface));
    }
    updateLabel();
    updateVisibility();
});
