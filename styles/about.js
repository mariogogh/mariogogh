const aboutSection = document.querySelector("#about");
const nav = aboutSection.querySelector(".float-menu__nav");
const aboutLink = nav.querySelector('a[href="#about"]');
const links = Array.from(nav.querySelectorAll("a[href]"));
const backToTop = document.querySelector(".back-to-top");
const backToTopContainer = backToTop.closest(".svg-right-fixed");
const mobileViewport = window.matchMedia("(max-width: 767px)");

let aboutInView = false;
let navVisible = false;
let lastScrollY = window.scrollY;
let scrollFrame = 0;

function render() {
    if (!navVisible && nav.contains(document.activeElement)) {
        document.activeElement.blur();
    }

    nav.classList.toggle("is-visible", navVisible);
    nav.inert = !navVisible;
    nav.setAttribute("aria-hidden", String(!navVisible));

    if (aboutInView) {
        aboutLink.setAttribute("aria-current", "location");
    } else {
        aboutLink.removeAttribute("aria-current");
    }
}

const aboutObserver = new IntersectionObserver(([entry]) => {
    aboutInView = entry.isIntersecting && entry.intersectionRatio > 0;
    render();
}, { threshold: 0 });

aboutObserver.observe(aboutSection);

function updateBackToTop() {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const visible = !mobileViewport.matches
        && scrollableHeight > 0 && window.scrollY >= scrollableHeight / 2;

    if (!visible && document.activeElement === backToTop) {
        backToTop.blur();
    }

    backToTopContainer.classList.toggle("is-visible", visible);
    backToTop.inert = !visible;
    backToTop.setAttribute("aria-hidden", String(!visible));
}

const handleScroll = () => {
    if (scrollFrame) return;

    scrollFrame = window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const scrollDelta = currentScrollY - lastScrollY;
        lastScrollY = currentScrollY;

        if (scrollDelta !== 0) {
            const shouldShow = scrollDelta < 0;
            if (navVisible !== shouldShow) {
                navVisible = shouldShow;
                render();
            }
        }

        updateBackToTop();
        scrollFrame = 0;
    });
};

window.addEventListener("scroll", handleScroll, { passive: true });
window.addEventListener("resize", updateBackToTop);
if ("ResizeObserver" in window) {
    new ResizeObserver(updateBackToTop).observe(document.body);
}
updateBackToTop();

nav.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!link || !nav.contains(link)) return;

    const tab = Array.from(document.querySelectorAll(".tab-button"))
        .find((button) => button.dataset.target === link.dataset.view);
    tab?.click();

    const target = document.querySelector(link.getAttribute("href"));
    target?.focus({ preventScroll: true });
});

nav.addEventListener("keydown", (event) => {
    const currentLink = event.target instanceof Element
        ? event.target.closest("a[href]")
        : null;
    const index = links.indexOf(currentLink);
    if (index < 0) return;

    if (event.key === " " || event.key === "Spacebar") {
        event.preventDefault();
        currentLink.click();
        return;
    }

    const direction = {
        ArrowRight: 1,
        ArrowDown: 1,
        ArrowLeft: -1,
        ArrowUp: -1,
    }[event.key];

    if (!direction) return;

    event.preventDefault();
    links[(index + direction + links.length) % links.length].focus();
});

backToTop.addEventListener("click", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
    });
});
