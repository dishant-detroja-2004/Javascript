const ageInput = document.querySelector("#ageInput");
const checkBtn = document.querySelector("#checkBtn");
const result = document.querySelector("#result");

function checkAge(age) {
  if (age > 18) {
    return true;
  }

  return confirm("Did parents allow you?");
}

checkBtn.addEventListener("click", () => {
  const age = Number(ageInput.value);
  const allowed = checkAge(age);

  result.textContent = allowed ? "Access allowed" : "Access denied";
});
