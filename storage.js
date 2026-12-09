const STORAGE_KEY = 'javascriptCodeQuestProgress_v1';
const emptyProgress = () => ({
  totalScore: 0,
  unlocked: 1,
  levels: {
    satu: { completed: false, bestScore: 0, answered: 0 },
    dua: { completed: false, bestScore: 0, answered: 0 },
    tiga: { completed: false, bestScore: 0, answered: 0 },
    empat: { completed: false, bestScore: 0, answered: 0 }
  }
});

export function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || !saved.levels) return emptyProgress();
    const fresh = emptyProgress();
    return { ...fresh, ...saved, levels: { ...fresh.levels, ...saved.levels } };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
  return emptyProgress();
}
