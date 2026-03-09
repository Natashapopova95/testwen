// BURGER
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  mobileMenu.classList.toggle("active");
});

// CLOSE MOBILE MENU
document.querySelectorAll(".mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    burger.classList.remove("active");
    mobileMenu.classList.remove("active");
  });
});

document.addEventListener("scroll", () => {
  const bg = document.querySelector(".rsvp-bg");
  const section = document.querySelector(".rsvp-section");
  const sectionRect = section.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  // проверяем, если секция видна
  if (sectionRect.bottom > 0 && sectionRect.top < windowHeight) {
    // чем дальше прокрутка — тем больше сдвиг
    const offset = -sectionRect.top * 0.3; // скорость параллакса, можно регулировать
    bg.style.transform = `translateX(-50%) translateY(${offset}px)`;
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".schedule-item");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    {
      threshold: 0.3, // 30% элемента в зоне видимости
    },
  );

  items.forEach((item) => observer.observe(item));
});

document.addEventListener("DOMContentLoaded", function () {
  const date = document.querySelector(".about__date");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        date.classList.add("show");
      }
    });
  });

  observer.observe(date);
});

const palette = [
  { r: 244, g: 244, b: 244 },
  { r: 246, g: 242, b: 243 },
  { r: 243, g: 236, b: 238 },
  { r: 240, g: 228, b: 230 },
  { r: 249, g: 247, b: 247 }, // #f9f7f7
];

let current = { ...palette[0] };
let target = { ...palette[0] };

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function getInterpolatedColor(progress) {
  const segments = palette.length - 1;
  const scaled = progress * segments;
  const index = Math.floor(scaled);
  const localT = scaled - index;

  const c1 = palette[index];
  const c2 = palette[index + 1] || palette[index];

  return {
    r: lerp(c1.r, c2.r, localT),
    g: lerp(c1.g, c2.g, localT),
    b: lerp(c1.b, c2.b, localT),
  };
}

function animate() {
  // плавность (чем меньше число — тем мягче)
  current.r = lerp(current.r, target.r, 0.02);
  current.g = lerp(current.g, target.g, 0.02);
  current.b = lerp(current.b, target.b, 0.02);

  document.body.style.backgroundColor = `rgb(${current.r}, ${current.g}, ${current.b})`;

  requestAnimationFrame(animate);
}

window.addEventListener("scroll", () => {
  const maxScroll = document.body.scrollHeight - window.innerHeight;
  let progress = window.scrollY / maxScroll;

  progress = Math.min(Math.max(progress, 0), 1);

  target = getInterpolatedColor(progress);
});

animate();

// SCROLL ANIMATION
const elements = document.querySelectorAll(".fade-up");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 },
);

elements.forEach((el) => observer.observe(el));

const targetDate = new Date("August 1, 2026 13:00:00").getTime();

function updateTimer() {
  const now = new Date().getTime();
  const difference = targetDate - now;

  if (difference > 0) {
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText =
      hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText =
      minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText =
      seconds < 10 ? "0" + seconds : seconds;
  } else {
    document.querySelector(".container").innerHTML =
      "<h1>День Свадьбы Настал!</h1>";
  }
}

setInterval(updateTimer, 1000);
updateTimer();

// Обработчик формы
document.getElementById("rsvp-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const status = document.getElementById("form-status");
  const btn = document.getElementById("submit-button");
  const formData = new FormData(this);

  btn.disabled = true;
  status.innerText = "Отправка...";

  // Замените 'send_mail.php' на путь к вашему скрипту
  fetch("send_mail.php", {
    method: "POST",
    body: formData,
  })
    .then((response) => {
      if (response.ok) {
        status.style.color = "green";
        status.innerText = "Спасибо! Ваше сообщение отправлено.";
        this.reset();
      } else {
        throw new Error();
      }
    })
    .catch(() => {
      status.style.color = "red";
      status.innerText = "Ошибка при отправке. Попробуйте позже.";
    })
    .finally(() => {
      btn.disabled = false;
    });
});
