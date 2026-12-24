/*
  PERSONALIZA AQUÍ TU SORPRESA:
  - eventDate: fecha del concierto (ej. "Sábado 14 de marzo de 2027")
  - eventPlace: ciudad y recinto
  - ticketUrl: enlace privado/oficial para abrir los boletos. Déjalo vacío si no quieres mostrar botón.
*/
const CONFIG = {
  eventDate: "AGREGA AQUÍ LA FECHA",
  eventPlace: "AGREGA AQUÍ EL RECINTO Y LA CIUDAD",
  ticketUrl: ""
};

document.getElementById("eventDate").textContent = CONFIG.eventDate;
document.getElementById("eventPlace").textContent = CONFIG.eventPlace;

const intro = document.getElementById("intro");
const reveal = document.getElementById("reveal");
const revealBtn = document.getElementById("revealBtn");
const againBtn = document.getElementById("againBtn");
const ticketLink = document.getElementById("ticketLink");

if (CONFIG.ticketUrl.trim()) {
  ticketLink.href = CONFIG.ticketUrl;
  ticketLink.classList.remove("hidden");
}

function celebrate() {
  const layer = document.getElementById("confettiLayer");
  layer.innerHTML = "";
  const colors = ["#ff4fa3", "#ffd5e9", "#ffffff", "#b98cff", "#ff9dca"];
  for (let i = 0; i < 85; i++) {
    const bit = document.createElement("i");
    bit.className = "confetti";
    bit.style.left = Math.random() * 100 + "%";
    bit.style.background = colors[Math.floor(Math.random() * colors.length)];
    bit.style.animationDelay = Math.random() * 1.3 + "s";
    bit.style.animationDuration = 2.5 + Math.random() * 2 + "s";
    bit.style.transform = `rotate(${Math.random() * 360}deg)`;
    layer.appendChild(bit);
  }
}
revealBtn.addEventListener("click", () => {
  intro.classList.add("hidden");
  reveal.classList.remove("hidden");
  window.scrollTo({top: 0, behavior: "smooth"});
  celebrate();
});
againBtn.addEventListener("click", () => {
  reveal.classList.add("hidden");
  intro.classList.remove("hidden");
  window.scrollTo({top: 0, behavior: "smooth"});
});
