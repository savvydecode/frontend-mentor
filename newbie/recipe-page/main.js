//COMPLETE JAVASCRIPT CODE, USING TOGGLE BUTTON AND TAILWINDCSS TO TOGGLE THEME
//Inline script to prevent FOUC by applying the darkClass early 
const themeToggleBtn = document.getElementById("theme-toggle");
console.log(window.matchMedia("(prefers-color-scheme: dark)").matches);
const savedTheme = localStorage.theme;
const prefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches;
if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add("dark");
    themeToggleBtn.innerText = 'Light'
} else {
    document.documentElement.classList.remove("dark");
    themeToggleBtn.innerText = 'Dark'
}

//JavaScript for handling the button click
document.addEventListener("DOMContentLoaded", () => {
    themeToggleBtn.addEventListener("click", () => {
        themeToggleBtn.innerText = themeToggleBtn.innerText === 'Light' ? "Dark" : "Light";
        const isCurrentlyDark =
            document.documentElement.classList.toggle("dark");
        localStorage.setItem(
            "theme",
            isCurrentlyDark ? "dark" : "light"
        );
        console.log(localStorage.getItem('theme'))
        

    });
}); 