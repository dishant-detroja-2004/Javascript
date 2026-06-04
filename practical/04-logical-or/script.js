const runBtn = document.querySelector("#runBtn");
const answer = document.querySelector("#answer");

runBtn.addEventListener("click", () => {
  const result = null || 2 || undefined;

  alert(result);
  answer.textContent = `Output: ${result}`;
});
