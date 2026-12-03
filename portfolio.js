const root = document.documentElement;
const languageSelector = document.querySelector("#language");
const themeButton = document.querySelector("#theme");
const translations = Array.from(document.querySelectorAll("[data-es]"), element => ({
  element,
  english: element.textContent
}));
const imageDescriptions = Array.from(document.querySelectorAll("[data-alt-es]"), image => ({
  image,
  english: image.alt
}));

function setLanguage(language) {
  root.lang = ["es", "de", "hu"].includes(language) ? language : "en";
  languageSelector.value = root.lang;
  for (const { element, english } of translations) {
    element.textContent = element.dataset[root.lang] ?? english;
  }
  for (const { image, english } of imageDescriptions) {
    image.alt = root.lang === "es" ? image.dataset.altEs : english;
  }
  for (const link of document.querySelectorAll("#nav-cv, #hero-cv, #contact-cv")) {
    link.href = root.lang === "es" ? "curriculum.pdf" : "resume.pdf";
  }
  updateThemeButton();
}

function updateThemeButton() {
  const light = root.dataset.theme === "light";
  const labels = {
    en: ["Switch to light theme", "Switch to dark theme"],
    es: ["Activar tema claro", "Activar tema oscuro"],
    de: ["Helles Design aktivieren", "Dunkles Design aktivieren"],
    hu: ["Világos téma bekapcsolása", "Sötét téma bekapcsolása"]
  };
  const label = labels[root.lang][Number(light)];
  themeButton.textContent = light ? "☾" : "☀";
  themeButton.setAttribute("aria-label", label);
  themeButton.title = label;
}

function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The preference still applies to the current page.
  }
}

root.dataset.theme = readPreference("portfolio-theme") === "light" ? "light" : "dark";
setLanguage(readPreference("portfolio-language"));
languageSelector.hidden = false;
themeButton.hidden = false;

languageSelector.addEventListener("change", () => {
  setLanguage(languageSelector.value);
  savePreference("portfolio-language", root.lang);
});

themeButton.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  updateThemeButton();
  savePreference("portfolio-theme", root.dataset.theme);
});
