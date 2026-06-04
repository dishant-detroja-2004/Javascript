const openModal = document.querySelector("#openModal");
const modalOverlay = document.querySelector("#modalOverlay");
const closeModal = document.querySelector("#closeModal");
const saveBtn = document.querySelector("#saveBtn");
const deleteBtn = document.querySelector("#deleteBtn");

function hideModal() {
  modalOverlay.classList.remove("active");
}

openModal.addEventListener("click", () => {
  modalOverlay.classList.add("active");
});

closeModal.addEventListener("click", hideModal);

saveBtn.addEventListener("click", () => {
  alert("Saved successfully.");
  hideModal();
});

deleteBtn.addEventListener("click", () => {
  alert("Deleted successfully.");
  hideModal();
});
