const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
    nav.classList.toggle("active");
});

const learnBtn = document.querySelector(".btn-outline");

if (learnBtn) {
    learnBtn.addEventListener("click", () => {
        window.location.href = "about.html";
    });
}