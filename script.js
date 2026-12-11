
/* ==================================
   4U LEARNING - MAIN JAVASCRIPT
================================== */

// Wait until the HTML page is ready
document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

        // Close menu after selecting a link

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.textContent = "☰";

            });

        });

    }


    // 2. AUTOMATIC COPYRIGHT YEAR

    const yearElement = document.getElementById("year");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    // 3. COURSE SEARCH

    const searchInput = document.getElementById("courseSearch");

    const courseCards = document.querySelectorAll(".course-card");

    const noResults = document.getElementById("noResults");

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const searchText = searchInput.value
                .trim()
                .toLowerCase();

            let visibleCourses = 0;

            courseCards.forEach(function (card) {

                const searchableText = (
                    card.textContent + " " +
                    (card.dataset.search || "")
                ).toLowerCase();

                const matches = searchableText.includes(searchText);

                card.style.display = matches ? "flex" : "none";

                if (matches) {
                    visibleCourses++;
                }

            });

            if (noResults) {

                noResults.hidden = visibleCourses !== 0;

            }

        });

    }


    // 4. SMOOTH SCROLLING

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // 5. HOMEPAGE INITIALIZATION

    console.log("4U Learning homepage initialized successfully.");

    console.log("Learn. Create. Innovate.");

});
