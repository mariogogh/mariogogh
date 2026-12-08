/**
 * Fixed Stickers Module
 * Manages viewport-aware sticky stickers with drag & drop support
 * Features:
 * - Delay-triggered appearance based on section visibility
 * - Drag & drop with fixed positioning
 * - Peel effect on one sticker per section
 * - Progressive fill effect in footer
 */

class FixedStickersManager {
    constructor() {
        this.stickers = [];
        this.sectionObservers = new Map();
        this.sectionTimers = new Map();
        this.sections = [];
        this.initialize();
    }

    initialize() {
        // Define sections with their configuration
        this.sections = [
            {
                selector: '.hero_A',
                delay: 3500,
                stickerCount: 3,
                positions: [
                    { top: '15%', left: '8%', rotation: -12 },
                    { top: '45%', left: '82%', rotation: 18 },
                    { top: '72%', left: '12%', rotation: -8 },
                ],
            },
            {
                selector: '#about',
                delay: 2500,
                stickerCount: 2,
                positions: [
                    { top: '20%', left: '78%', rotation: 15 },
                    { top: '65%', left: '10%', rotation: -10 },
                ],
            },
            {
                selector: '#works',
                delay: 2500,
                stickerCount: 2,
                positions: [
                    { top: '25%', left: '85%', rotation: -14 },
                    { top: '60%', left: '8%', rotation: 12 },
                ],
            },
            {
                selector: '#contact',
                delay: 1000,
                stickerCount: 10,
                isFooter: true,
                isProgressive: true,
                progressiveDelay: 150,
                positions: [
                    { top: '10%', left: '5%', rotation: 8 },
                    { top: '15%', left: '85%', rotation: -12 },
                    { top: '35%', left: '15%', rotation: 15 },
                    { top: '40%', left: '75%', rotation: -8 },
                    { top: '55%', left: '8%', rotation: -10 },
                    { top: '60%', left: '82%', rotation: 12 },
                    { top: '75%', left: '20%', rotation: -15 },
                    { top: '78%', left: '70%', rotation: 10 },
                    { top: '85%', left: '12%', rotation: 14 },
                    { top: '88%', left: '88%', rotation: -6 },
                ],
            },
        ];

        this.allStickersList = this.getRandomStickers();
        this.initializeSections();
    }

    getRandomStickers() {
        const availableStickers = [
            'images/stickers/00_stickers_olar.png',
            'images/stickers/01_stickers_sk8.png',
            'images/stickers/02_stickers_vailaefaz.png',
            'images/stickers/03_stickers_nice02.png',
            'images/stickers/04_stickers_pen.png',
            'images/stickers/05_stickers_it_isfine.png',
            'images/stickers/06_stickers_star.png',
            'images/stickers/07_stickers_moka.png',
            'images/stickers/08_stickers_gira.png',
            'images/stickers/09_stickers_cawabanga.png',
            'images/stickers/10_stickers_cogu.png',
            'images/stickers/11_stickers_nice01.png',
            'images/stickers/12_stickers_victory.png',
            'images/stickers/13_stickers_rock_rock.png',
            'images/stickers/14_stickers_erick.png',
            'images/stickers/15_stickers_pentool.png.png',
            'images/stickers/16_stickers_work.png.png',
            'images/stickers/17_stickers_onair.png.png',
            'images/stickers/18_stickers_bomb.png.png',
            'images/stickers/19_stickers_he_man.png.png',
            'images/stickers/20_stickers_godzila.png.png',
            'images/stickers/21_stickers_figma.png.png',
            'images/stickers/22_stickers_itworks.png.png',
            'images/stickers/23_stickers_fish.png',
            'images/stickers/24_stickers_stamp.png',
            'images/stickers/25_stickers_et.png',
            'images/stickers/26_stickers_fresh.png',
            'images/stickers/27_stickers_2027.png',
            'images/stickers/28_stickers_eye_.png',
            'images/stickers/29_stickers_work_remote.png',
        ];

        return availableStickers;
    }

