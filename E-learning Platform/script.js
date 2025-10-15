// Course data
const courses = [
    {
        id: 1,
        title: "Course 1",
        description: "This is course 1"
    },
    {
        id: 2,
        title: "Course 2",
        description: "This is course 2"
    },
    {
        id: 3,
        title: "Course 3",
        description: "This is course 3"
    }
];

// User data
let user = null;

// Function to render course list
function renderCourseList() {
    const courseList = document.getElementById("course-list");
    courseList.innerHTML = "";
    courses.forEach(course => {
        const courseListItem = document.createElement("li");
        courseListItem.textContent = course.title;
        courseListItem.addEventListener("click", () => {
            showCourseDetails(course);
        });
        courseList.appendChild(courseListItem);
    });
}

// Function to show course details
function showCourseDetails(course) {
    const courseDetailsModal = document.getElementById("course-details-modal");
    const courseTitle = document.getElementById("course-title");
    const courseDescription = document.getElementById("course-description");
    courseTitle.textContent = course.title;
    courseDescription.textContent = course.description;
    courseDetailsModal.style.display = "block";
    const markCompletedBtn = document.getElementById("mark-completed-btn");
    markCompletedBtn.addEventListener("click", () => {
        // Mark course as completed logic
        console.log('Course ${course.title} marked as completed');
        courseDetailsModal.style.display = "none";
    });
}

// Function to handle login/signup
function handleAuth() {
    const loginLink = document.getElementById("login-link");
    const signupLink = document.getElementById("signup-link");
    const authModal = document.getElementById("auth-modal");
    const authTitle = document.getElementById("auth-title");
    const authForm = document.getElementById("auth-form");
    const authSubmitBtn = document.getElementById("auth-submit-btn");

    loginLink.addEventListener("click", () => {
        authTitle.textContent = "Login";
        authModal.style.display = "block";
    });

    signupLink.addEventListener("click", () => {
        authTitle.textContent = "Sign Up";
        authModal.style.display = "block";
    });

    authSubmitBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;
        // Login/signup logic
        console.log('Username: ${username}, Password: ${password}');
        authModal.style.display = "none";
    });
}

renderCourseList();
handleAuth();