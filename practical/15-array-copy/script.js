const runBtn = document.querySelector("#runBtn");
const answer = document.querySelector("#answer");

runBtn.addEventListener("click", () => {
  const fruits = ["Apples", "Pear", "Orange"];
  const shoppingCart = fruits;

  shoppingCart.push("Banana");

  alert(fruits.length);
  answer.textContent = `fruits.length is ${fruits.length}. The array is not copied; both variables reference the same array.`;
});
