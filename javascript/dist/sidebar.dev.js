"use strict";

var sidebar = document.getElementById("sidebar");
var links = document.querySelectorAll(".navbar__link");
var navbar = document.getElementById("navbar");
var logotext = document.getElementById("logo_text");
sidebar.addEventListener("mouseenter", function () {
  sidebar.ontransitionend = function () {
    logotext.style.display = "inline";
  };

  sidebar.style.width = "15%";
  navbar.style.left = "15%";
});
sidebar.addEventListener("mouseleave", function () {
  sidebar.style.width = "5%";
  navbar.style.left = "5%";

  sidebar.ontransitionrun = function () {
    logotext.style.display = "none";
  };

  sidebar.ontransitionend = function () {
    logotext.style.display = "none";
  };
});