/* Sauvegarde et applique le thème choisi (clair ou sombre) sur toutes les pages */
function applySavedTheme() {
    var themeLink = document.getElementById("themeCss");
    var savedTheme = localStorage.getItem("novaTheme");

    if (savedTheme && themeLink) {
        themeLink.setAttribute("href", savedTheme);
    }
}

/* Bascule entre le thème clair et le thème sombre et mémorise le choix */
function switchTheme() {
    var themeLink = document.getElementById("themeCss");
    var newTheme = "css/style-alt.css";

    if (themeLink.getAttribute("href") === "css/style-alt.css") {
        newTheme = "css/style.css";
    }

    themeLink.setAttribute("href", newTheme);
    localStorage.setItem("novaTheme", newTheme);
}

/* Applique immédiatement le thème mémorisé dès l'ouverture de chaque page */
applySavedTheme();