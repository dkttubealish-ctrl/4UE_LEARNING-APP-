
// 4U LEARNING APP

document.addEventListener("DOMContentLoaded", () => {

  // Mobile navigation
  const menuBtn = document.querySelector("#menu-btn");
  const navMenu = document.querySelector("#nav-menu");

  if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }

  // Language selection
  const languageSelect = document.querySelector("#language");

  if (languageSelect) {
    languageSelect.addEventListener("change", () => {
      alert("Language selected: " + languageSelect.value);
    });
  }

  // Course search
  const searchInput = document.querySelector("#course-search");
  const courses = document.querySelectorAll(".course-card");

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const search = searchInput.value.toLowerCase();

      courses.forEach(course => {
        course.style.display =
          course.textContent.toLowerCase().includes(search)
            ? "block"
            : "none";
      });
    });
  }

  // Login form
  const loginForm = document.querySelector("#login-form");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Welcome to 4U Learning App!");
    });
  }

  // Current year
  const year = document.querySelector("#year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

});

// COURSE SELECTION
function openCourse(courseName) {
    alert("Welcome to " + courseName + " learning!");

    localStorage.setItem("selectedCourse", courseName);
}



/* 4U DASHBOARD */

document.addEventListener("DOMContentLoaded", function () {

    const selectedCourse =
        localStorage.getItem("selectedCourse");

    const courseElement =
        document.getElementById("selectedCourse");

    if (selectedCourse && courseElement) {
        courseElement.textContent = selectedCourse;
    }

    const message =
        document.getElementById("courseMessage");

    if (selectedCourse && message) {
        message.textContent =
            "You selected " + selectedCourse +
            ". Your learning journey starts here!";
    }

    const courseCount =
        document.getElementById("courseCount");

    if (courseCount) {
        courseCount.textContent =
            selectedCourse ? "1" : "0";
    }

});
