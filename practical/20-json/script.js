const runBtn = document.querySelector("#runBtn");
const answer = document.querySelector("#answer");

runBtn.addEventListener("click", () => {
  const user = {
    name: "John Smith",
    age: 35
  };

  const jsonUser = JSON.stringify(user);
  const anotherUser = JSON.parse(jsonUser);

  answer.textContent = `JSON:\n${jsonUser}\n\nBack to object:\n${JSON.stringify(anotherUser, null, 2)}`;
});
