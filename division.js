
const divisions = {
    "high-school": {
        title: "High School",
        description: "Learn essential subjects for Grades 9–12."
    },
    "university": {
        title: "University",
        description: "Explore academic courses and university subjects."
    },
    "technology": {
        title: "Technology",
        description: "Develop digital and professional technology skills."
    },
    "entrance-exam": {
        title: "Entrance Exam",
        description: "Prepare through practice questions and examinations."
    },
    "professional-skills": {
        title: "Professional Skills",
        description: "Build practical business and career skills."
    },
    "languages": {
        title: "Languages",
        description: "Develop language and communication skills."
    }
};

const params = new URLSearchParams(window.location.search);
const divisionId = params.get("division");

const division = divisions[divisionId];

const title = document.getElementById("divisionTitle");
const description = document.getElementById("divisionDescription");
const courseList = document.getElementById("courseList");

if (division) {
    title.textContent = division.title;
    description.textContent = division.description;

    const courses = window.courseCatalog[divisionId] || [];

    courseList.innerHTML = courses.map(course => `
        <article class="course-card">
            <h3>${course.title}</h3>
            <p>${course.level}</p>
            <p>Learning materials will be added.</p>
        </article>
    `).join("");

} else {
    title.textContent = "Division Not Found";
    description.textContent = "Please select a valid division.";
    courseList.innerHTML = "";
}
<script src="courses.js"></script>
<script src="division.js"></script>