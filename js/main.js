// =====================================================
// PCM CONSTRUCTION – FULLSCREEN LIGHTBOX GALLERY
// =====================================================

console.log("Fullscreen Gallery Animation System Loaded");

// ==========================
// Config
// ==========================
const AnimationConfig = {
    threshold: 0.2,
    rootMargin: "0px 0px -80px 0px",
    once: true,
    staggerDelay: 100,
    mobileDisable: false,
    debug: false
};

// ==========================
// Utility
// ==========================
function debugLog(msg) {
    if (AnimationConfig.debug) console.log("[Animation]", msg);
}
function isMobile() { return window.innerWidth <= 768; }
function prefersReducedMotion() { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; }

// ==========================
// Select gallery elements
// ==========================
const galleryItems = Array.from(document.querySelectorAll(".service-card"));

// ==========================
// Apply initial animation classes
// ==========================
galleryItems.forEach((el, index) => {
    el.classList.add("animate");
    el.style.transitionDelay = `${index * AnimationConfig.staggerDelay}ms`;
});

// ==========================
// Intersection Observer for scroll animations
// ==========================
if (!prefersReducedMotion() && !(AnimationConfig.mobileDisable && isMobile())) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                if (AnimationConfig.once) obs.unobserve(entry.target);
            }
        });
    }, { threshold: AnimationConfig.threshold, rootMargin: AnimationConfig.rootMargin });

    galleryItems.forEach(el => observer.observe(el));
} else {
    galleryItems.forEach(el => el.classList.add("show"));
}

// ==========================
// Hover zoom & shadow
// ==========================
galleryItems.forEach(item => {
    item.addEventListener("mouseenter", () => {
        item.style.transform = "scale(1.05)";
        item.style.boxShadow = "0 12px 28px rgba(0, 0, 128, 0.3)";
        item.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
    });
    item.addEventListener("mouseleave", () => {
        item.style.transform = "scale(1)";
        item.style.boxShadow = "0 6px 16px rgba(0, 0, 128, 0.15)";
    });
});

// ==========================
// Fullscreen Lightbox Modal
// ==========================
galleryItems.forEach((item, clickedIndex) => {
    item.addEventListener("click", () => {

        // Create overlay
        const modal = document.createElement("div");
        modal.classList.add("modal-overlay");
        modal.style.position = "fixed";
        modal.style.top = 0;
        modal.style.left = 0;
        modal.style.width = "100vw";
        modal.style.height = "100vh";
        modal.style.background = "rgba(0, 0, 50, 0.85)";
        modal.style.display = "flex";
        modal.style.justifyContent = "center";
        modal.style.alignItems = "center";
        modal.style.zIndex = 9999;
        modal.style.opacity = 0;
        modal.style.transition = "opacity 0.3s ease";

        // Modal content
        const content = document.createElement("div");
        content.classList.add("modal-content");
        content.style.position = "relative";
        content.style.maxWidth = "90%";
        content.style.maxHeight = "90%";
        content.style.display = "flex";
        content.style.flexDirection = "column";
        content.style.alignItems = "center";

        // Image and info
        const slide = document.createElement("div");
        slide.classList.add("modal-slide");
        slide.innerHTML = `
            <img src="${item.querySelector("img").src}" alt="${item.querySelector("h3").innerText}" style="max-width:100%; max-height:80vh; border-radius:10px; box-shadow:0 8px 30px rgba(0,0,0,0.5); transition: transform 0.3s ease;">
            <h3 style="color:#00CED1; margin-top:15px;">${item.querySelector("h3").innerText}</h3>
            <p style="color:#cce7ff; text-align:center;">${item.querySelector("p").innerText}</p>
        `;

        // Close button
        const closeBtn = document.createElement("span");
        closeBtn.innerHTML = "&times;";
        closeBtn.style.position = "absolute";
        closeBtn.style.top = "20px";
        closeBtn.style.right = "30px";
        closeBtn.style.fontSize = "40px";
        closeBtn.style.color = "#00CED1";
        closeBtn.style.cursor = "pointer";
        closeBtn.style.userSelect = "none";

        content.appendChild(closeBtn);
        content.appendChild(slide);
        modal.appendChild(content);
        document.body.appendChild(modal);

        // Fade in
        setTimeout(() => modal.style.opacity = 1, 20);

        // Close modal function
        function closeModal() {
            modal.style.opacity = 0;
            setTimeout(() => document.body.removeChild(modal), 300);
        }

        closeBtn.addEventListener("click", closeModal);
        modal.addEventListener("click", e => {
            if (e.target === modal) closeModal();
        });

        // Optional: zoom on hover
        slide.querySelector("img").addEventListener("mouseenter", e => {
            e.target.style.transform = "scale(1.05)";
        });
        slide.querySelector("img").addEventListener("mouseleave", e => {
            e.target.style.transform = "scale(1)";
        });

    });
});

console.log("Fullscreen gallery modal system initialized.");
