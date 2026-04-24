// 🎊 CONFETTI (canvas based)
function triggerConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = Array.from({ length: 100 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 5 + 2,
    speed: Math.random() * 3 + 2
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.fillStyle = "pink";
      ctx.fillRect(p.x, p.y, p.size, p.size);
      p.y += p.speed;
      if (p.y > canvas.height) p.y = 0;
    });
    requestAnimationFrame(draw);
  }

  draw();

  setTimeout(() => ctx.clearRect(0,0,canvas.width,canvas.height), 3000);
}

// 💖 Heart burst
function triggerHeartBurst(e) {
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "💖";
    heart.style.position = "fixed";
    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";

    document.body.appendChild(heart);

    let x = e.clientX;
    let y = e.clientY;

    const dx = (Math.random() - 0.5) * 6;
    const dy = Math.random() * -6;

    const anim = setInterval(() => {
      x += dx;
      y += dy;
      heart.style.left = x + "px";
      heart.style.top = y + "px";
      heart.style.opacity -= 0.03;

      if (heart.style.opacity <= 0) {
        clearInterval(anim);
        heart.remove();
      }
    }, 30);
  }
}

// 🔐 Secret message
function revealSecret() {
  const card = document.getElementById("secretCard");
  if (!card) return;

  card.classList.add("revealed");
  card.innerHTML = `
    <div class="surprise-icon">💌</div>
    <h3>For You</h3>
    <p>You are truly one of a kind. Never forget that 💖</p>
  `;
}

// 🌟 Fetch random message
function fetchSurpriseMessage(el) {
  fetch("/api/surprise")
    .then(res => res.json())
    .then(data => {
      alert(data.message);
    });
}

// 🎂 Blow candles
function blowCandles() {
  const candles = document.querySelectorAll(".candle");
  candles.forEach(c => c.innerHTML = "✨");
  alert("Make a wish 💫");
}

// 📸 Photo message
function showPhotoMessage() {
  alert("📸 A beautiful memory captured in time 💖");
}

// 💗 Heart mini game
const grid = document.getElementById("heartGrid");
const unlock = document.getElementById("unlockMessage");

if (grid) {
  let count = 0;

  for (let i = 0; i < 12; i++) {
    const h = document.createElement("div");
    h.innerHTML = "💗";
    h.className = "heart-item";

    h.onclick = () => {
      if (!h.classList.contains("found")) {
        h.classList.add("found");
        count++;
      }
      if (count === 12 && unlock) {
        unlock.style.display = "block";
      }
    };

    grid.appendChild(h);
  }
}

// 🌐 make functions global
window.triggerConfetti = triggerConfetti;
window.triggerHeartBurst = triggerHeartBurst;
window.revealSecret = revealSecret;
window.fetchSurpriseMessage = fetchSurpriseMessage;
window.blowCandles = blowCandles;
window.showPhotoMessage = showPhotoMessage;