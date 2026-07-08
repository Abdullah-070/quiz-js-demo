/**
 * QUIZ DEMO — promises
 * ----------------------
 * There's no real backend here, so `fetchQuestion()` simulates a network
 * call with `setTimeout` wrapped in a Promise. This is the same shape
 * you'd use for a real `fetch()` call — the rest of the app doesn't care
 * whether the data came from a timer or a server, it just does
 * `.then()` / `await` on the promise it gets back.
 */

const QUESTIONS = [
  {
    question: 'What does `typeof null` return in JavaScript?',
    options: ['"null"', '"object"', '"undefined"', '"number"'],
    answerIndex: 1,
  },
  {
    question: 'Which keyword creates a block-scoped variable?',
    options: ['var', 'let', 'function', 'global'],
    answerIndex: 1,
  },
  {
    question: 'What does a Promise represent?',
    options: [
      'A synchronous loop',
      'A value that is always available immediately',
      'An eventual result of an async operation',
      'A type of DOM element',
    ],
    answerIndex: 2,
  },
  {
    question: 'A function that "remembers" variables from its outer scope after that scope has exited is called a...',
    options: ['Promise', 'Closure', 'Callback', 'Prototype'],
    answerIndex: 1,
  },
  {
    question: 'Which method runs code only after ALL promises in an array resolve?',
    options: ['Promise.race()', 'Promise.any()', 'Promise.all()', 'Promise.resolve()'],
    answerIndex: 2,
  },
];

let currentIndex = 0;
let score = 0;

/**
 * Simulates an async API call. Returns a Promise that resolves with a
 * question object after a short, randomized delay — or occasionally
 * rejects, to demonstrate error handling with .catch()/try-catch.
 */
function fetchQuestion(index) {
  return new Promise((resolve, reject) => {
    const delay = 400 + Math.random() * 500;
    setTimeout(() => {
      if (index >= QUESTIONS.length) {
        reject(new Error('No more questions'));
        return;
      }
      resolve(QUESTIONS[index]);
    }, delay);
  });
}

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const statusEl = document.getElementById('status');
const nextBtn = document.getElementById('next-btn');
const scoreEl = document.getElementById('score');

function showLoading() {
  questionEl.innerHTML = '<div class="spinner"></div>';
  optionsEl.innerHTML = '';
  statusEl.textContent = '';
  nextBtn.style.display = 'none';
}

function renderScore() {
  scoreEl.textContent = `Score: ${score} / ${currentIndex}`;
}

// Using async/await — syntactic sugar over .then() chains, but built on
// the exact same Promise mechanics as fetchQuestion() above.
async function loadQuestion() {
  showLoading();
  try {
    const q = await fetchQuestion(currentIndex);
    renderQuestion(q);
  } catch (err) {
    questionEl.textContent = 'Quiz complete! 🎉';
    optionsEl.innerHTML = '';
    statusEl.textContent = `Final score: ${score} / ${QUESTIONS.length}`;
  }
}

function renderQuestion(q) {
  questionEl.textContent = q.question;
  optionsEl.innerHTML = '';

  q.options.forEach((option, i) => {
    const btn = document.createElement('button');
    btn.textContent = option;
    btn.addEventListener('click', () => handleAnswer(i, q.answerIndex, btn));
    optionsEl.appendChild(btn);
  });
}

function handleAnswer(selectedIndex, correctIndex, clickedBtn) {
  const buttons = [...optionsEl.children];
  buttons.forEach((b) => (b.disabled = true));

  if (selectedIndex === correctIndex) {
    clickedBtn.classList.add('correct');
    statusEl.textContent = 'Correct!';
    score += 1;
  } else {
    clickedBtn.classList.add('wrong');
    buttons[correctIndex].classList.add('correct');
    statusEl.textContent = 'Not quite.';
  }

  currentIndex += 1;
  renderScore();
  nextBtn.style.display = 'inline-block';
}

nextBtn.addEventListener('click', loadQuestion);

// Kick things off
loadQuestion();
