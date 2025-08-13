(function(){
  const scoreEl = document.getElementById('score');
  const clickBtn = document.getElementById('clickBtn');
  const resetBtn = document.getElementById('resetBtn');
  const saveToggle = document.getElementById('saveToggle');
  const STORAGE_KEY = 'clicker-score-v1';
  const SAVE_ON_KEY = 'clicker-save-enabled';

  // Load saved state
  const savedSave = localStorage.getItem(SAVE_ON_KEY);
  if (savedSave !== null) saveToggle.checked = savedSave === '1';

  let score = 0;
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && !Number.isNaN(+saved)) {
    score = Math.max(0, parseInt(saved, 10));
  }
  render();

  function render(){
    scoreEl.textContent = score.toLocaleString('fr-FR');
  }

  function persist(){
    if (saveToggle.checked) {
      localStorage.setItem(STORAGE_KEY, String(score));
    }
  }

  // Click handler
  function increment(){
    score++;
    render();
    persist();
    clickBtn.classList.remove('pulse');
    // restart the pulse animation
    void clickBtn.offsetWidth;
    clickBtn.classList.add('pulse');
  }

  clickBtn.addEventListener('click', increment);
  // Keyboard: Space / Enter while focused anywhere
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      increment();
    }
  });

  resetBtn.addEventListener('click', () => {
    score = 0;
    render();
    persist();
  });

  saveToggle.addEventListener('change', () => {
    localStorage.setItem(SAVE_ON_KEY, saveToggle.checked ? '1' : '0');
    if (!saveToggle.checked) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      persist();
    }
  });
})();