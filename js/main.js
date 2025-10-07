"use strict";

window.addEventListener("load", function () {
  const loader = document.querySelector(".loader");
  const preloder = document.querySelector("#preloder");
  if (loader) loader.style.display = "none";
  if (preloder) {
    setTimeout(() => {
      preloder.style.display = "none";
    }, 400);
  }

  const courseArea = document.querySelector(".course-items-area");
  if (courseArea) {
    mixitup(courseArea);
  }
});

// asosiy funksiyalar
document.addEventListener("DOMContentLoaded", function () {
  const navSwitch = document.querySelector(".nav-switch");
  const mainMenu = document.querySelector(".main-menu");

  // Navigation toggle
  if (navSwitch && mainMenu) {
    navSwitch.addEventListener("click", (e) => {
      e.preventDefault();
      if (mainMenu.style.display === "block") {
        mainMenu.style.display = "none";
      } else {
        mainMenu.style.display = "block";
      }
    });
  }

  // Background set
  document.querySelectorAll(".set-bg").forEach((el) => {
    const bg = el.getAttribute("data-setbg");
    if (bg) el.style.backgroundImage = `url(${bg})`;
  });

  // OwlCarousel o'rniga oddiy slider (minimal versiya)
  const slider = document.querySelector(".rc-slider");
  if (slider) {
    let index = 0;
    const slides = slider.children;
    const total = slides.length;

    function showSlide(i) {
      for (let s = 0; s < total; s++) {
        slides[s].style.display = "none";
      }
      slides[i].style.display = "block";
    }
    showSlide(index);
    setInterval(() => {
      index = (index + 1) % total;
      showSlide(index);
    }, 3000);
  }

  // Accordions
  const panels = document.querySelectorAll(".panel-link");
  panels.forEach((panel) => {
    panel.addEventListener("click", (e) => {
      e.preventDefault();
      panels.forEach((p) => p.classList.remove("active"));
      panel.classList.add("active");
    });
  });

  // Circle progress (oddiy chizilgan progress)
  document.querySelectorAll(".circle-progress").forEach((el) => {
    const v = el.getAttribute("data-cpvalue");
    const c = el.getAttribute("data-cpcolor");
    const t = el.getAttribute("data-cptitle");
    const id = el.getAttribute("data-cpid");

    const wrapper = document.createElement("div");
    wrapper.className = id;
    const info = document.createElement("div");
    info.className = "progress-info";
    info.innerHTML = `<h2>${v}%</h2><p>${t}</p>`;

    el.appendChild(wrapper);
    el.appendChild(info);

    const canvas = document.createElement("canvas");
    canvas.width = 176;
    canvas.height = 176;
    wrapper.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    const value = Math.min(parseFloat(v) / 100, 1);
    const radius = 80;
    const lineWidth = 9;

    function drawCircle() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.arc(88, 88, radius, -Math.PI / 2, Math.PI * 2 * value - Math.PI / 2);
      ctx.strokeStyle = c || "#00f";
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
    drawCircle();
  });
});
