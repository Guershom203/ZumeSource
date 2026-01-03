// =====================================================
// PCM CONSTRUCTION – FULLSCREEN LIGHTBOX GALLERY
// =====================================================

console.log("Fullscreen Gallery Modal System Loaded");

// ==========================
// Selectors
// ==========================
const galleryItems = Array.from(document.querySelectorAll(".service-card"));

// ==========================
// Intersection Observer for fade-in animations
// ==========================
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

galleryItems.forEach(item => observer.observe(item));

// ==========================
// Hover zoom & shadow
// ==========================
galleryItems.forEach(item => {
  item.addEventListener("mouseenter", () => {
    item.style.transform = "scale(1.05)";
    item.style.boxShadow = "0 12px 28px rgba(0,0,128,0.3)";
    item.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
  });
  item.addEventListener("mouseleave", () => {
    item.style.transform = "scale(1)";
    item.style.boxShadow = "0 6px 16px rgba(0,0,128,0.15)";
  });
});

// ==========================
// Fullscreen Lightbox Modal
// ==========================
galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    // Create overlay
    const modal = document.createElement("div");
    modal.classList.add("modal-overlay");
    Object.assign(modal.style, {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      background: "rgba(0,0,50,0.85)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999,
      opacity: 0,
      transition: "opacity 0.3s ease"
    });

    // Modal content
    const content = document.createElement("div");
    content.classList.add("modal-content");
    Object.assign(content.style, {
      position: "relative",
      maxWidth: "90%",
      maxHeight: "90%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    });

    // Image + info
    const slide = document.createElement("div");
    slide.classList.add("modal-slide");
    slide.innerHTML = `
      <img src="${item.querySelector("img").src}" 
           alt="${item.querySelector("h3").innerText}" 
           style="max-width:100%; max-height:80vh; border-radius:10px; box-shadow:0 8px 30px rgba(0,0,0,0.5); transition: transform 0.3s ease;">
      <h3 style="color:#00CED1; margin-top:15px;">${item.querySelector("h3").innerText}</h3>
      <p style="color:#cce7ff; text-align:center;">${item.querySelector("p").innerText}</p>
    `;

    // Close button
    const closeBtn = document.createElement("span");
    closeBtn.innerHTML = "&times;";
    Object.assign(closeBtn.style, {
      position: "absolute",
      top: "20px",
      right: "30px",
      fontSize: "40px",
      color: "#00CED1",
      cursor: "pointer",
      userSelect: "none"
    });

    content.appendChild(closeBtn);
    content.appendChild(slide);
    modal.appendChild(content);
    document.body.appendChild(modal);

    // Fade-in
    setTimeout(() => modal.style.opacity = 1, 20);

    // Close modal
    function closeModal() {
      modal.style.opacity = 0;
      setTimeout(() => document.body.removeChild(modal), 300);
    }

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", e => {
      if (e.target === modal) closeModal();
    });

    // Optional: hover zoom
    slide.querySelector("img").addEventListener("mouseenter", e => e.target.style.transform = "scale(1.05)");
    slide.querySelector("img").addEventListener("mouseleave", e => e.target.style.transform = "scale(1)");
  });
});

console.log("Fullscreen lightbox modal gallery initialized.");
