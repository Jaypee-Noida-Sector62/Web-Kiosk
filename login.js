const VALID_USER = "2405170087";
const VALID_PASS = "qwerty";

let currentCaptcha = "";

function randomCaptcha(len = 5) {
  const chars = "abcdefghijkmnpqrstuvwxyz23456789";
  let s = "";
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

function renderCaptcha() {
  currentCaptcha = randomCaptcha();
  const box = document.getElementById("captchaText");
  box.innerHTML = "";
  [...currentCaptcha].forEach((ch, i) => {
    const span = document.createElement("span");
    span.textContent = ch;
    const rot = (Math.random() * 24 - 12).toFixed(1);
    const rise = (Math.random() * 8 - 4).toFixed(1);
    span.style.transform = `rotate(${rot}deg) translateY(${rise}px)`;
    span.style.color = Math.random() > 0.5 ? "#2a2a2a" : "#4a4a4a";
    box.appendChild(span);
  });
  const strike = document.createElement("div");
  strike.className = "captcha-strike";
  box.appendChild(strike);
}

document.getElementById("refreshCaptcha").addEventListener("click", renderCaptcha);
renderCaptcha();

// floating label "filled" toggling
document.querySelectorAll(".field input").forEach(inp => {
  inp.addEventListener("input", () => {
    inp.classList.toggle("filled", inp.value.length > 0);
  });
});

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const userId = document.getElementById("userId").value.trim();
  const pass = document.getElementById("password").value;
  const captchaInput = document.getElementById("captchaInput").value.trim().toLowerCase();
  const errorMsg = document.getElementById("errorMsg");

  if (captchaInput !== currentCaptcha.toLowerCase()) {
    errorMsg.textContent = "Captcha does not match. Please try again.";
    renderCaptcha();
    document.getElementById("captchaInput").value = "";
    return;
  }

  if (userId === VALID_USER && pass === VALID_PASS) {
    sessionStorage.setItem("cl_logged_in", "true");
    sessionStorage.setItem("cl_user", userId);
    window.location.href = "profile.html";
  } else {
    errorMsg.textContent = "Invalid User ID or Password.";
    renderCaptcha();
    document.getElementById("captchaInput").value = "";
  }
});
