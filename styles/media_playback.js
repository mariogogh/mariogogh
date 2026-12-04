document.addEventListener("DOMContentLoaded", () => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motionPosterSources = Array.from(document.querySelectorAll(
        'picture source[media*="prefers-reduced-motion"]'
    ));
    const originalPosterSources = new WeakMap();
    const syncMotionPosters = () => {
        motionPosterSources.forEach(source => {
            const image = source.parentElement?.querySelector("img");
            if (!image) return;

            if (!originalPosterSources.has(image)) {
                originalPosterSources.set(image, image.getAttribute("src"));
            }

            const originalSrc = originalPosterSources.get(image);
            const posterSrc = source.srcset.split(",")[0].trim().split(/\s+/)[0];
            const desiredSrc = motionPreference.matches ? posterSrc : originalSrc;
            if (desiredSrc && image.getAttribute("src") !== desiredSrc) {
                image.setAttribute("src", desiredSrc);
            }
        });
    };

    syncMotionPosters();
    motionPreference.addEventListener("change", syncMotionPosters);

    const videos = Array.from(document.querySelectorAll("video"));
    const videoVisibility = new WeakMap();
    const videoObserver = "IntersectionObserver" in window
        ? new IntersectionObserver(entries => {
            entries.forEach(entry => {
                videoVisibility.set(entry.target, entry.isIntersecting && entry.intersectionRatio >= 0.15);
                syncVideo(entry.target);
            });
        }, { threshold: [0, 0.15] })
        : null;

    const canPlayVideo = video => {
        const slide = video.closest(".slide");
        const panel = video.closest(".tab-panel");
        return videoVisibility.get(video)
            && !motionPreference.matches
            && (!slide || slide.classList.contains("active"))
            && (!panel || panel.classList.contains("active"));
    };

    const syncVideo = video => {
        if (!canPlayVideo(video)) {
            video.pause();
            return;
        }

        if (video.paused) {
            video.play()?.catch(error => {
                if (error.name !== "AbortError") {
                    console.warn("Could not play an in-view video:", error);
                }
            });
        }
    };

    videos.forEach(video => {
        video.removeAttribute("autoplay");
        video.preload = "none";
        video.defaultMuted = true;
        video.muted = true;
        video.pause();
        videoVisibility.set(video, false);
        videoObserver?.observe(video);
    });

    const youtubeFrames = Array.from(document.querySelectorAll('iframe[src*="youtube.com/embed/"]'));
    const frameVisibility = new WeakMap();
    const syncYouTubeFrame = frame => {
        const panel = frame.closest(".tab-panel");
        const visible = frameVisibility.get(frame)
            && (!panel || panel.classList.contains("active"));
        const command = visible && !motionPreference.matches ? "playVideo" : "pauseVideo";
        frame.contentWindow?.postMessage(JSON.stringify({
            event: "command",
            func: command,
            args: []
        }), "*");
    };

    const frameObserver = "IntersectionObserver" in window
        ? new IntersectionObserver(entries => {
            entries.forEach(entry => {
                frameVisibility.set(entry.target, entry.isIntersecting && entry.intersectionRatio >= 0.25);
                syncYouTubeFrame(entry.target);
            });
        }, { threshold: [0, 0.25] })
        : null;

    youtubeFrames.forEach(frame => {
        frameVisibility.set(frame, false);
        frame.addEventListener("load", () => syncYouTubeFrame(frame));
        frameObserver?.observe(frame);
    });

    const syncAllMedia = () => {
        videos.forEach(syncVideo);
        youtubeFrames.forEach(syncYouTubeFrame);
    };

    window.addEventListener("site:mediachange", syncAllMedia);
    motionPreference.addEventListener("change", syncAllMedia);
});
