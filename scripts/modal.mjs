
import { courses } from "./course.mjs";

const courseDetails = document.querySelector("#course-details");
const courseContainer = document.querySelector("#course-container");


function displayCourseDetails(course) {
    courseDetails.innerHTML = `
        <button id="closeModal" aria-label="Close">❌</button>
        <h2>${course.subject} ${course.number}</h2>
        <h3>${course.title}</h3>
        <p><strong>Credits:</strong> ${course.credits}</p>
        <p><strong>Status:</strong> ${course.completed ? "Completed" : "In Progress"}</p>
    `;

    courseDetails.showModal();

    courseDetails.querySelector("#closeModal").addEventListener("click", () => {
        courseDetails.close();
    });
}


// Event delegation: listen for clicks on the parent container
courseContainer.addEventListener("click", (event) => {

    const courseCard = event.target.closest(".course-card");

    if (!courseCard) {
        return;
    }

    const courseTitle = courseCard.querySelector("h3").textContent;

    const course = courses.find(
        (course) => course.title === courseTitle
    );

    if (course) {
        displayCourseDetails(course);
    }
});


// Close the modal when clicking outside its content
courseDetails.addEventListener("click", (event) => {
    if (event.target === courseDetails) {
        courseDetails.close();
    }
});
