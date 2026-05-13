const root = document.documentElement;
const welcomeScreen = document.getElementById("welcomeScreen");
const bootText = document.getElementById("bootText");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const header = document.getElementById("header");
const scrollTop = document.getElementById("scrollTop");
const toast = document.getElementById("toast");
const cursorGlow = document.querySelector(".cursor-glow");

const bootMessages = [
  "Memuat data program MBG",
  "Mengecek standar porsi",
  "Menyiapkan layanan Batam",
  "Mengaktifkan tampilan interaktif"
];

let bootIndex = 0;
const bootTimer = setInterval(() => {
  bootIndex = (bootIndex + 1) % bootMessages.length;
  bootText.textContent = bootMessages[bootIndex];
}, 420);

window.addEventListener("load", () => {
  setTimeout(() => {
    clearInterval(bootTimer);
    welcomeScreen.classList.add("hide");
    focusHeroText();
  }, 1550);

  if (window.lucide) {
    window.lucide.createIcons();
  }
});

function focusHeroText() {
  const focusText = document.getElementById("heroFocusText");
  if (!focusText) return;

  window.scrollTo({ top: 0, behavior: "smooth" });
  focusText.focus({ preventScroll: true });
  focusText.classList.remove("focus-run");

  requestAnimationFrame(() => {
    focusText.classList.add("focus-run");
  });
}

const savedTheme = localStorage.getItem("sppg-theme");
if (savedTheme) {
  root.dataset.theme = savedTheme;
}

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = nextTheme;
  localStorage.setItem("sppg-theme", nextTheme);
  rippleTheme(themeToggle);
});

function rippleTheme(target) {
  const ripple = document.createElement("span");
  const rect = target.getBoundingClientRect();
  ripple.style.cssText = `
    position: fixed;
    left: ${rect.left + rect.width / 2}px;
    top: ${rect.top + rect.height / 2}px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    pointer-events: none;
    z-index: 90;
    background: color-mix(in srgb, var(--primary) 42%, transparent);
    transform: translate(-50%, -50%) scale(1);
    transition: transform .65s ease, opacity .65s ease;
  `;
  document.body.appendChild(ripple);
  requestAnimationFrame(() => {
    ripple.style.transform = "translate(-50%, -50%) scale(80)";
    ripple.style.opacity = "0";
  });
  setTimeout(() => ripple.remove(), 700);
}

hamburger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.classList.toggle("open", isOpen);
  hamburger.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("mousemove", (event) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

const sections = [...document.querySelectorAll("main section[id]")];
const navItems = [...document.querySelectorAll(".nav-links a")];

function updateScrollState() {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 40);
  scrollTop.classList.toggle("show", y > 550);

  const current = sections.find((section) => {
    const rect = section.getBoundingClientRect();
    return rect.top <= 130 && rect.bottom >= 130;
  });

  if (current) {
    navItems.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("href") === `#${current.id}`);
    });
  }
}

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

scrollTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    spinSlot(entry.target);
    statObserver.unobserve(entry.target);
  });
}, { threshold: 0.65 });

document.querySelectorAll(".slot-number").forEach((item) => statObserver.observe(item));

function spinSlot(element) {
  const finalValue = element.dataset.final || "";
  const wheelChars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const steps = 18;
  let step = 0;

  element.classList.add("spinning");
  const timer = setInterval(() => {
    step += 1;
    element.textContent = finalValue
      .split("")
      .map((char, index) => {
        if (char === " " || step > steps - index * 1.4) return char;
        return wheelChars[Math.floor(Math.random() * wheelChars.length)];
      })
      .join("");

    if (step >= steps + 6) {
      clearInterval(timer);
      element.textContent = finalValue;
      element.classList.remove("spinning");
    }
  }, 58);
}

function easeOutQuart(x) {
  return 1 - Math.pow(1 - x, 4);
}

const typingText = document.getElementById("typingText");
const typingPhrases = [
  "Selamat datang di SPPG Batam",
  "Pelayanan gizi publik yang rapi",
  "MBG: bergizi, aman, tepat sasaran"
];
let phraseIndex = 0;
let letterIndex = 0;
let removing = false;

function typeLoop() {
  const phrase = typingPhrases[phraseIndex];
  typingText.textContent = phrase.slice(0, letterIndex);

  if (!removing && letterIndex < phrase.length) {
    letterIndex += 1;
  } else if (!removing && letterIndex === phrase.length) {
    removing = true;
    setTimeout(typeLoop, 1200);
    return;
  } else if (removing && letterIndex > 0) {
    letterIndex -= 1;
  } else {
    removing = false;
    phraseIndex = (phraseIndex + 1) % typingPhrases.length;
  }

  setTimeout(typeLoop, removing ? 32 : 62);
}
typeLoop();

const randomPercent = document.getElementById("randomPercent");
setInterval(() => {
  const value = 82 + Math.floor(Math.random() * 18);
  randomPercent.textContent = `${value}%`;
}, 950);

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".job-card").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".job-card").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.getElementById("posisi").value = button.dataset.job;
  });
});

document.querySelectorAll(".inert-social").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
  });
});

document.querySelectorAll(".accordion details").forEach((details) => {
  const summary = details.querySelector("summary");
  const content = details.querySelector("p");
  if (!summary || !content) return;

  if (!details.open) {
    content.style.height = "0px";
    content.style.opacity = "0";
    content.style.marginTop = "0px";
  }

  summary.addEventListener("click", (event) => {
    event.preventDefault();
    details.open ? closeDetails(details, content) : openDetails(details, content);
  });
});

function openDetails(details, content) {
  details.open = true;
  details.classList.add("animating");
  content.style.height = "0px";
  content.style.opacity = "0";
  content.style.marginTop = "0px";

  requestAnimationFrame(() => {
    content.style.transition = "height .34s ease, opacity .28s ease, margin-top .28s ease";
    content.style.height = `${content.scrollHeight}px`;
    content.style.opacity = "1";
    content.style.marginTop = "14px";
  });

  setTimeout(() => {
    content.style.height = "auto";
    details.classList.remove("animating");
  }, 360);
}

function closeDetails(details, content) {
  details.classList.add("animating");
  content.style.height = `${content.scrollHeight}px`;
  content.style.opacity = "1";
  content.style.marginTop = "14px";

  requestAnimationFrame(() => {
    content.style.transition = "height .3s ease, opacity .24s ease, margin-top .24s ease";
    content.style.height = "0px";
    content.style.opacity = "0";
    content.style.marginTop = "0px";
  });

  setTimeout(() => {
    details.open = false;
    details.classList.remove("animating");
  }, 320);
}

document.getElementById("feedbackForm").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("feedbackStatus").textContent = "Masukan diterima. Terima kasih sudah membantu memperbaiki layanan.";
  showToast("Aspirasi berhasil diproses");
  event.currentTarget.reset();
});

document.getElementById("careerForm").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("careerStatus").textContent = "Lamaran dicatat. Tim rekrutmen akan meninjau data pelamar.";
  showToast("Lamaran berhasil diproses");
  event.currentTarget.reset();
  document.getElementById("posisi").value = document.querySelector(".job-card.active").dataset.job;
});

document.querySelectorAll(".magnetic").forEach((button) => {
  button.addEventListener("mousemove", (event) => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.08}px, ${y * 0.1}px)`;
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "";
  });
});
