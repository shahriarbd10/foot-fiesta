const notifyBtn = document.getElementById("notifyBtn");

if (notifyBtn) {
  notifyBtn.addEventListener("click", () => {
    window.alert("Thanks! We will notify you before the next tournament opens.");
  });
}
