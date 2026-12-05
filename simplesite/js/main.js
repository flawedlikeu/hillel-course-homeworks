"use strict";

const TABLET_QUERY = window.matchMedia("(max-width: 991px)");

/* ---------- Burger menu ---------- */

function initBurgerMenu() {
  const navbar = document.querySelector(".navbar");
  const burger = navbar?.querySelector(".burger");
  if (!navbar || !burger) return;

  const setOpen = (isOpen) => {
    navbar.classList.toggle("navbar--open", isOpen);
    burger.setAttribute("aria-expanded", String(isOpen));
    burger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  };

  burger.addEventListener("click", () => {
    setOpen(burger.getAttribute("aria-expanded") !== "true");
  });

  navbar.addEventListener("click", (event) => {
    if (event.target.closest(".navbar__link, .navbar__sublink")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navbar.classList.contains("navbar--open")) {
      setOpen(false);
      burger.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!navbar.contains(event.target)) setOpen(false);
  });

  TABLET_QUERY.addEventListener("change", () => setOpen(false));
}

/* ---------- Tabs ---------- */

function initTabs() {
  const tablist = document.querySelector(".works__tabs");
  if (!tablist) return null;

  const tabs = [...tablist.querySelectorAll('[role="tab"]')];

  const selectTab = (tab, { focus = false } = {}) => {
    tabs.forEach((item) => {
      const isSelected = item === tab;
      item.setAttribute("aria-selected", String(isSelected));
      item.tabIndex = isSelected ? 0 : -1;
      document.getElementById(item.getAttribute("aria-controls")).hidden = !isSelected;
    });
    if (focus) tab.focus();
  };

  tablist.addEventListener("click", (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) selectTab(tab);
  });

  // Arrow keys move between tabs, Home/End jump to the first/last one
  tablist.addEventListener("keydown", (event) => {
    const index = tabs.indexOf(document.activeElement);
    if (index === -1) return;

    const moves = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!(event.key in moves)) return;

    event.preventDefault();
    const next = (moves[event.key] + tabs.length) % tabs.length;
    selectTab(tabs[next], { focus: true });
  });

  return (name) => {
    const tab = tabs.find((item) => item.dataset.tab === name);
    if (tab) selectTab(tab);
  };
}

/* ---------- Slider ---------- */

function initSlider() {
  const slider = document.querySelector(".slider");
  if (!slider) return;

  const track = slider.querySelector(".slider__track");
  const slides = [...track.children];
  const dotsWrap = slider.querySelector(".slider__dots");
  const prev = slider.querySelector(".slider__arrow--prev");
  const next = slider.querySelector(".slider__arrow--next");
  let current = 0;

  // On small screens the arrows sit next to the dots instead of on the sides
  const controls = slider.querySelector(".slider__controls");
  const placeArrows = () => {
    if (window.matchMedia("(max-width: 575px)").matches) {
      controls.prepend(prev);
      controls.append(next);
    } else {
      slider.append(prev, next);
    }
  };
  placeArrows();
  window.matchMedia("(max-width: 575px)").addEventListener("change", placeArrows);

  const dots = slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider__dot";
    dot.setAttribute("aria-label", `Show testimonial ${index + 1}`);
    dot.addEventListener("click", () => goTo(index));
    dotsWrap.append(dot);
    return dot;
  });

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    slides.forEach((slide, i) => {
      const isActive = i === current;
      slide.setAttribute("aria-hidden", String(!isActive));
      slide.inert = !isActive;
    });
    dots.forEach((dot, i) => dot.setAttribute("aria-current", String(i === current)));
  }

  prev.addEventListener("click", () => goTo(current - 1));
  next.addEventListener("click", () => goTo(current + 1));

  slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") goTo(current - 1);
    if (event.key === "ArrowRight") goTo(current + 1);
  });

  // Swipe on touch screens
  let startX = null;
  const viewport = slider.querySelector(".slider__viewport");
  viewport.addEventListener("pointerdown", (event) => {
    startX = event.clientX;
  });
  viewport.addEventListener("pointerup", (event) => {
    if (startX === null) return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 50) goTo(current + (delta < 0 ? 1 : -1));
    startX = null;
  });

  goTo(0);
}

/* ---------- Menu links that open a tab or an accordion step ---------- */

function initDeepLinks(selectTab) {
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-tab-target], [data-step]");
    if (!link) return;

    if (link.dataset.tabTarget && selectTab) selectTab(link.dataset.tabTarget);

    if (link.dataset.step) {
      const steps = document.querySelectorAll(".accordion__item");
      steps.forEach((step, index) => {
        step.open = index === Number(link.dataset.step);
      });
    }
  });
}

/* ---------- Contact form ---------- */

function initForm() {
  const form = document.querySelector(".form");
  const status = form?.querySelector(".form__status");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    form.reset();
    status.textContent = `Thank you, ${name}! I will reply within one working day.`;
  });

  form.addEventListener("reset", () => {
    status.textContent = "";
  });
}

initBurgerMenu();
initDeepLinks(initTabs());
initSlider();
initForm();
