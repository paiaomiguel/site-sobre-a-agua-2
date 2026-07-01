// ==========================================================
// 1. BARRA DE NÍVEL D'ÁGUA NO TOPO — sobe conforme o scroll
// ==========================================================
const nivelAgua = document.getElementById('nivelAgua');

function atualizarNivel() {
  const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
  const progresso = alturaTotal > 0 ? (window.scrollY / alturaTotal) * 100 : 0;
  nivelAgua.style.width = progresso + '%';
}
window.addEventListener('scroll', atualizarNivel);
window.addEventListener('resize', atualizarNivel);
atualizarNivel();


// ==========================================================
// 2. CONTADOR DE LITROS DESPERDIÇADOS
// Uma torneira pingando gasta ~46 litros/dia (referência usual
// de conservação de água). Convertido para litros por segundo.
// ==========================================================
const LITROS_POR_DIA = 46;
const LITROS_POR_SEGUNDO = LITROS_POR_DIA / 86400;

const elementoContador = document.getElementById('contadorLitros');
const aguaPote = document.getElementById('aguaPote');

let litrosAcumulados = 0;
const ALTURA_MAX_POTE = 83; // altura útil do "pote" em unidades do viewBox
const LITROS_PARA_ENCHER = 2; // litros necessários para o pote parecer cheio na animação

let inicio = performance.now();

function passoContador(agora) {
  const segundosDecorridos = (agora - inicio) / 1000;
  litrosAcumulados = segundosDecorridos * LITROS_POR_SEGUNDO;

  if (elementoContador) {
    elementoContador.textContent = litrosAcumulados.toFixed(3).replace('.', ',');
  }

  if (aguaPote) {
    const proporcao = Math.min(litrosAcumulados / LITROS_PARA_ENCHER, 1);
    const altura = proporcao * ALTURA_MAX_POTE;
    aguaPote.setAttribute('height', altura);
    aguaPote.setAttribute('y', 238 - altura);
  }

  requestAnimationFrame(passoContador);
}
requestAnimationFrame(passoContador);


// ==========================================================
// 3. ANIMAÇÃO DE ENTRADA — barras de comparação e cartões
// só "enchem" quando entram na tela, usando IntersectionObserver
// ==========================================================
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('em-vista');
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.35 });

document.querySelectorAll('.barra').forEach((barra) => observador.observe(barra));


// ==========================================================
// 4. NAVEGAÇÃO SUAVE (fallback para navegadores sem
// scroll-behavior: smooth via CSS)
// ==========================================================
document.querySelectorAll('.topo__nav a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (evento) => {
    const destino = document.querySelector(link.getAttribute('href'));
    if (destino) {
      evento.preventDefault();
      destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
