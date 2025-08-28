var sidebar = document.getElementById("sidebar");
var links = document.querySelectorAll(".navbar__link");
var navbar = document.getElementById("navbar");
var logotext = document.getElementById("logo_text");
var hamburger=document.querySelector("#hamburger");
var dropdownContainer = document.getElementById("dropdownContainer")

sidebar.addEventListener("mouseenter", () => {
    sidebar.ontransitionend = function () {

        logotext.style.display = "inline";
    };
    sidebar.style.width = "15%";

});

sidebar.addEventListener("mouseleave", () => {


    sidebar.style.width = "5%";
    navbar.style.left = "5%";
    sidebar.ontransitionrun = function () {
        logotext.style.display = "none"
    }
    sidebar.ontransitionend = function () {
        logotext.style.display = "none"
    }
});

hamburger.addEventListener("click",()=>{
    dropdownContainer.classList.toggle("d-none");
})