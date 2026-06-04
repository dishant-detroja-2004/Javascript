const runBtn = document.querySelector("#runBtn");
const output = document.querySelector("#output");

runBtn.addEventListener("click", () => {
  const steps = [];

  const user = {};
  steps.push(`a) ${JSON.stringify(user)}`);

  user.name = "John";
  steps.push(`b) ${JSON.stringify(user)}`);

  user.surname = "Smith";
  steps.push(`c) ${JSON.stringify(user)}`);

  user.name = "Pete";
  steps.push(`d) ${JSON.stringify(user)}`);

  delete user.name;
  steps.push(`e) ${JSON.stringify(user)}`);

  output.textContent = steps.join("\n");
});
