// Сърчица във фона
const hearts = document.getElementById("hearts");
const heartSVG = `<svg viewBox="0 0 24 24" fill="#ff5aa5" xmlns="http://www.w3.org/2000/svg"><path d="M12 21s-6.7-4.4-10-9.2C-1.2 6.3 3.6 1 8.5 4.5 12 7.3 15.5 4.5 19.5 4.5 24.4 1 29.2 6.3 22 11.8 18.7 16.6 12 21 12 21z"/></svg>`;
for (let i = 0; i < 20; i++) {
  let h = document.createElement("div");
  h.className = "heart";
  h.innerHTML = heartSVG;
  h.style.setProperty("--s", `${Math.random() * 20 + 10}px`);
  h.style.setProperty("--x", `${Math.random() * 200 - 100}px`);
  h.style.setProperty("--t", `${Math.random() * 10 + 8}s`);
  h.style.left = `${Math.random() * 100}%`;
  h.style.bottom = "-30px";
  hearts.appendChild(h);
}

// Картичка отваряне/затваряне
const card = document.getElementById("card");
const message = document.getElementById("message");
const closeBtn = document.getElementById("close");

card.addEventListener("click", () => {
  card.classList.add("open");
  launchConfetti();
  playMusic();
});

closeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  card.classList.remove("open");
});

// Конфети
const confetti = document.getElementById("confetti");
function launchConfetti() {
  for (let i = 0; i < 50; i++) {
    let piece = document.createElement("div");
    piece.className = "piece";
    piece.style.background = `hsl(${Math.random() * 360},100%,50%)`;
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.top = "0px";
    piece.style.setProperty("--tx", `${Math.random() * 200 - 100}px`);
    piece.style.setProperty("--tt", `${Math.random() * 2 + 1}s`);
    piece.style.setProperty("--r", `${Math.random() * 360}deg`);
    confetti.appendChild(piece);
    setTimeout(() => piece.remove(), 2000);
  }
}

// Музика от YouTube
let ytPlayer;
function playMusic() {
  if (!ytPlayer) {
    let holder = document.getElementById("yt-holder");
    let iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube.com/embed/3JWTaaS7LdU?autoplay=1";
    iframe.allow = "autoplay";
    holder.appendChild(iframe);
    ytPlayer = iframe;
  }
}
