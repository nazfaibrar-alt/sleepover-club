const names = ["Nazfa", "Maheen", "Maryam"];
const wheel = document.getElementById("wheel");
const spinButton = document.getElementById("spinButton");
const result = document.getElementById("result");
const historyList = document.getElementById("history");
const clearHistory = document.getElementById("clearHistory");
let currentRotation = 0;
let spinning = false;

function readHistory() {
  try { return JSON.parse(localStorage.getItem("sleepoverHostHistory") || "[]"); }
  catch { return []; }
}
function saveHistory(items) {
  try { localStorage.setItem("sleepoverHostHistory", JSON.stringify(items)); } catch {}
}
function renderHistory() {
  const items = readHistory();
  historyList.innerHTML = "";
  if (!items.length) {
    const li = document.createElement("li");
    li.className = "empty-history";
    li.textContent = "No hosts picked yet — let's spin! 💕";
    historyList.appendChild(li);
    return;
  }
  items.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `🎀 ${items.length - index}. ${item.name} — ${item.date}`;
    historyList.appendChild(li);
  });
}
function celebrate() {
  const symbols = ["🎀", "💗", "✨", "💕", "🌸"];
  for (let i = 0; i < 28; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.animationDelay = Math.random() * .7 + "s";
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 3600);
  }
}
spinButton.addEventListener("click", () => {
  if (spinning) return;
  spinning = true;
  spinButton.disabled = true;
  result.textContent = "The wheel is choosing… ✨";
  const winnerIndex = Math.floor(Math.random() * names.length);
  const segmentCenter = winnerIndex * 120 + 60;
  const extra = (360 - segmentCenter - (currentRotation % 360) + 360) % 360;
  currentRotation += 1800 + extra;
  wheel.style.transform = `rotate(${currentRotation}deg)`;
  wheel.addEventListener("transitionend", function finished() {
    wheel.removeEventListener("transitionend", finished);
    const winner = names[winnerIndex];
    result.textContent = `🎉 ${winner} is hosting the next sleepover! 🎉`;
    const history = readHistory();
    history.unshift({ name: winner, date: new Date().toLocaleDateString() });
    saveHistory(history.slice(0, 12));
    renderHistory();
    celebrate();
    spinning = false;
    spinButton.disabled = false;
  }, { once: true });
});
clearHistory.addEventListener("click", () => {
  saveHistory([]);
  renderHistory();
});
renderHistory();
