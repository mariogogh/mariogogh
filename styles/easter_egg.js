document.addEventListener("DOMContentLoaded", () => {
    const stickers = [
        "images/stickers/00_stickers_olar.png",
        "images/stickers/01_stickers_sk8.png",
        "images/stickers/02_stickers_vailaefaz.png",
        "images/stickers/03_stickers_nice02.png",
        "images/stickers/04_stickers_pen.png",
        "images/stickers/05_stickers_it_isfine.png",
        "images/stickers/06_stickers_star.png",
        "images/stickers/07_stickers_moka.png",
        "images/stickers/08_stickers_gira.png",
        "images/stickers/09_stickers_cawabanga.png",
        "images/stickers/10_stickers_cogu.png",
        "images/stickers/11_stickers_nice01.png",
        "images/stickers/12_stickers_victory.png",
        "images/stickers/13_stickers_rock_rock.png",
        "images/stickers/14_stickers_erick.png",
        "images/stickers/15_stickers_pentool.png.png",
        "images/stickers/16_stickers_work.png.png",
        "images/stickers/17_stickers_onair.png.png",
        "images/stickers/18_stickers_bomb.png.png",
        "images/stickers/19_stickers_he_man.png.png",
        "images/stickers/20_stickers_godzila.png.png",
        "images/stickers/21_stickers_figma.png.png",
        "images/stickers/22_stickers_itworks.png.png",
        "images/stickers/23_stickers_fish.png",
        "images/stickers/24_stickers_stamp.png",
        "images/stickers/25_stickers_et.png",
        "images/stickers/26_stickers_fresh.png",
        "images/stickers/27_stickers_2027.png",
        "images/stickers/28_stickers_eye_.png",
        "images/stickers/29_stickers_work_remote.png",
    ];

    // Static sticker configurations for each section
    // All positions are in percentages (%) relative to the section container
    const sectionConfigs = {
        "hero": {
            selector: ".hero_A",
            delay: 3500,
            loaded: false,
            stickers: [
                { src: stickers[0], left: "5%", top: "10%", rotation: "-15deg" },
                { src: stickers[1], left: "2%", top: "35%", rotation: "8deg" },
                { src: stickers[2], left: "8%", top: "55%", rotation: "-20deg" },
            ]
        },
        "about": {
            selector: "#about",
            delay: 2500,
            loaded: false,
            stickers: [
                { src: stickers[3], right: "10%", top: "15%", rotation: "12deg" },
            ]
        },
        "about-profile": {
            selector: ".about__details",
            delay: 2500,
            loaded: false,
            stickers: [
                { src: stickers[4], left: "15%", top: "20%", rotation: "-8deg" },
                { src: stickers[5], left: "22%", top: "50%", rotation: "15deg" },
                { src: stickers[6], left: "10%", top: "70%", rotation: "-12deg" },
            ]
        },
        "works": {
            selector: "#works",
            delay: 2000,
            loaded: false,
            stickers: [
                { src: stickers[7], left: "5%", top: "8%", rotation: "-10deg" },
            ]
        },
        "contact": {
            selector: "#contact",
            delay: 1000,
            loaded: false,
            stickers: [
                { src: stickers[9], left: "3%", top: "5%", rotation: "-15deg" },
                { src: stickers[10], right: "5%", top: "10%", rotation: "12deg" },
                { src: stickers[11], left: "5%", top: "35%", rotation: "-8deg" },
                { src: stickers[12], right: "8%", top: "30%", rotation: "10deg" },
                { src: stickers[13], left: "4%", top: "65%", rotation: "-18deg" },
                { src: stickers[14], right: "6%", top: "55%", rotation: "14deg" },
                { src: stickers[15], left: "2%", top: "85%", rotation: "20deg" },
                { src: stickers[16], right: "4%", top: "75%", rotation: "-12deg" },
            ]
        }
    };

    const createStaticSticker = (stickerConfig) => {
        const img = document.createElement("img");
        img.src = stickerConfig.src;
        img.alt = "Sticker decorativo";
        img.className = "easter-egg-sticker-static";
        
        // Set positioning
        if (stickerConfig.left) img.style.left = stickerConfig.left;
        if (stickerConfig.right) img.style.right = stickerConfig.right;
        if (stickerConfig.top) img.style.top = stickerConfig.top;
        if (stickerConfig.bottom) img.style.bottom = stickerConfig.bottom;
        
        // Set rotation (no animation, just static transform)
        img.style.transform = `rotate(${stickerConfig.rotation || "0deg"})`;
        
        return img;
    };

    const injectStickersToSection = (configKey) => {
        const config = sectionConfigs[configKey];
        
        if (config.loaded) return;
        config.loaded = true;

        const container = document.querySelector(config.selector);
        if (!container) return;

        config.stickers.forEach(stickerConfig => {
            const sticker = createStaticSticker(stickerConfig);
            container.appendChild(sticker);
        });
    };

    const observeSection = (configKey) => {
        const config = sectionConfigs[configKey];
        const container = document.querySelector(config.selector);
        
        if (!container) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !config.loaded) {
                    setTimeout(() => {
                        injectStickersToSection(configKey);
                    }, config.delay);
                }
            });
        }, { threshold: 0.1 });

        observer.observe(container);
    };

    // Initialize all sections
    Object.keys(sectionConfigs).forEach(key => {
        observeSection(key);
    });
});
