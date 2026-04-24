// 💖 Cursor heart follows mouse
const cursor = document.getElementById("cursorHeart");

document.addEventListener("mousemove", (e) => {
  if (cursor) {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  }
});

// 💖 Floating background hearts
const heartsContainer = document.getElementById("bgHearts");

function createHeart() {
  if (!heartsContainer) return;

  const heart = document.createElement("div");
  heart.innerHTML = ["💖","💕","💗","💓"][Math.floor(Math.random()*4)];
  heart.style.position = "absolute";
  heart.style.left = Math.random() * 100 + "%";
  heart.style.top = "100%";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  heart.style.opacity = Math.random();

  heartsContainer.appendChild(heart);

  let pos = 100;
  const interval = setInterval(() => {
    pos -= 0.5;
    heart.style.top = pos + "%";
    if (pos < -10) {
      clearInterval(interval);
      heart.remove();
    }
  }, 30);
}

setInterval(createHeart, 800);

// ✨ Sparkles on click
document.addEventListener("click", (e) => {
  for (let i = 0; i < 6; i++) {
    const spark = document.createElement("div");
    spark.innerHTML = "✨";
    spark.style.position = "fixed";
    spark.style.left = e.clientX + "px";
    spark.style.top = e.clientY + "px";
    spark.style.pointerEvents = "none";

    document.body.appendChild(spark);

    let y = e.clientY;
    const anim = setInterval(() => {
      y -= 2;
      spark.style.top = y + "px";
      spark.style.opacity -= 0.05;
      if (spark.style.opacity <= 0) {
        clearInterval(anim);
        spark.remove();
      }
    }, 30);
  }
});

// 📱 Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}