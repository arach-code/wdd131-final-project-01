document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       YEAR DISPLAY (DOM + OBJECT)
    ========================= */
    const footerYear = document.querySelector("#year");

    const siteData = {
        name: "Discover Uganda",
        country: "Uganda",
        currency: "UGX"
    };

    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

    console.log(`Welcome to ${siteData.name} - ${siteData.country}`);

    /* =========================
       MOBILE MENU (DOM + EVENT)
    ========================= */
    const menuBtn = document.querySelector("#menuBtn");
    const nav = document.querySelector("nav");

    if (menuBtn && nav) {
        menuBtn.addEventListener("click", () => {
            nav.classList.toggle("show");
        });
    }

    /* =========================
       DARK MODE (LOCAL STORAGE + CONDITIONAL)
    ========================= */
    const modeBtn = document.querySelector("#mode");

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    }

    if (modeBtn) {
        modeBtn.addEventListener("click", () => {
            const isDark = document.body.classList.toggle("dark");

            localStorage.setItem("theme", isDark ? "dark" : "light");
        });
    }

    /* =========================
       CONDITIONAL FEATURE (VISITOR MESSAGE BOOST)
    ========================= */
    const hour = new Date().getHours();
    const messageBox = document.querySelector("#visit-message");

    if (messageBox) {
        let greeting = "";

        if (hour < 12) {
            greeting = "Good Morning 🌅";
        } else if (hour < 18) {
            greeting = "Good Afternoon ☀️";
        } else {
            greeting = "Good Evening 🌙";
        }

        messageBox.innerHTML = `
            <p class="time-greeting">${greeting}, welcome to Uganda!</p>
        `;
    }

    /* =========================
       ATTRACTIONS (ARRAY + OBJECT + TEMPLATE LITERALS)
    ========================= */
    const attractions = [
        {
            name: "Murchison Falls National Park",
            image: "images/murchison.jpg"
        },
        {
            name: "Bwindi Impenetrable Forest",
            image: "images/bwindi.jpg"
        },
        {
            name: "Source of the Nile",
            image: "images/nile.jpg"
        }
    ];

    const cards = document.querySelector("#cards");

    if (cards) {
        cards.innerHTML = attractions.map(place => `
            <section class="card">
                <h3>${place.name}</h3>
                <img src="${place.image}" alt="${place.name}" loading="lazy">
            </section>
        `).join("");
    }

    /* =========================
       CONTACT FORM (DOM + FUNCTION + TEMPLATE LITERAL)
    ========================= */
    const form = document.querySelector("#contactForm");
    const output = document.querySelector("#output");

    function handleFormSubmit(e) {
        e.preventDefault();

        const name = document.querySelector("#name")?.value.trim() || "Visitor";

        if (output) {
            output.innerHTML = `
                <p class="success">
                    Thank you <strong>${name}</strong>, your message has been received!
                </p>
            `;
        }

        form.reset();
    }

    if (form) {
        form.addEventListener("submit", handleFormSubmit);
    }

    /* =========================
       LEAFLET MAP (SAFE LOAD + ARRAY + LOOP)
    ========================= */
    if (typeof L !== "undefined") {

        const mapElement = document.querySelector("#uganda-map");

        if (mapElement) {

            const map = L.map("uganda-map").setView([1.3733, 32.2903], 6);

            L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                attribution: "&copy; OpenStreetMap contributors"
            }).addTo(map);

            const locations = [
                { name: "Bwindi Impenetrable Forest", coords: [0.4092, 29.8730] },
                { name: "Murchison Falls National Park", coords: [2.2950, 31.5556] },
                { name: "Queen Elizabeth National Park", coords: [0.0433, 31.3750] },
                { name: "Source of the Nile (Jinja)", coords: [0.4386, 33.1998] }
            ];

            locations.forEach(loc => {
                L.marker(loc.coords)
                    .addTo(map)
                    .bindPopup(loc.name);
            });
        }
    }

});