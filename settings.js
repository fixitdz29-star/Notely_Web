const darkMode = document.getElementById("darkMode");
const languageSelect = document.getElementById("languageSelect");

function syncSettings() {
    darkMode.checked = localStorage.getItem("notely_theme") === "dark";
    languageSelect.value = window.Notely.getLanguage();
}
window.Notely.applyPreferences();
syncSettings();

darkMode.addEventListener("change", () => {
    window.Notely.setTheme(darkMode.checked ? "dark" : "light");
});

languageSelect.addEventListener("change", () => {
    window.Notely.setLanguage(languageSelect.value);
    syncSettings();
});