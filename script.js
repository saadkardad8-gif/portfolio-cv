// Dark Mode
const toggleBtn = document.getElementById("toggleMode");
toggleBtn.onclick = () => {
  document.body.classList.toggle("dark");
};

// Formulaire
const form = document.getElementById("contactForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  msg.textContent = "✅ Message Oppo !";
});