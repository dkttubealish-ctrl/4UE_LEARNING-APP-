
/* =================================
   4U LEARNING - COURSE MANAGEMENT
================================= */

// Available courses
const courses = [
    {
        id: 1,
        name: "Mathematics",
        level: "High School",
        description: "Learn algebra, geometry and calculus."
    },
    {
        id: 2,
        name: "Physics",
        level: "High School",
        description: "Learn mechanics, motion and electricity."
    },
    {
        id: 3,
        name: "Chemistry",
        level: "High School",
        description: "Explore atoms and chemical reactions."
    },
    {
        id: 4,
        name: "Biology",
        level: "High School",
        description: "Discover cells and living organisms."
    },
    {
        id: 5,
        name: "Computer Science",
        level: "University",
        description: "Learn programming and algorithms."
    },
    {
        id: 6,
        name: "Information Technology",
        level: "University",
        description: "Learn databases and computer networks."
    },
    {
        id: 7,
        name: "Chemical Engineering",
        level: "University",
        description: "Explore chemical processes and engineering."
    }
];

// Select a course
function selectCourse(courseName) {

    localStorage.setItem(
        "selectedCourse",
        courseName
    );

    alert(courseName + " selected successfully!");

    window.location.href = "dashboard.html";
}

// Display available courses
function displayCourses() {

    console.log("4U Available Courses:");

    courses.forEach(function(course) {
        console.log(
            course.name + " - " + course.level
        );
    });
}

displayCourses();
