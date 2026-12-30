const aboutSection = document.querySelector("#about");
const nav = aboutSection.querySelector(".float-menu__nav");
const aboutLink = nav.querySelector('a[href="#about"]');
const links = Array.from(nav.querySelectorAll("a[href]"));
const workSection = document.querySelector("#works");
const contactSection = document.querySelector("#contact");
const tabs = document.querySelector(".tabs");
const backToTop = document.querySelector(".back-to-top");
const backToTopContainer = backToTop.closest(".svg-right-fixed");
const mobileViewport = window.matchMedia("(max-width: 767px)");
const lifecycle = new AbortController();
const sections = [aboutSection, workSection, contactSection].filter(Boolean);
const sectionObserver = new IntersectionObserver(updateActiveNavigation, {
    rootMargin: "-40% 0px -45% 0px",
    threshold: 0
});

let navVisible = false;
let scrollFrame = 0;
let selectedView = document.querySelector(".tab-button.active")?.dataset.target || "all";

function setActiveNavLink(link) {
    const activeIndex = links.indexOf(link);
    if (activeIndex < 0) return;

    links.forEach(item => {
        if (item === link) item.setAttribute("aria-current", "location");
        else item.removeAttribute("aria-current");
    });
    nav.style.setProperty("--nav-active-index", String(activeIndex));
}

function updateActiveNavigation() {
    const activationLine = window.innerHeight * 0.42;
    const currentSection = sections
        .map(section => ({ section, bounds: section.getBoundingClientRect() }))
        .filter(({ bounds }) => bounds.top <= activationLine && bounds.bottom >= activationLine)
        .sort((a, b) => a.bounds.bottom - a.bounds.top - (b.bounds.bottom - b.bounds.top))[0]
        ?.section;

    const shouldShowNav = currentSection === workSection || currentSection === contactSection;
    if (navVisible !== shouldShowNav) {
        navVisible = shouldShowNav;
        renderNavVisibility();
    }

    if (currentSection === aboutSection) setActiveNavLink(aboutLink);
    else if (currentSection === workSection) {
        setActiveNavLink(links[selectedView === "cases" ? 2 : 1]);
    } else if (currentSection === contactSection) {
        setActiveNavLink(links[3]);
    }
}

function renderNavVisibility() {
    if (!navVisible && nav.contains(document.activeElement)) {
        document.activeElement.blur();
    }
    nav.classList.toggle("is-visible", navVisible);
    nav.inert = !navVisible;
    nav.setAttribute("aria-hidden", String(!navVisible));
}

function updateBackToTop() {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const visible = !mobileViewport.matches
        && scrollableHeight > 0 && window.scrollY >= scrollableHeight / 2;

    if (!visible && document.activeElement === backToTop) backToTop.blur();
    backToTopContainer.classList.toggle("is-visible", visible);
    backToTop.inert = !visible;
    backToTop.setAttribute("aria-hidden", String(!visible));
}

renderNavVisibility();
sections.forEach(section => sectionObserver.observe(section));
updateActiveNavigation();

const handleScroll = () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => {
        updateActiveNavigation();
        updateBackToTop();
        scrollFrame = 0;
    });
};

window.addEventListener("scroll", handleScroll, {
    passive: true,
    signal: lifecycle.signal
});
window.addEventListener("resize", () => {
    updateActiveNavigation();
    updateBackToTop();
}, { passive: true, signal: lifecycle.signal });

let resizeObserver;
if ("ResizeObserver" in window) {
    resizeObserver = new ResizeObserver(updateBackToTop);
    resizeObserver.observe(document.body);
}
updateBackToTop();

nav.addEventListener("click", event => {
    const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!link || !nav.contains(link)) return;

    if (link.dataset.view) {
        selectedView = link.dataset.view;
        const tab = document.querySelector(`.tab-button[data-target="${selectedView}"]`);
        tab?.click();
    }
    setActiveNavLink(link);

    const target = document.querySelector(link.getAttribute("href"));
    target?.focus({ preventScroll: true });
}, { signal: lifecycle.signal });

nav.addEventListener("keydown", event => {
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
        ArrowUp: -1
    }[event.key];
    if (!direction) return;

    event.preventDefault();
    links[(index + direction + links.length) % links.length].focus();
}, { signal: lifecycle.signal });

tabs?.addEventListener("click", event => {
    const button = event.target instanceof Element
        ? event.target.closest(".tab-button")
        : null;
    if (!button) return;

    selectedView = button.dataset.target || "all";
    if (document.elementFromPoint(window.innerWidth / 2, window.innerHeight * 0.42)
        ?.closest("#works")) {
        setActiveNavLink(links[selectedView === "cases" ? 2 : 1]);
    }
}, { signal: lifecycle.signal });

backToTop.addEventListener("click", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
    });
}, { signal: lifecycle.signal });

window.addEventListener("pagehide", () => {
    lifecycle.abort();
    sectionObserver.disconnect();
    resizeObserver?.disconnect();
    if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
}, { once: true });
