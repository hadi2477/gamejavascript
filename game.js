import { calculateScore } from './score.js';
import { startTimer } from './timer.js';
import { loadProgress, saveProgress } from './storage.js';

const LEVELS = [
  { key: 'satu', title: 'Pemula', subtitle: 'Dasar JavaScript', icon: '🌱' },
  { key: 'dua', title: 'Menengah', subtitle: 'Loop, array, dan fungsi', icon: '⚡' },
  { key: 'tiga', title: 'Mahir', subtitle: 'DOM dan interaksi web', icon: '🎯' },
  { key: 'empat', title: 'Pakar', subtitle: 'Asynchronous dan konsep lanjut', icon: '🚀' }
];

export class QuizGame {
  constructor(questionBanks) {
    this.questionBanks = questionBanks;
    this.progress = loadProgress();
    this.currentLevel = null;
    this.questionIndex = 0;
    this.score = 0;
    this.correct = 0;
    this.wrong = 0;
    this.locked = false;
    this.stopTimer = null;
    this.onUpdate = () => {};
  }

  setListener(callback) { this.onUpdate = callback; }
  getLevels() { return LEVELS; }
  getProgress() { return this.progress; }
  getTotalScore() { return this.progress.totalScore; }

  startLevel(levelKey) {
    const levelIndex = LEVELS.findIndex(level => level.key === levelKey);
    if (levelIndex < 0 || levelIndex + 1 > this.progress.unlocked) return false;
    this.currentLevel = LEVELS[levelIndex];
    this.questions = this.questionBanks[levelKey];
    this.questionIndex = 0;
    this.score = 0;
    this.correct = 0;
    this.wrong = 0;
    this.locked = false;
    this.onUpdate('question');
    return true;
  }

  getCurrentQuestion() { return this.questions[this.questionIndex]; }
  getQuestionNumber() { return this.questionIndex + 1; }
  getQuestionCount() { return this.questions.length; }
  getLevel() { return this.currentLevel; }

  submit(answer) {
    if (this.locked) return null;
    this.locked = true;
    this.stopClock();
    const question = this.getCurrentQuestion();
    const normalize = value => String(value).trim().replace(/\s+/g, ' ').toLowerCase();
    const isCorrect = normalize(answer) === normalize(question.answer);
    if (isCorrect) {
      const earned = calculateScore(true, this.timeLeft ?? 0);
      this.score += earned;
      this.correct += 1;
      this.progress.totalScore += earned;
    } else {
      this.wrong += 1;
    }
    this.progress.levels[this.currentLevel.key].answered = this.questionIndex + 1;
    saveProgress(this.progress);
    this.onUpdate('answered', { isCorrect, question });
    return { isCorrect, question };
  }

  startClock(onTick, onFinish) {
    this.stopClock();
    this.timeLeft = 30;
    this.stopTimer = startTimer(30, value => {
      this.timeLeft = value;
      onTick(value);
    }, onFinish);
  }

  stopClock() {
    if (this.stopTimer) this.stopTimer();
    this.stopTimer = null;
  }

  next() {
    if (!this.locked) return;
    if (this.questionIndex < this.questions.length - 1) {
      this.questionIndex += 1;
      this.locked = false;
      this.onUpdate('question');
    } else {
      this.finishLevel();
    }
  }

  finishLevel() {
    this.stopClock();
    const levelData = this.progress.levels[this.currentLevel.key];
    levelData.completed = true;
    levelData.bestScore = Math.max(levelData.bestScore, this.score);
    const levelIndex = LEVELS.findIndex(level => level.key === this.currentLevel.key);
    this.progress.unlocked = Math.max(this.progress.unlocked, Math.min(4, levelIndex + 2));
    saveProgress(this.progress);
    this.onUpdate('result', {
      score: this.score, correct: this.correct, wrong: this.wrong,
      accuracy: Math.round((this.correct / this.questions.length) * 100)
    });
  }
}
