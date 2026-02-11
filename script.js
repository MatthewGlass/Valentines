const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const overlay = document.getElementById("overlay");
const overlayClose = document.getElementById("overlayClose");
const heartContainer = document.getElementById("heartContainer");
const card = document.querySelector(".card");

// Make the "No" button wander, but always stay fully inside the card box
function moveNoButton() {
  // Ensure the card is the positioning container
  card.style.position = "relative";
  noButton.style.position = "absolute";

  const cardWidth = card.clientWidth;
  const cardHeight = card.clientHeight;
  const btnWidth = noButton.offsetWidth;
  const btnHeight = noButton.offsetHeight;

  // Keep some space from the card edges and away from the title text
  const paddingX = 16;
  const paddingTop = 100;
  const paddingBottom = 24;

  const minX = paddingX;
  const maxX = Math.max(minX, cardWidth - btnWidth - paddingX);
  const minY = paddingTop;
  const maxY = Math.max(minY, cardHeight - btnHeight - paddingBottom);

  const randomX = Math.random() * (maxX - minX) + minX;
  const randomY = Math.random() * (maxY - minY) + minY;

  noButton.style.left = `${randomX}px`;
  noButton.style.top = `${randomY}px`;
}

// If she somehow taps "No", just move it again and do nothing else
noButton.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  moveNoButton();
});

// Start wandering shortly after page load and keep going
setTimeout(() => {
  moveNoButton();
  // move at double speed
  setInterval(moveNoButton, 550);
}, 700);

function createFloatingHeart(x, y) {
  const heart = document.createElement("div");
  heart.className = "floating-heart";

  const jitterX = (Math.random() - 0.5) * 60;
  const startX = x + jitterX;

  heart.style.left = `${startX}px`;
  heart.style.top = `${y}px`;

  const scale = 0.6 + Math.random() * 0.6;
  const duration = 2200 + Math.random() * 900;
  const delay = Math.random() * 80;

  heart.style.transform = `translateY(0) rotate(45deg) scale(${scale})`;
  heart.style.animationDuration = `${duration}ms`;
  heart.style.animationDelay = `${delay}ms`;

  heartContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration + delay + 100);
}

function triggerHeartsBurst() {
  const rect = yesButton.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  let created = 0;
  const total = 80;

  const interval = setInterval(() => {
    for (let i = 0; i < 5 && created < total; i += 1) {
      createFloatingHeart(centerX, centerY);
      created += 1;
    }

    if (created >= total) {
      clearInterval(interval);
    }
  }, 60);
}

function showOverlay() {
  overlay.classList.remove("hidden");

  requestAnimationFrame(() => {
    overlay.classList.add("visible");
  });
}

yesButton.addEventListener("click", () => {
  yesButton.disabled = true;
  noButton.disabled = true;

  triggerHeartsBurst();

  setTimeout(showOverlay, 700);
});

overlayClose.addEventListener("click", () => {
  overlay.classList.remove("visible");
  setTimeout(() => {
    overlay.classList.add("hidden");
    // allow her to say "Yes" again (and keep dodging "No")
    yesButton.disabled = false;
    noButton.disabled = false;
  }, 220);
});

