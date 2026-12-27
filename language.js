// Shows the page in English or Spanish. Text lives in the HTML as data-en / data-es.
let lang = "en";
try { lang = localStorage.getItem("lang") || (navigator.language.startsWith("es") ? "es" : "en"); } catch {}

function applyLanguage() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-en]").forEach(el => { el.textContent = el.dataset[lang]; });
  document.getElementById("language").textContent = lang === "en" ? "Español" : "English";
  document.dispatchEvent(new Event("languagechange-page"));
}

document.getElementById("language").addEventListener("click", () => {
  lang = lang === "en" ? "es" : "en";
  try { localStorage.setItem("lang", lang); } catch {}
  applyLanguage();
});
