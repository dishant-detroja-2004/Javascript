const showStudents = document.querySelector("#showStudents");
const students = document.querySelectorAll(".student");

showStudents.addEventListener("click", () => {
  students.forEach((student, index) => {
    alert(`Student ${index + 1}: ${student.textContent}`);
  });
});
