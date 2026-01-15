// Votos guardados en localStorage (solo en tu navegador)
const votosEl = document.getElementById('votos');
const btnVotar = document.getElementById('btnVotar');

function getVotos() {
  const v = localStorage.getItem('votos_tesla_parodia');
  return v ? parseInt(v, 10) : 0;
}

function setVotos(n) {
  localStorage.setItem('votos_tesla_parodia', String(n));
  votosEl.textContent = n;
}

function confetiSimple() {
  // Mini efecto: cambia el texto del botón y hace un “parpadeo”
  btnVotar.textContent = '¡Voto emitido!';
  btnVotar.style.transform = 'scale(1.05)';
  btnVotar.style.boxShadow = '0 10px 24px rgba(255, 46, 99, 0.45)';
  setTimeout(() => {
    btnVotar.textContent = 'Emitir voto';
    btnVotar.style.transform = 'scale(1)';
    btnVotar.style.boxShadow = '0 8px 20px rgba(11, 95, 255, 0.35)';
  }, 1200);
}

function mensajeAleatorio() {
  const frases = [
    'Tu voto ha sido electrificado por Tesla.',
    'Newton aprueba este voto (si no está ocupado con manzanas).',
    'Beethoven lo sintió en el corazón—y en el subwoofer.',
    'DiCaprio te guiña desde el póster.',
    'La chispa del cambio… o del chiste.'
  ];
  const i = Math.floor(Math.random() * frases.length);
  alert(frases[i]);
}

btnVotar.addEventListener('click', () => {
  const votos = getVotos() + 1;
  setVotos(votos);
  confetiSimple();
  mensajeAleatorio();
});

// Inicializa contador al cargar
setVotos(getVotos());