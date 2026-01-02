const yesBtn = document.getElementById('yesBtn');
const response = document.getElementById('response');

yesBtn.addEventListener('click', () => {
  yesBtn.style.display = 'none';
  response.classList.remove('hidden');

  // Efek hati jatuh lembut
  for (let i = 0; i < 20; i++) {
    setTimeout(createHeart, i * 150);
  }
});

function createHeart() {
  const heart = document.createElement("div");
  heart.textContent = "💖";
  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "-10px";
  heart.style.fontSize = Math.random() * 24 + 12 + "px";
  heart.style.animation = "fall " + (2 + Math.random() * 3) + "s linear forwards";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}

// Animasi jatuh
const style = document.createElement('style');
style.textContent = `
@keyframes fall {
  from { transform: translateY(-10%); opacity: 1; }
  to { transform: translateY(110vh); opacity: 0; }
}`;
document.head.appendChild(style);
