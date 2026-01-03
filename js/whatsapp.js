// =====================================================
// WhatsApp Floating Button – PCM Construction
// Interactive, Animated, Draggable, Tooltip
// =====================================================

document.addEventListener("DOMContentLoaded", () => {

    // ---------- CREATE BUTTON ----------
    const btn = document.createElement("a");
    btn.href = "https://wa.me/27692848308";
    btn.target = "_blank";
    btn.className = "whatsapp-float";
    btn.innerHTML = "💬";
    document.body.appendChild(btn);

    // ---------- BUTTON STYLING ----------
    Object.assign(btn.style, {
        position: "fixed",
        bottom: "20px",
        right: "20px",
        width: "60px",
        height: "60px",
        backgroundColor: "#00CED1",
        color: "#ffffff",
        fontSize: "32px",
        textAlign: "center",
        lineHeight: "60px",
        borderRadius: "50%",
        boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
        textDecoration: "none",
        cursor: "pointer",
        transition: "all 0.3s ease",
        zIndex: 1000,
    });

    // ---------- HOVER EFFECT ----------
    btn.addEventListener("mouseover", () => {
        btn.style.transform = "scale(1.1)";
        btn.style.backgroundColor = "#00BFFF";
        btn.style.boxShadow = "0 6px 20px rgba(0,0,0,0.4)";
    });

    btn.addEventListener("mouseout", () => {
        btn.style.transform = "scale(1)";
        btn.style.backgroundColor = "#00CED1";
        btn.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";
    });

    // ---------- TOOLTIP ----------
    const tooltip = document.createElement("span");
    tooltip.textContent = "Chat with us on WhatsApp!";
    tooltip.style.position = "absolute";
    tooltip.style.bottom = "70px";
    tooltip.style.right = "50%";
    tooltip.style.transform = "translateX(50%)";
    tooltip.style.backgroundColor = "#003366";
    tooltip.style.color = "#ffffff";
    tooltip.style.padding = "8px 12px";
    tooltip.style.borderRadius = "6px";
    tooltip.style.fontSize = "14px";
    tooltip.style.whiteSpace = "nowrap";
    tooltip.style.opacity = "0";
    tooltip.style.transition = "opacity 0.3s ease";
    tooltip.style.pointerEvents = "none";
    btn.appendChild(tooltip);

    btn.addEventListener("mouseover", () => tooltip.style.opacity = "1");
    btn.addEventListener("mouseout", () => tooltip.style.opacity = "0");

    // ---------- DRAGGABLE FEATURE ----------
    let isDragging = false;
    let offsetX, offsetY;

    btn.addEventListener("mousedown", (e) => {
        isDragging = true;
        offsetX = e.clientX - btn.getBoundingClientRect().left;
        offsetY = e.clientY - btn.getBoundingClientRect().top;
        btn.style.transition = "none"; // Disable animation while dragging
    });

    document.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        const x = e.clientX - offsetX;
        const y = e.clientY - offsetY;
        btn.style.left = `${x}px`;
        btn.style.top = `${y}px`;
        btn.style.bottom = "auto";
        btn.style.right = "auto";
    });

    document.addEventListener("mouseup", () => {
        if (isDragging) {
            isDragging = false;
            btn.style.transition = "all 0.3s ease";
            // Keep button inside viewport
            const rect = btn.getBoundingClientRect();
            const padding = 10;
            if (rect.right > window.innerWidth) btn.style.left = `${window.innerWidth - rect.width - padding}px`;
            if (rect.left < 0) btn.style.left = `${padding}px`;
            if (rect.top < 0) btn.style.top = `${padding}px`;
            if (rect.bottom > window.innerHeight) btn.style.top = `${window.innerHeight - rect.height - padding}px`;
        }
    });

    // ---------- RESPONSIVE ADJUSTMENT ----------
    function adjustForMobile() {
        if (window.innerWidth < 480) {
            btn.style.width = "50px";
            btn.style.height = "50px";
            btn.style.fontSize = "28px";
            tooltip.style.fontSize = "12px";
            tooltip.style.bottom = "60px";
        } else {
            btn.style.width = "60px";
            btn.style.height = "60px";
            btn.style.fontSize = "32px";
            tooltip.style.fontSize = "14px";
            tooltip.style.bottom = "70px";
        }
    }
    window.addEventListener("resize", adjustForMobile);
    adjustForMobile();

    // ---------- PULSE ANIMATION ----------
    btn.animate([
        { transform: 'scale(1)', opacity: 1 },
        { transform: 'scale(1.1)', opacity: 0.9 },
        { transform: 'scale(1)', opacity: 1 }
    ], {
        duration: 2000,
        iterations: Infinity
    });

    console.log("Professional WhatsApp Floating Button Loaded Successfully");

});