    initializeSections() {
        this.sections.forEach((section) => {
            const element = document.querySelector(section.selector);
            if (!element) return;

            // Ensure position: relative for absolute positioning
            if (getComputedStyle(element).position === 'static') {
                element.style.position = 'relative';
            }

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            this.startSectionTimer(section);
                        } else {
                            this.cancelSectionTimer(section);
                        }
                    });
                },
                { threshold: 0.1 }
            );

            observer.observe(element);
            this.sectionObservers.set(section.selector, {
                observer,
                element,
                timerRunning: false,
            });
        });
    }

    startSectionTimer(section) {
        const key = section.selector;
        if (this.sectionTimers.has(key)) return;

        const observerData = this.sectionObservers.get(key);
        observerData.timerRunning = true;

        if (section.isProgressive && section.isFooter) {
            this.startProgressiveFooterTimer(section);
        } else {
            const timer = setTimeout(() => {
                if (observerData.timerRunning) {
                    this.renderStickers(section);
                }
                this.sectionTimers.delete(key);
            }, section.delay);

            this.sectionTimers.set(key, timer);
        }
    }

    startProgressiveFooterTimer(section) {
        const key = section.selector;
        const element = this.sectionObservers.get(key).element;
        const observerData = this.sectionObservers.get(key);

        // Initial delay before starting progressive appearance
        const initialTimer = setTimeout(() => {
            if (!observerData.timerRunning) return;

            section.positions.forEach((pos, index) => {
                const progressiveTimer = setTimeout(() => {
                    if (!observerData.timerRunning) return;
                    this.createFixedSticker(section, element, pos, index);
                }, index * section.progressiveDelay);

                // Track progressive timers
                if (!this.sectionTimers.has(key)) {
                    this.sectionTimers.set(key, []);
                }
                if (Array.isArray(this.sectionTimers.get(key))) {
                    this.sectionTimers.get(key).push(progressiveTimer);
                }
            });
        }, section.delay);

        this.sectionTimers.set(key, initialTimer);
    }

    cancelSectionTimer(section) {
        const key = section.selector;
        const observerData = this.sectionObservers.get(key);
        observerData.timerRunning = false;

        const timer = this.sectionTimers.get(key);
        if (timer) {
            if (Array.isArray(timer)) {
                timer.forEach(clearTimeout);
            } else {
                clearTimeout(timer);
            }
            this.sectionTimers.delete(key);
        }
    }

    renderStickers(section) {
        const element = this.sectionObservers.get(section.selector).element;
        section.positions.forEach((pos, index) => {
            this.createFixedSticker(section, element, pos, index);
        });
    }

    createFixedSticker(section, container, position, index) {
        const sticker = document.createElement('button');
        sticker.type = 'button';
        sticker.className = 'fixed-sticker is-entering';

        // Apply peel effect to exactly one sticker per section
        if (index === 0) {
            sticker.classList.add('sticker--peel');
        }

        sticker.setAttribute('aria-label', `Sticker fixo. Arraste para mover.`);

        // Create image element
        const image = document.createElement('img');
        const randomSticker =
            this.allStickersList[
                Math.floor(Math.random() * this.allStickersList.length)
            ];
        image.src = randomSticker;
        image.alt = '';
        image.draggable = false;

        sticker.appendChild(image);

        // Set fixed position with percentages
        sticker.style.top = position.top;
        sticker.style.left = position.left;
        sticker.style.setProperty('--sticker-rotation', `${position.rotation}deg`);

        // Handle animation end
        sticker.addEventListener(
            'animationend',
            (event) => {
                if (event.animationName === 'fixed-sticker-fade-in') {
                    sticker.classList.remove('is-entering');
                }
            },
            { once: true }
        );

        // Drag & drop functionality
        this.setupDragAndDrop(sticker, container, position);

        container.appendChild(sticker);
        this.stickers.push(sticker);
    }

    setupDragAndDrop(sticker, container, originalPosition) {
        let pointerId = null;
        let pointerStartX = 0;
        let pointerStartY = 0;
        let stickerStartLeft = 0;
        let stickerStartTop = 0;

        sticker.addEventListener('pointerdown', (event) => {
            if (event.button !== 0 || sticker.classList.contains('is-falling'))
                return;

            event.preventDefault();
            const bounds = sticker.getBoundingClientRect();
            pointerId = event.pointerId;
            pointerStartX = event.clientX;
            pointerStartY = event.clientY;
            stickerStartLeft = bounds.left;
            stickerStartTop = bounds.top;
            sticker.classList.add('is-dragging');
            sticker.setPointerCapture(pointerId);
        });

        sticker.addEventListener('pointermove', (event) => {
            if (event.pointerId !== pointerId) return;

            const containerRect = container.getBoundingClientRect();
            const left = stickerStartLeft + event.clientX - pointerStartX;
            const top = stickerStartTop + event.clientY - pointerStartY;

            // Convert to percentages relative to container
            const leftPercent =
                ((left - containerRect.left) / containerRect.width) * 100;
            const topPercent =
                ((top - containerRect.top) / containerRect.height) * 100;

            // Clamp to container bounds
            const clampedLeft = Math.max(
                0,
                Math.min(leftPercent, 100 - 12)
            );
            const clampedTop = Math.max(0, Math.min(topPercent, 100 - 12));

            sticker.style.left = `${clampedLeft}%`;
            sticker.style.top = `${clampedTop}%`;
        });

        const endDrag = (event) => {
            if (event.pointerId !== pointerId) return;

            pointerId = null;
            sticker.classList.remove('is-dragging');
        };

        sticker.addEventListener('pointerup', endDrag);
        sticker.addEventListener('pointercancel', endDrag);
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new FixedStickersManager();
    });
} else {
    new FixedStickersManager();
}
