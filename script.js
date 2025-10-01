const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");

yesBtn.addEventListener("click", (evt) => {
  // Mostrar modal personalizado
  const modal = document.getElementById("loveModal");
  modal.style.display = "flex";

  // Aparecen corazones naranjas al hacer clic
  const rect = yesBtn.getBoundingClientRect();
  spawnClickHearts(rect.left + rect.width / 2, rect.top + rect.height / 2);
});

function closeModal() {
  document.getElementById("loveModal").style.display = "none";
}
window.addEventListener("click", function (e) {
  const modal = document.getElementById("loveModal");
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
