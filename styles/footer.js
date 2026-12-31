document.addEventListener("DOMContentLoaded", () => {
    const email = document.querySelector(".footer-email");
    const footer = email?.closest(".site-footer");
    const link = email?.querySelector("[data-copy-email]");
    const feedback = footer?.querySelector(".footer-email-feedback");
    const label = feedback?.querySelector(".footer-email-feedback__label");
    const status = email?.querySelector(".footer-email-status");
    if (!email || !footer || !link || !feedback || !label || !status) return;

    const address = link.textContent.trim();
    let feedbackTimer = null;
    let state = null;
    let lastPointer = null;
    link.setAttribute("aria-label", `Copy email address: ${address}`);

    const positionFeedback = (x, y) => {
        const bounds = footer.getBoundingClientRect();
        const width = feedback.offsetWidth;
        const height = feedback.offsetHeight;
        const localX = x - bounds.left;
        const localY = y - bounds.top;
        const left = Math.max(8, Math.min(footer.clientWidth - width - 8, localX + 16));
        let top = localY - height - 14;
        if (top < 8) top = localY + 18;
        top = Math.max(8, Math.min(footer.clientHeight - height - 8, top));
        feedback.style.left = `${left}px`;
        feedback.style.top = `${top}px`;
    };

    const setFeedback = next => {
        state = next;
        if (next) {
            footer.dataset.feedback = next;
            label.textContent = next === "clicked" ? "Copied!" : next === "error" ? "Copy unavailable" : "Copy email";
        } else {
            delete footer.dataset.feedback;
        }
    };

    const hideFeedback = () => {
        window.clearTimeout(feedbackTimer);
        feedbackTimer = null;
        setFeedback(null);
    };

    const showCopy = () => {
        if (state === "clicked" || state === "error") return;
        setFeedback("copy");
    };

    const followPointer = event => {
        if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
        lastPointer = { x: event.clientX, y: event.clientY };
        positionFeedback(lastPointer.x, lastPointer.y);
        showCopy();
    };

    const copyWithSelection = () => {
        const active = document.activeElement;
        const field = document.createElement("textarea");
        field.value = address;
        field.readOnly = true;
        field.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none;";
        field.setAttribute("aria-hidden", "true");
        document.body.append(field);
        field.select();
        try {
            return document.execCommand("copy");
        } finally {
            field.remove();
            if (active instanceof HTMLElement) active.focus({ preventScroll: true });
        }
    };

    const copyEmail = async () => {
        if (navigator.clipboard?.writeText) {
            try {
                await navigator.clipboard.writeText(address);
                return true;
            } catch (error) {
                console.warn("Could not use the clipboard API; trying the selection fallback:", error);
            }
        }
        try {
            return copyWithSelection();
        } catch (error) {
            console.warn("Could not copy the email address:", error);
            return false;
        }
    };

    link.addEventListener("pointerenter", followPointer);
    link.addEventListener("pointermove", followPointer);
    link.addEventListener("pointerleave", () => {
        lastPointer = null;
        if (state === "copy" && document.activeElement !== link) hideFeedback();
    });
    link.addEventListener("focus", () => {
        if (!lastPointer) {
            const bounds = link.getBoundingClientRect();
            positionFeedback(bounds.left + bounds.width / 2, bounds.top);
        }
        showCopy();
    });
    link.addEventListener("blur", () => {
        if (state === "copy") hideFeedback();
    });
    link.addEventListener("click", async event => {
        event.preventDefault();
        window.clearTimeout(feedbackTimer);
        status.textContent = "";
        if (event.detail === 0 && !lastPointer) {
            const bounds = link.getBoundingClientRect();
            positionFeedback(bounds.left + bounds.width / 2, bounds.top);
        } else if (event.clientX || event.clientY) {
            positionFeedback(event.clientX, event.clientY);
        }
        const copied = await copyEmail();
        setFeedback(copied ? "clicked" : "error");
        status.textContent = copied ? "Email address copied." : "Could not copy the email address. You can select and copy it manually.";
        if (copied) {
            feedbackTimer = window.setTimeout(hideFeedback, 1400);
        } else {
            const selection = window.getSelection();
            if (selection) {
                const range = document.createRange();
                range.selectNodeContents(link);
                selection.removeAllRanges();
                selection.addRange(range);
            }
        }
    });
});
