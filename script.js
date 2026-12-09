/* ==========================================================
   Constelações – Jogo da Memória (JavaScript puro)
   Autor: Lorenzo Tatsch Carvalho de Oliveira
   ========================================================== */

// Cada astro é um desenho SVG feito à mão (sem imagens externas).
const ASTROS = [
  {
    nome: "Sol",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <g stroke="#f59f00" stroke-width="5" stroke-linecap="round">
        <line x1="50" y1="6" x2="50" y2="20"/><line x1="50" y1="80" x2="50" y2="94"/>
        <line x1="6" y1="50" x2="20" y2="50"/><line x1="80" y1="50" x2="94" y2="50"/>
        <line x1="19" y1="19" x2="29" y2="29"/><line x1="71" y1="71" x2="81" y2="81"/>
        <line x1="81" y1="19" x2="71" y2="29"/><line x1="29" y1="71" x2="19" y2="81"/>
      </g>
      <circle cx="50" cy="50" r="22" fill="#ffd43b" stroke="#f59f00" stroke-width="3"/>
    </svg>`
  },
  {
    nome: "Lua",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M62 10 A42 42 0 1 0 90 62 A34 34 0 1 1 62 10 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="3"/>
      <circle cx="38" cy="58" r="5" fill="#94a3b8"/><circle cx="52" cy="76" r="3.5" fill="#94a3b8"/>
    </svg>`
  },
  {
    nome: "Saturno",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="20" fill="#e8b04a" stroke="#b7791f" stroke-width="3"/>
      <ellipse cx="50" cy="50" rx="42" ry="11" fill="none" stroke="#9c4221" stroke-width="5" transform="rotate(-20 50 50)"/>
      <path d="M33 44 Q50 38 67 44" stroke="#b7791f" stroke-width="2.5" fill="none"/>
    </svg>`
  },
  {
    nome: "Cometa",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M12 88 Q40 70 62 56" stroke="#4cc9f0" stroke-width="9" stroke-linecap="round" fill="none" opacity="0.5"/>
      <path d="M20 94 Q48 78 66 62" stroke="#4cc9f0" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.8"/>
      <circle cx="70" cy="40" r="17" fill="#e0f7ff" stroke="#0ea5e9" stroke-width="3"/>
      <circle cx="65" cy="35" r="4" fill="#fff"/>
    </svg>`
  },
  {
    nome: "Estrela",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points="50,8 61,38 93,38 67,57 77,89 50,70 23,89 33,57 7,38 39,38"
               fill="#ffd43b" stroke="#f59f00" stroke-width="3" stroke-linejoin="round"/>
    </svg>`
  },
  {
    nome: "Foguete",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 8 C68 24 70 52 62 72 L38 72 C30 52 32 24 50 8 Z" fill="#f8fafc" stroke="#475569" stroke-width="3"/>
      <circle cx="50" cy="40" r="8" fill="#4cc9f0" stroke="#475569" stroke-width="3"/>
      <path d="M38 62 L22 80 L38 76 Z M62 62 L78 80 L62 76 Z" fill="#f72585" stroke="#475569" stroke-width="2.5"/>
      <path d="M44 74 L50 94 L56 74 Z" fill="#ff9f43"/>
    </svg>`
  },
  {
    nome: "Planeta",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="34" fill="#7c3aed" stroke="#4c1d95" stroke-width="3"/>
      <path d="M20 42 Q50 28 80 42" stroke="#c4b5fd" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M17 60 Q50 74 83 60" stroke="#a78bfa" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="38" cy="36" r="5" fill="#ddd6fe" opacity="0.7"/>
    </svg>`
  },
  {
    nome: "Galáxia",
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 50 m0 0 a6 6 0 0 1 10 -4 a16 16 0 0 1 -6 26 a28 28 0 0 1 -38 -22
               M50 50 a6 6 0 0 1 -10 4 a16 16 0 0 1 6 -26 a28 28 0 0 1 38 22"
            fill="none" stroke="#f72585" stroke-width="5" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="7" fill="#ffd43b"/>
      <circle cx="18" cy="20" r="2" fill="#4cc9f0"/><circle cx="84" cy="80" r="2.5" fill="#4cc9f0"/>
    </svg>`
  }
];

const tabuleiro = document.getElementById("tabuleiro");
const elJogadas = document.getElementById("jogadas");
const elTempo = document.getElementById("tempo");
const elRecorde = document.getElementById("recorde");
const btnReiniciar = document.getElementById("btn-reiniciar");
const btnNovamente = document.getElementById("btn-novamente");
const modal = document.getElementById("modal");
const mensagemFinal = document.getElementById("mensagem-final");

let primeira = null;
let segunda = null;
let travado = false;
let jogadas = 0;
let pares = 0;
let segundos = 0;
let timer = null;

