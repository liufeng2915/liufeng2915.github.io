// Loaded in <head> before jQuery, so use plain DOM APIs here.
document.addEventListener("DOMContentLoaded", function() {
    const mode_toggle = document.getElementById("light-toggle");

    mode_toggle.addEventListener("click", function() {
        toggleTheme(localStorage.getItem("theme"));
    });
});
