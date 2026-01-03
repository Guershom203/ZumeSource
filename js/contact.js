document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const successMessage = document.getElementById("successMessage");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const formData = new FormData(form);

        try {
            await fetch(form.action, {
                method: "POST",
                body: formData,
                headers: { "Accept": "application/json" }
            });

            form.reset();
            successMessage.style.display = "block";

            setTimeout(() => {
                successMessage.style.display = "none";
            }, 5000);

        } catch (error) {
            alert("❌ Something went wrong. Please try again.");
        }
        document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const notification = document.getElementById("notification");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const formData = new FormData(form);

        try {
            await fetch(form.action, {
                method: "POST",
                body: formData,
                headers: { "Accept": "application/json" }
            });

            form.reset();
            notification.style.display = "block";

            setTimeout(() => {
                notification.style.display = "none";
            }, 5000);

        } catch (error) {
            alert("❌ Message failed. Please try again.");
        }
    });
});

    });
});
