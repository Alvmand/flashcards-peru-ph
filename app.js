// === app.js ===
// UI de flashcards con preguntas de opción múltiple.
// Lee WORDS desde data.js. Las opciones se barajan por tarjeta.

const board      = document.getElementById('board');
const shuffleBtn = document.getElementById('shuffleBtn');
const resetBtn   = document.getElementById('resetBtn');
const failedBtn  = document.getElementById('failedBtn');

const scoreCorrectEl = document.getElementById('scoreCorrect');
const scoreWrongEl   = document.getElementById('scoreWrong');

let order = WORDS.map((_, i) => i);
let failedSet = new Set();
let correctCount = 0;
let wrongCount   = 0;

// ===== Utilidades =====
function updateScore(){
  scoreCorrectEl.textContent = String(correctCount);
  scoreWrongEl.textContent   = String(wrongCount);
}
function sanitize(text){
  const s = String(text ?? '');
  return s
    .replace(/【[^】]*】/g, '')
    .replace(/:contentReference\[.*?\]\{.*?\}/g, '')
    .trim();
}
function normalizeLetter(x){
  const s = String(x).trim().toUpperCase();
  return ['A','B','C','D'].includes(s) ? s : null;
}
function shuffleArray(a){
  const arr = [...a];
  for (let i = arr.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
// devuelve el TEXTO correcto según 'correcta' (índice, letra o texto)
function getCorrectText(item){
  const opts = item.opciones || [];
  if (typeof item.correcta === 'number' && opts[item.correcta] != null){
    return opts[item.correcta];
  }
  const letter = normalizeLetter(item.correcta);
  if (letter){
    const idx = letter.charCodeAt(0) - 65;
    return opts[idx] ?? '';
  }
  // si 'correcta' ya es el texto
  return String(item.correcta ?? '');
}
function isCorrect(choiceText, card){
  const a = sanitize(choiceText).toLowerCase();
  const b = sanitize(card.dataset.correctText || '').toLowerCase();
  return a === b;
}

// ===== Render =====
function render(indices){
  board.innerHTML = '';
  indices.forEach(idx => {
    const it = WORDS[idx];

    const card  = document.createElement('article');
    card.className = 'flashcard';
    card.dataset.index = idx;

    const inner = document.createElement('div');
    inner.className = 'card-inner';

    // FRONT
    const front = document.createElement('section');
    front.className = 'face front';
    const titulo = it.palabra ?? '';
    const prompt = it.pregunta ?? 'Selecciona la opción correcta';
    front.innerHTML = `
      <div class="word">${sanitize(titulo)}</div>
      <div class="prompt">${sanitize(prompt)}</div>
    `;

    // calcular TEXTO correcto ANTES de barajar
    const correctText = getCorrectText(it);
    card.dataset.correctText = correctText;

    const choices = document.createElement('div');
    choices.className = 'choices';

    // barajar opciones
    const shuffledOptions = shuffleArray(it.opciones || []);
    shuffledOptions.forEach((txt, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = `<strong>${String.fromCharCode(65+i)}.</strong> ${sanitize(txt)}`;
      b.addEventListener('click', () => onAnswer(card, txt));
      choices.appendChild(b);
    });

    front.appendChild(choices);

    // BACK (sin repetir alternativas)
    const back = document.createElement('section');
    back.className = 'face back';
    back.innerHTML = `
      <div class="word">${sanitize(titulo)}</div>
      <div class="meta">
        <div class="row">
          <div class="k">RESPUESTA</div>
          <div class="v">${sanitize(correctText)}</div>
        </div>
      </div>
      ${it.explicacion ? `<div class="example"><em>Explicación:</em> ${sanitize(it.explicacion)}</div>` : ''}
    `;

    inner.appendChild(front);
    inner.appendChild(back);
    card.appendChild(inner);
    board.appendChild(card);
  });
}

// ===== Interacción =====
function onAnswer(card, choiceText){
  if (card.classList.contains('flipped')) return; // ya contestada
  card.classList.remove('bad', 'good');

  const idx = Number(card.dataset.index);

  if (isCorrect(choiceText, card)){
    card.classList.add('good', 'flipped');
    failedSet.delete(idx);
    correctCount += 1;
    updateScore();
    card.querySelectorAll('.choices button').forEach(b => b.disabled = true);
  } else {
    card.classList.add('bad');
    failedSet.add(idx);
    wrongCount += 1;
    updateScore();
  }
}

// ===== Util para mezclar índices de tarjetas =====
function shuffleIndices(arr){
  return shuffleArray(arr);
}

// ===== Controles =====
shuffleBtn.addEventListener('click', () => {
  order = shuffleIndices(order);
  render(order);
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
resetBtn.addEventListener('click', () => {
  order = WORDS.map((_, i) => i);
  failedSet.clear();
  correctCount = 0;
  wrongCount   = 0;
  updateScore();
  render(order);
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
failedBtn.addEventListener('click', () => {
  const onlyFailed = [...failedSet];
  render(onlyFailed.length ? onlyFailed : order);
});

// ===== Inicial =====
updateScore();
render(order);

