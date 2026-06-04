const runBtn = document.querySelector("#runBtn");
const answer = document.querySelector("#answer");

runBtn.addEventListener("click", () => {
  const john = { name: "John", age: 25 };
  const pete = { name: "Pete", age: 30 };
  const mary = { name: "Mary", age: 28 };
  const users = [john, pete, mary];

  const names = users.map((user) => user.name);

  alert(names);
  answer.textContent = names.join(", ");
});
