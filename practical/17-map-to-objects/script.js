const runBtn = document.querySelector("#runBtn");
const answer = document.querySelector("#answer");

runBtn.addEventListener("click", () => {
  const john = { name: "John", surname: "Smith", id: 1 };
  const pete = { name: "Pete", surname: "Hunt", id: 2 };
  const mary = { name: "Mary", surname: "Key", id: 3 };
  const users = [john, pete, mary];

  const usersMapped = users.map((user) => ({
    fullName: `${user.name} ${user.surname}`,
    id: user.id
  }));

  alert(usersMapped[0].id);
  alert(usersMapped[0].fullName);
  answer.textContent = JSON.stringify(usersMapped, null, 2);
});
