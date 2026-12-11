
/* =================================
   4U LEARNING - MAIN APPLICATION
================================= */

document.addEventListener("DOMContentLoaded", function() {

    console.log("Welcome to 4U Learning!");

    // Current page
    const currentPage =
        window.location.pathname;

    // Home page
    if (currentPage.endsWith("index.html") ||
        currentPage.endsWith("/")) {

        console.log("4U Home Page Loaded");
    }

    // Login page
    if (currentPage.endsWith("login.html")) {

        console.log("Login Page Loaded");
    }

    // Registration page
    if (currentPage.endsWith("register.html")) {

        console.log("Registration Page Loaded");
    }

    // Courses page
    if (currentPage.endsWith("courses.html")) {

        console.log("Courses Page Loaded");
    }

    // Dashboard page
    if (currentPage.endsWith("dashboard.html")) {

        console.log("Student Dashboard Loaded");
    }

});
