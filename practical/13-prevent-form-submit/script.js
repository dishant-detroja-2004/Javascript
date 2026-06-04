const messageForm = document.querySelector("#messageForm");
const messageInput = document.querySelector("#message");
const result = document.querySelector("#result");

messageForm.addEventListener("submit", (event) => {
  event.preventDefault();
  result.textContent = `Form submit stopped. You typed: ${messageInput.value}`;
});
