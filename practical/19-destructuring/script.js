const runBtn = document.querySelector("#runBtn");
const answer = document.querySelector("#answer");

runBtn.addEventListener("click", () => {
  const user = {
    name: "John",
    years: 30
  };

  const { name, years: age, isAdmin = false } = user;

  answer.textContent = `name: ${name}\nage: ${age}\nisAdmin: ${isAdmin}`;
});
