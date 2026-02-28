document.body.classList.add("page-enter");
window.addEventListener("load", () => {
  requestAnimationFrame(() => document.body.classList.add("page-ready"));
});

const page = document.body.dataset.page || "";
const heartLayer = document.querySelector(".heart-layer");
const starLayer = document.querySelector(".star-layer");

function createHearts() {
  if (!heartLayer) return;
  const colors = ["#d94f70", "#ff8aa7", "#f4d27a", "#f89ab8", "#ffffff"];

  const makeHeart = () => {
    const heart = document.createElement("div");
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = 12 + Math.random() * 14;
    heart.className = "heart";
    heart.style.left = `${Math.random() * 98}%`;
    heart.style.bottom = "-12vh";
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.animationDuration = `${8 + Math.random() * 5}s`;
    heart.style.opacity = `${0.45 + Math.random() * 0.45}`;
    heart.innerHTML = `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true"><path d="M16 29s-13-8.35-13-17A7 7 0 0 1 16 7a7 7 0 0 1 13 5c0 8.65-13 17-13 17z" fill="${color}"/></svg>`;
    heartLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 11500);
  };

  for (let i = 0; i < 20; i += 1) makeHeart();
  setInterval(makeHeart, 380);
}

function createStars() {
  if (!starLayer) return;
  for (let i = 0; i < 90; i += 1) {
    const spark = document.createElement("span");
    spark.className = "spark";
    spark.style.left = `${Math.random() * 100}%`;
    spark.style.top = `${Math.random() * 100}%`;
    spark.style.animationDuration = `${2 + Math.random() * 3.2}s`;
    spark.style.animationDelay = `${Math.random() * 2}s`;
    spark.style.opacity = `${0.2 + Math.random() * 0.8}`;
    starLayer.appendChild(spark);
  }
}

function withFadeNavigation(root = document) {
  const links = root.querySelectorAll("a[data-next]");
  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const href = link.getAttribute("href");
      if (!href) return;
      document.body.classList.remove("page-ready");
      setTimeout(() => {
        window.location.href = href;
      }, 320);
    });
  });
}

function setupIndex() {
  const yesBtn = document.getElementById("btn-si");
  const noBtn = document.getElementById("btn-no");
  const status = document.getElementById("status-index");
  const askBlock = document.getElementById("question-block");
  const revealBlock = document.getElementById("answer-block");
  const continueBtn = document.getElementById("continue-index");
  const actionZone = document.getElementById("action-zone");
  if (!yesBtn || !noBtn || !status || !askBlock || !revealBlock || !continueBtn || !actionZone) return;

  let noMoves = 0;
  const moveNoButton = () => {
    const noRect = noBtn.getBoundingClientRect();
    const maxX = actionZone.clientWidth - noRect.width;
    const maxY = actionZone.clientHeight - noRect.height;
    noBtn.style.position = "absolute";
    noBtn.style.left = `${Math.max(0, Math.random() * maxX)}px`;
    noBtn.style.top = `${Math.max(0, Math.random() * maxY)}px`;
  };

  yesBtn.addEventListener("click", () => {
    askBlock.classList.add("hidden");
    revealBlock.classList.remove("hidden");
    continueBtn.classList.remove("hidden");
  });

  const noPhrases = [
    "Ese botón es tímido, no se deja atrapar.",
    "Mi corazón insiste en que pruebes con 'Sí'.",
    "No huye de ti, huye del 'No'.",
    "Intento valiente... pero el destino lo mueve.",
  ];

  noBtn.addEventListener("click", (event) => {
    event.preventDefault();
    noMoves += 1;
    status.textContent = noPhrases[(noMoves - 1) % noPhrases.length];
    moveNoButton();
  });
}

function setupCarta() {
  const envelope = document.getElementById("envelope");
  const openBtn = document.getElementById("open-letter");
  const nextBtn = document.getElementById("next-carta");
  if (!envelope || !openBtn || !nextBtn) return;

  openBtn.addEventListener("click", () => {
    envelope.classList.add("open");
    openBtn.classList.add("hidden");
    nextBtn.classList.remove("hidden");
  });
}

