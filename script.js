const form = document.getElementById("emailForm");
const msg = document.getElementById("message");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  msg.textContent = "✨ Thank you! We'll notify you at launch.";
  form.reset();
});
