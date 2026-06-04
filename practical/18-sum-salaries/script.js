const runBtn = document.querySelector("#runBtn");
const answer = document.querySelector("#answer");

function sumSalaries(salaries) {
  let sum = 0;

  for (const salary of Object.values(salaries)) {
    sum += salary;
  }

  return sum;
}

runBtn.addEventListener("click", () => {
  const salaries = {
    John: 100,
    Pete: 300,
    Mary: 250
  };

  const total = sumSalaries(salaries);

  alert(total);
  answer.textContent = `Total salary: ${total}`;
});
