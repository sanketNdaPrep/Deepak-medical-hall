const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

let currentLanguage = "en";
const languageToggle = document.getElementById("languageToggle");
const languageLabel = document.getElementById("languageLabel");
languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "hi" : "en";
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-en][data-hi]").forEach(element => {
    element.innerHTML = element.dataset[currentLanguage];
  });
  languageLabel.textContent = currentLanguage === "en" ? "हिन्दी" : "English";
  languageToggle.setAttribute("aria-label", currentLanguage === "en" ? "Switch language to Hindi" : "Switch language to English");
});
document.getElementById("year").textContent = new Date().getFullYear();
