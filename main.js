import { questionssatu } from './questionssatu.js';
import { questionsdua } from './questionsdua.js';
import { questionstiga } from './questionstiga.js';
import { questionsempat } from './questionsempat.js';
import { QuizGame } from './game.js';
import { resetProgress } from './storage.js';

const game = new QuizGame({
  satu: questionssatu, dua: questionsdua, tiga: questionstiga, empat: questionsempat
});

const $ = id => document.getElementById(id);
const homeScreen = $('homeScreen');
const gameScreen = $('gameScreen');
const resultScreen = $('resultScreen');
let answerHandled = false;

function showScreen(screen) {
  [homeScreen, gameScreen, resultScreen].forEach(item => item.classList.add('hidden'));
  screen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderHome() {
  const progress = game.getProgress();
  $('totalScore').textContent = progress.totalScore;
  $('levelList').innerHTML = '';
  game.getLevels().forEach((level, index) => {
    const data = progress.levels[level.key];
    const unlocked = index + 1 <= progress.unlocked;
    const percent = data.completed ? 100 : Math.round((data.answered / 25) * 100);
    const button = document.createElement('button');
    button.className = 'level-card';
    button.disabled = !unlocked;
    button.innerHTML = `
      <div class="level-card-top"><span class="level-number">${level.icon}</span><span>${data.completed ? '✅' : unlocked ? '🔓' : '🔒'}</span></div>
      <h3>Tingkat ${index + 1} · ${level.title}</h3>
      <p>${level.subtitle}</p>
      <div class="mini-track"><div class="mini-fill" style="width:${percent}%"></div></div>
      <div class="level-foot"><span>${data.completed ? 'Selesai' : unlocked ? 'Mulai tantangan' : 'Selesaikan tingkat sebelumnya'}</span><span>${percent}%</span></div>`;
    button.addEventListener('click', () => {
      if (game.startLevel(level.key)) showScreen(gameScreen);
    });
    $('levelList').appendChild(button);
  });
}

function renderQuestion() {
  answerHandled = false;
  const question = game.getCurrentQuestion();
  const level = game.getLevel();
  $('levelName').textContent = `TINGKAT ${game.getLevels().findIndex(item => item.key === level.key) + 1} · ${level.title.toUpperCase()}`;
  $('questionCounter').textContent = `Soal ${game.getQuestionNumber()} dari ${game.getQuestionCount()}`;
  const percent = Math.round(((game.getQuestionNumber() - 1) / game.getQuestionCount()) * 100);
  $('progressPercent').textContent = `${percent}%`;
  $('progressBar').style.width = `${percent}%`;
  $('questionPrompt').textContent = question.prompt;
  $('codeSnippet').textContent = question.code;
  $('answerInput').value = '';
  $('answerInput').disabled = false;
  $('answerInput').focus();
  $('hintText').textContent = question.hint;
  $('hintText').classList.add('hidden');
  $('hintButton').textContent = '💡 Lihat petunjuk';
  $('feedback').className = 'feedback hidden';
  $('submitAnswer').classList.remove('hidden');
  $('nextQuestion').classList.add('hidden');
  $('submitAnswer').disabled = false;
  game.startClock(value => $('timerValue').textContent = value, () => {
    if (!answerHandled) {
      handleAnswer('');
      $('feedback').textContent = 'Waktu habis! ' + question.explanation;
    }
  });
}

function handleAnswer(value) {
  if (answerHandled) return;
  answerHandled = true;
  const result = game.submit(value);
  if (!result) return;
  $('answerInput').disabled = true;
  $('submitAnswer').classList.add('hidden');
  $('nextQuestion').classList.remove('hidden');
  const feedback = $('feedback');
  feedback.classList.remove('hidden');
  feedback.classList.add(result.isCorrect ? 'correct' : 'wrong');
  feedback.textContent = result.isCorrect
    ? `Benar! +${Math.max(10, 10 + Math.floor((game.timeLeft ?? 0) / 10))} poin. ${result.question.explanation}`
    : `Belum tepat. Jawaban: ${result.question.answer}. ${result.question.explanation}`;
}

game.setListener((event, data) => {
  if (event === 'question') renderQuestion();
  if (event === 'answered' && !data.isCorrect) { /* feedback is rendered by handleAnswer */ }
  if (event === 'result') renderResult(data);
});

function renderResult(data) {
  $('resultTitle').textContent = data.accuracy >= 80 ? 'Luar biasa!' : data.accuracy >= 50 ? 'Terus berlatih!' : 'Jangan menyerah!';
  $('resultMessage').textContent = `Kamu telah menyelesaikan ${game.getLevel().title}.`;
  $('levelScore').textContent = data.score;
  $('correctCount').textContent = data.correct;
  $('wrongCount').textContent = data.wrong;
  $('accuracy').textContent = `${data.accuracy}%`;
  showScreen(resultScreen);
}

$('submitAnswer').addEventListener('click', () => handleAnswer($('answerInput').value));
$('answerInput').addEventListener('keydown', event => {
  if (event.key === 'Enter') handleAnswer($('answerInput').value);
});
$('nextQuestion').addEventListener('click', () => game.next());
$('hintButton').addEventListener('click', () => {
  $('hintText').classList.toggle('hidden');
  $('hintButton').textContent = $('hintText').classList.contains('hidden') ? '💡 Lihat petunjuk' : 'Sembunyikan petunjuk';
});
$('backHome').addEventListener('click', () => {
  game.stopClock();
  renderHome();
  showScreen(homeScreen);
});
$('continueButton').addEventListener('click', () => {
  renderHome();
  showScreen(homeScreen);
});
$('resetProgress').addEventListener('click', () => {
  if (confirm('Yakin ingin menghapus semua skor dan progres?')) {
    const fresh = resetProgress();
    // Muat ulang agar status game sama dengan penyimpanan yang baru.
    location.reload();
  }
});

renderHome();