function setupHistoria() {
  const moments = document.querySelectorAll(".moment");
  if (moments.length === 0) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  moments.forEach((m) => observer.observe(m));
}

function setupRecuerdos() {
  const slides = [...document.querySelectorAll(".slide")];
  const prev = document.getElementById("prev-slide");
  const next = document.getElementById("next-slide");
  const counter = document.getElementById("slide-counter");
  if (slides.length === 0 || !prev || !next || !counter) return;

  let index = 0;
  const showSlide = (nextIndex) => {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
    counter.textContent = `${index + 1} / ${slides.length}`;
  };
  prev.addEventListener("click", () => showSlide(index - 1));
  next.addEventListener("click", () => showSlide(index + 1));
  showSlide(0);
}

function setupJuego() {
  const gameArea = document.getElementById("game-area");
  const scoreEl = document.getElementById("score");
  const startBtn = document.getElementById("start-game");
  const winBlock = document.getElementById("game-win");
  if (!gameArea || !scoreEl || !startBtn || !winBlock) return;

  const target = 30;
  let score = 0;
  let timer = null;
  let running = false;

  const clearHearts = () => {
    gameArea.querySelectorAll(".drop-heart").forEach((heart) => heart.remove());
  };

  const spawnHeart = () => {
    const heart = document.createElement("button");
    heart.className = "drop-heart";
    heart.type = "button";
    heart.innerHTML = "❤";
    const maxX = Math.max(10, gameArea.clientWidth - 48);
    heart.style.left = `${Math.random() * maxX}px`;
    heart.style.top = "-42px";
    gameArea.appendChild(heart);

    let y = -42;
    const speed = 1.2 + Math.random() * 2.1;
    const drop = () => {
      if (!running) return heart.remove();
      y += speed;
      heart.style.top = `${y}px`;
      if (y > gameArea.clientHeight + 20) return heart.remove();
      requestAnimationFrame(drop);
    };

    const catchHeart = (event) => {
      event.preventDefault();
      if (!running || heart.dataset.caught === "1") return;
      heart.dataset.caught = "1";
      score += 1;
      scoreEl.textContent = `${score}`;
      heart.remove();
      if (score >= target) {
        running = false;
        if (timer) clearInterval(timer);
        clearHearts();
        winBlock.classList.remove("hidden");
      }
    };

    heart.addEventListener("pointerdown", catchHeart);
    heart.addEventListener("click", catchHeart);
    requestAnimationFrame(drop);
  };

  startBtn.addEventListener("click", () => {
    if (running) return;
    score = 0;
    scoreEl.textContent = "0";
    running = true;
    winBlock.classList.add("hidden");
    clearHearts();
    spawnHeart();
    timer = setInterval(spawnHeart, 580);
  });
}

function setupFinal() {
  const linesRoot = document.getElementById("final-lines");
  if (!linesRoot) return;
  const lines = [
    "Gracias por existir.",
    "Gracias por elegirme.",
    "Gracias por amarme.",
    "Te amo ❤️",
  ];

  linesRoot.innerHTML = "";
  let cumulativeDelay = 0;
  lines.forEach((line) => {
    const lineEl = document.createElement("p");
    lineEl.className = "final-line";
    line.split(" ").forEach((word, i) => {
      const wordEl = document.createElement("span");
      wordEl.className = "word";
      wordEl.textContent = word;
      lineEl.appendChild(wordEl);
      setTimeout(() => wordEl.classList.add("show"), cumulativeDelay + i * 260);
    });
    cumulativeDelay += line.split(" ").length * 260 + 430;
    linesRoot.appendChild(lineEl);
  });
}

createHearts();
createStars();
withFadeNavigation();

if (page === "index") setupIndex();
if (page === "carta") setupCarta();
if (page === "historia") setupHistoria();
if (page === "recuerdos") setupRecuerdos();
if (page === "juego") setupJuego();
if (page === "final") setupFinal();
