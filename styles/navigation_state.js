window.portfolioNavigation = (() => {
    const footer = document.querySelector("#contact");
    const preceding = footer?.previousElementSibling;
    let previousScroll = window.scrollY;
    let direction = 0;

    const getState = () => {
        const scroll = window.scrollY;
        if (scroll !== previousScroll) {
            direction = Math.sign(scroll - previousScroll);
            previousScroll = scroll;
        }

        const activationLine = window.innerHeight * 0.42;
        const precedingBottom = preceding?.getBoundingClientRect().bottom;
        const footerTop = precedingBottom ?? Infinity;
        const footerReached = footerTop <= activationLine;

        return {
            activationLine,
            direction,
            footerTop,
            footerScrollTop: precedingBottom === undefined ? undefined : precedingBottom + scroll,
            footerReached,
            footerHidden: footerReached && direction >= 0
        };
    };

    return { getState };
})();