// ---------- Utilidades ----------
function embaralhar(lista) {
  // Algoritmo de Fisher–Yates
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function formatarTempo(total) {
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function lerRecorde() {
  try {
    const salvo = localStorage.getItem("constelacoes-recorde");
    return salvo ? Number(salvo) : null;
  } catch (e) {
    return null;
  }
}

function salvarRecorde(valor) {
  try {
    localStorage.setItem("constelacoes-recorde", String(valor));
  } catch (e) {
    /* armazenamento indisponível: ignora */
  }
}

function mostrarRecorde() {
  const r = lerRecorde();
  elRecorde.textContent = r ? `${r} jog.` : "--";
}

// ---------- Cronômetro ----------
function iniciarTimer() {
  if (timer) return;
  timer = setInterval(() => {
    segundos++;
    elTempo.textContent = formatarTempo(segundos);
  }, 1000);
}

function pararTimer() {
  clearInterval(timer);
  timer = null;
}

// ---------- Montagem do tabuleiro ----------
function criarCarta(astro) {
  const carta = document.createElement("button");
  carta.type = "button";
  carta.className = "carta";
  carta.dataset.nome = astro.nome;
  carta.setAttribute("aria-label", "Carta virada para baixo");
  carta.innerHTML = `
    <span class="face verso"></span>
    <span class="face frente">${astro.svg}<span class="nome">${astro.nome}</span></span>
  `;
  carta.addEventListener("click", () => virarCarta(carta));
  return carta;
}

function novoJogo() {
  pararTimer();
  primeira = segunda = null;
  travado = false;
  jogadas = 0;
  pares = 0;
  segundos = 0;
  elJogadas.textContent = "0";
  elTempo.textContent = "00:00";
  modal.hidden = true;
  mostrarRecorde();

  const baralho = embaralhar([...ASTROS, ...ASTROS]);
  tabuleiro.innerHTML = "";
  baralho.forEach((astro) => {
    const carta = criarCarta(astro);
    // valores aleatórios para a animação de embaralhar
    carta.style.setProperty("--dx", `${Math.round(Math.random() * 60 - 30)}px`);
    carta.style.setProperty("--dy", `${Math.round(Math.random() * 60 - 30)}px`);
    carta.style.setProperty("--rot", `${Math.round(Math.random() * 40 - 20)}deg`);
    tabuleiro.appendChild(carta);
  });

  tabuleiro.classList.remove("embaralhando");
  void tabuleiro.offsetWidth; // reinicia a animação
  tabuleiro.classList.add("embaralhando");
  // remove a classe ao fim da animação para não atrapalhar os outros efeitos
  setTimeout(() => tabuleiro.classList.remove("embaralhando"), 800);
}

// ---------- Lógica do jogo ----------
function virarCarta(carta) {
  if (travado) return;
  if (carta === primeira) return;
  if (carta.classList.contains("virada") || carta.classList.contains("acertou")) return;

  iniciarTimer();
  carta.classList.add("virada");
  carta.setAttribute("aria-label", `Carta: ${carta.dataset.nome}`);

  if (!primeira) {
    primeira = carta;
    return;
  }

  segunda = carta;
  jogadas++;
  elJogadas.textContent = String(jogadas);
  conferirPar();
}

function conferirPar() {
  const iguais = primeira.dataset.nome === segunda.dataset.nome;
  if (iguais) {
    marcarAcerto();
  } else {
    desvirarCartas();
  }
}

function marcarAcerto() {
  primeira.classList.add("acertou");
  segunda.classList.add("acertou");
  pares++;
  limparSelecao();

  if (pares === ASTROS.length) {
    finalizar();
  }
}

function desvirarCartas() {
  travado = true; // impede cliques durante a animação
  const a = primeira;
  const b = segunda;

  setTimeout(() => {
    a.classList.add("erro");
    b.classList.add("erro");
  }, 450);

  setTimeout(() => {
    a.classList.remove("virada", "erro");
    b.classList.remove("virada", "erro");
    a.setAttribute("aria-label", "Carta virada para baixo");
    b.setAttribute("aria-label", "Carta virada para baixo");
    limparSelecao();
  }, 950);
}

function limparSelecao() {
  [primeira, segunda, travado] = [null, null, false];
}

function finalizar() {
  pararTimer();
  const recorde = lerRecorde();
  let extra = "";
  if (!recorde || jogadas < recorde) {
    salvarRecorde(jogadas);
    extra = " Novo recorde!";
  }
  mostrarRecorde();
  mensagemFinal.textContent =
    `Você encontrou todos os pares em ${jogadas} jogadas e ${formatarTempo(segundos)}.${extra}`;
  setTimeout(() => { modal.hidden = false; }, 700);
}

btnReiniciar.addEventListener("click", novoJogo);
btnNovamente.addEventListener("click", novoJogo);

novoJogo();
