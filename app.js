// ClangBowl: Diffwars -- Game Logic with Firebase Realtime DB

// ============================================================
// FIREBASE
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyCqFRtX1Yh0Jt4_lmNfYFW0WhORexa6lpQ",
  authDomain: "clangbowl.firebaseapp.com",
  databaseURL: "https://clangbowl-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "clangbowl",
  storageBucket: "clangbowl.firebasestorage.app",
  messagingSenderId: "1092681529238",
  appId: "1:1092681529238:web:10556cb31a441484b44fb7"
};

let db = null;
let firebaseReady = false;

function initFirebase() {
  try {
    firebase.initializeApp(firebaseConfig);
    db = firebase.database();
    firebaseReady = true;
  } catch (e) {
    console.warn('Firebase init failed, running offline:', e);
  }
}

// ============================================================
// STATE
// ============================================================

const state = {
  currentRound: 0,
  userVotes: {},        // { settingId: chosenValue }
  liveResults: {},      // { settingId: { optionValue: count } }
  totalVotes: 0,
  activeListeners: []
};

const TEAM_COLORS = ['red', 'blue', 'green', 'gold'];
const BAR_COLORS = ['bar-red', 'bar-blue', 'bar-green', 'bar-gold'];

const TAGLINES = [
  "The whitespace wars end here.",
  "Tabs vs. Spaces was just the beginning.",
  "Only one indentation style will survive.",
  "Your code review comments have led to this.",
  "Braces have been broken. Alliances will form.",
  "In the arena, every space counts.",
  "No merge request can save you now.",
  "The linter shows no mercy.",
  "Format or be formatted.",
  "There can be only one .clang-format."
];

// ============================================================
// FIREBASE OPERATIONS
// ============================================================

function listenToTotalVotes() {
  if (!firebaseReady) return;
  db.ref('votes').on('value', snap => {
    const allVotes = snap.val() || {};
    let total = 0;
    Object.values(allVotes).forEach(setting => {
      Object.values(setting).forEach(count => { total += count; });
    });
    state.totalVotes = total;
    document.getElementById('total-votes-display').textContent = total.toLocaleString();
  });
}

function castVote(settingId, optionValue) {
  if (!firebaseReady) return Promise.resolve();
  const ref = db.ref(`votes/${settingId}/${optionValue}`);
  return ref.transaction(val => (val || 0) + 1);
}

function listenToSettingVotes(settingId, callback) {
  if (!firebaseReady) return;
  const ref = db.ref(`votes/${settingId}`);
  const handler = ref.on('value', snap => {
    const data = snap.val() || {};
    state.liveResults[settingId] = data;
    callback(data);
  });
  state.activeListeners.push({ ref, event: 'value', handler });
}

function detachListeners() {
  state.activeListeners.forEach(({ ref, event, handler }) => {
    ref.off(event, handler);
  });
  state.activeListeners = [];
}

// Fetch all votes once (for victory screen)
async function fetchAllVotes() {
  if (!firebaseReady) return;
  const snap = await db.ref('votes').once('value');
  const allVotes = snap.val() || {};
  SETTINGS.forEach(s => {
    state.liveResults[s.id] = allVotes[s.id] || {};
  });
}

// ============================================================
// LOCAL STORAGE
// ============================================================

const STORAGE_KEY = 'clangbowl_votes';

function saveVotes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.userVotes));
}

function loadVotes() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) state.userVotes = JSON.parse(saved);
  } catch (e) {
    state.userVotes = {};
  }
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEY);
  state.userVotes = {};
  state.liveResults = {};
  state.currentRound = 0;
}

// ============================================================
// SCREEN MANAGEMENT
// ============================================================

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const screen = document.getElementById(screenId);
  if (screen) screen.classList.add('active');
}

// ============================================================
// TAGLINE ROTATOR
// ============================================================

let taglineInterval = null;

function startTaglineRotator() {
  const el = document.querySelector('.rotating-tagline');
  if (!el) return;
  let idx = 0;
  el.textContent = TAGLINES[0];
  taglineInterval = setInterval(() => {
    idx = (idx + 1) % TAGLINES.length;
    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = TAGLINES[idx];
      el.style.opacity = '0.8';
    }, 400);
  }, 3000);
}

function stopTaglineRotator() {
  if (taglineInterval) clearInterval(taglineInterval);
}

// ============================================================
// ROUND TRACKER
// ============================================================

function renderRoundTracker() {
  const container = document.getElementById('round-tracker');
  if (!container) return;
  container.innerHTML = '';
  SETTINGS.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'tracker-dot';
    if (state.userVotes[SETTINGS[i].id]) {
      dot.classList.add('complete');
    } else if (i === state.currentRound) {
      dot.classList.add('current');
    }
    container.appendChild(dot);
  });
}

// ============================================================
// ROUND INTRO SPLASH
// ============================================================

function showRoundIntro(index, callback) {
  const setting = SETTINGS[index];
  document.getElementById('round-number-splash').textContent = `ROUND ${index + 1}`;
  document.getElementById('round-setting-splash').textContent = setting.name.toUpperCase();
  document.getElementById('round-battlecry').textContent = setting.battleCry;

  ['round-number-splash', 'round-setting-splash', 'round-battlecry'].forEach(id => {
    const el = document.getElementById(id);
    el.style.animation = 'none';
    el.offsetHeight;
    el.style.animation = '';
  });

  showScreen('screen-round-intro');

  const content = document.querySelector('.round-intro-content');
  content.classList.add('shake');
  setTimeout(() => content.classList.remove('shake'), 400);

  setTimeout(callback, 1200);
}

// ============================================================
// FIGHT SCREEN
// ============================================================

function renderFight(index) {
  const setting = SETTINGS[index];
  const alreadyVoted = !!state.userVotes[setting.id];

  document.getElementById('round-label').textContent = `ROUND ${index + 1} OF ${SETTINGS.length}`;
  document.getElementById('setting-name').textContent = setting.name.toUpperCase();
  renderRoundTracker();

  // Build fighter panels
  const arena = document.getElementById('fight-arena');
  arena.innerHTML = '';
  arena.classList.toggle('multi-fighter', setting.options.length > 2);

  setting.options.forEach((option, i) => {
    if (i > 0) {
      const vs = document.createElement('div');
      vs.className = 'vs-emblem';
      vs.innerHTML = '<span class="vs-text">VS</span>';
      arena.appendChild(vs);
    }

    const panel = document.createElement('div');
    const teamColor = TEAM_COLORS[i % TEAM_COLORS.length];
    panel.className = `fighter-panel ${teamColor}-team`;
    if (alreadyVoted) panel.classList.add('disabled');

    panel.innerHTML = `
      <div class="fighter-header">
        FIGHTER ${i + 1}
        <span class="fighter-name">${option.label}</span>
        <span class="fighter-value">${setting.id}: ${option.value}</span>
      </div>
      <div class="fighter-code">
        <pre><code class="language-cpp">${escapeHtml(option.code)}</code></pre>
      </div>
      <div class="fighter-action">
        <button class="btn-vote ${alreadyVoted && state.userVotes[setting.id] === option.value ? 'chosen' : ''}"
                data-setting="${setting.id}"
                data-value="${option.value}"
                ${alreadyVoted ? 'disabled' : ''}>
          ${alreadyVoted
            ? (state.userVotes[setting.id] === option.value ? 'LOCKED IN' : 'DEFEATED')
            : 'CHOOSE THIS FIGHTER'}
        </button>
      </div>
    `;

    if (alreadyVoted && state.userVotes[setting.id] !== option.value) {
      const stamp = document.createElement('div');
      stamp.className = 'defeated-stamp';
      stamp.textContent = 'DEFEATED';
      panel.appendChild(stamp);
    }

    arena.appendChild(panel);
  });

  // Syntax highlight
  arena.querySelectorAll('pre code').forEach(block => {
    hljs.highlightElement(block);
  });

  const resultsOverlay = document.getElementById('results-overlay');
  const footer = document.getElementById('fight-footer');

  if (alreadyVoted) {
    resultsOverlay.classList.remove('hidden');
    footer.classList.remove('hidden');
    renderResultsForSetting(setting);
    // Listen for live updates
    listenToSettingVotes(setting.id, () => updateResultBars(setting));
  } else {
    resultsOverlay.classList.add('hidden');
    footer.classList.add('hidden');
  }

  // Attach vote handlers
  if (!alreadyVoted) {
    arena.querySelectorAll('.btn-vote').forEach(btn => {
      btn.addEventListener('click', () => {
        onVote(setting.id, btn.dataset.value, index);
      });
    });
  }

  showScreen('screen-fight');
}

// ============================================================
// VOTING
// ============================================================

function onVote(settingId, value, roundIndex) {
  // Disable buttons immediately
  document.querySelectorAll('.btn-vote').forEach(btn => { btn.disabled = true; });

  // Record locally
  state.userVotes[settingId] = value;
  saveVotes();

  // Optimistic local update so bars render immediately
  if (!state.liveResults[settingId]) state.liveResults[settingId] = {};
  state.liveResults[settingId][value] = (state.liveResults[settingId][value] || 0) + 1;
  state.totalVotes++;

  // Send to Firebase (listener will overwrite with authoritative data)
  castVote(settingId, value);

  // K.O. flash
  showKO();

  setTimeout(() => {
    const setting = SETTINGS[roundIndex];

    // Mark buttons
    document.querySelectorAll('.btn-vote').forEach(btn => {
      if (btn.dataset.value === value) {
        btn.classList.add('chosen');
        btn.textContent = 'LOCKED IN';
      } else {
        btn.textContent = 'DEFEATED';
      }
    });

    // Defeated stamps
    document.querySelectorAll('.fighter-panel').forEach(panel => {
      const btn = panel.querySelector('.btn-vote');
      if (btn && btn.dataset.value !== value) {
        panel.classList.add('disabled');
        const stamp = document.createElement('div');
        stamp.className = 'defeated-stamp';
        stamp.textContent = 'DEFEATED';
        panel.appendChild(stamp);
      }
    });

    // Show results
    document.getElementById('results-overlay').classList.remove('hidden');
    renderResultsForSetting(setting);
    document.getElementById('fight-footer').classList.remove('hidden');
    renderRoundTracker();

    // Start listening for live updates
    listenToSettingVotes(settingId, () => updateResultBars(setting));
  }, 600);
}

function showKO() {
  const ko = document.getElementById('ko-flash');
  ko.classList.remove('hidden');
  ko.style.animation = 'none';
  ko.offsetHeight;
  ko.style.animation = '';
  setTimeout(() => ko.classList.add('hidden'), 800);
}

// ============================================================
// RESULTS BARS
// ============================================================

function renderResultsForSetting(setting) {
  const container = document.getElementById('results-bars');
  container.innerHTML = '';

  const votes = state.liveResults[setting.id] || {};
  const total = Object.values(votes).reduce((a, b) => a + b, 0) || 1;

  setting.options.forEach((option, i) => {
    const count = votes[option.value] || 0;
    const pct = Math.round((count / total) * 100);
    const barColor = BAR_COLORS[i % BAR_COLORS.length];

    const row = document.createElement('div');
    row.className = 'result-row';
    row.innerHTML = `
      <div class="result-label">${option.label}</div>
      <div class="result-bar-container">
        <div class="result-bar ${barColor}" data-option="${option.value}" style="width: 0%">
          <span class="result-percentage">POWER LEVEL: ${pct}%</span>
        </div>
      </div>
      <div class="result-votes">${count} vote${count !== 1 ? 's' : ''}</div>
    `;
    container.appendChild(row);

    // Animate bar - cap at 90% so even 100% doesn't look "full"
    setTimeout(() => {
      row.querySelector('.result-bar').style.width = `${Math.max(pct, 2)}%`;
    }, 50);
  });
}

function updateResultBars(setting) {
  const votes = state.liveResults[setting.id] || {};
  const total = Object.values(votes).reduce((a, b) => a + b, 0) || 1;

  setting.options.forEach(option => {
    const count = votes[option.value] || 0;
    const pct = Math.round((count / total) * 100);

    const bar = document.querySelector(`.result-bar[data-option="${option.value}"]`);
    if (bar) {
      bar.style.width = `${Math.max(pct * 0.9, 2)}%`;
      const pctEl = bar.querySelector('.result-percentage');
      if (pctEl) pctEl.textContent = `POWER LEVEL: ${pct}%`;
    }

    // Update vote counts
    const rows = document.querySelectorAll('.result-row');
    rows.forEach(row => {
      const label = row.querySelector('.result-label');
      if (label && label.textContent === option.label) {
        const votesEl = row.querySelector('.result-votes');
        if (votesEl) votesEl.textContent = `${count} vote${count !== 1 ? 's' : ''}`;
      }
    });
  });
}

// ============================================================
// VICTORY SCREEN
// ============================================================

async function showVictory() {
  await fetchAllVotes();
  renderChampionRoster();
  renderFormatFile();
  renderVictoryStats();
  showScreen('screen-victory');
}

function getWinners() {
  const winners = {};
  SETTINGS.forEach(setting => {
    const votes = state.liveResults[setting.id] || {};
    let maxCount = -1;
    let winner = setting.options[0].value;
    setting.options.forEach(option => {
      const count = votes[option.value] || 0;
      if (count > maxCount) {
        maxCount = count;
        winner = option.value;
      }
    });
    winners[setting.id] = winner;
  });
  return winners;
}

function renderChampionRoster() {
  const container = document.getElementById('champion-roster');
  container.innerHTML = '';
  const winners = getWinners();

  SETTINGS.forEach(setting => {
    const votes = state.liveResults[setting.id] || {};
    const total = Object.values(votes).reduce((a, b) => a + b, 0) || 1;
    const winnerValue = winners[setting.id];
    const winnerOption = setting.options.find(o => o.value === winnerValue) || setting.options[0];
    const winnerCount = votes[winnerValue] || 0;
    const winPct = Math.round((winnerCount / total) * 100);

    let verdict, verdictClass;
    if (winPct >= 80) { verdict = 'FLAWLESS VICTORY'; verdictClass = 'verdict-flawless'; }
    else if (winPct >= 65) { verdict = 'DOMINANT'; verdictClass = 'verdict-dominant'; }
    else if (winPct >= 55) { verdict = 'DECISIVE'; verdictClass = 'verdict-decisive'; }
    else { verdict = 'CLOSE CALL'; verdictClass = 'verdict-close'; }

    const card = document.createElement('div');
    card.className = 'champion-card';
    card.innerHTML = `
      <div class="champion-setting">${setting.name}</div>
      <div class="champion-value">${winnerOption.label} (${winnerValue})</div>
      <div class="champion-bar-bg">
        <div class="champion-bar-fill" style="width: ${winPct}%"></div>
      </div>
      <div class="champion-verdict ${verdictClass}">${verdict} - ${winPct}%</div>
    `;
    container.appendChild(card);
  });
}

function generateClangFormat() {
  const winners = getWinners();
  let yaml = '---\n';
  yaml += '# Generated by ClangBowl: Diffwars\n';
  yaml += '# The arena has spoken.\n';
  yaml += 'BasedOnStyle: LLVM\n';
  SETTINGS.forEach(setting => {
    yaml += `${setting.id}: ${winners[setting.id]}\n`;
  });
  return yaml;
}

function renderFormatFile() {
  document.getElementById('format-output').textContent = generateClangFormat();
}

function renderVictoryStats() {
  const container = document.getElementById('victory-stats');

  let mostControversial = SETTINGS[0].name;
  let closestMargin = 100;
  SETTINGS.forEach(setting => {
    const votes = state.liveResults[setting.id] || {};
    const total = Object.values(votes).reduce((a, b) => a + b, 0) || 1;
    const maxPct = Math.max(...setting.options.map(o => ((votes[o.value] || 0) / total) * 100));
    if (maxPct < closestMargin) {
      closestMargin = maxPct;
      mostControversial = setting.name;
    }
  });

  container.innerHTML = `
    <div class="stat-item">
      <span class="stat-value">${state.totalVotes.toLocaleString()}</span>
      <span class="stat-label">TOTAL VOTES</span>
    </div>
    <div class="stat-item">
      <span class="stat-value">${SETTINGS.length}</span>
      <span class="stat-label">BATTLES FOUGHT</span>
    </div>
    <div class="stat-item">
      <span class="stat-value">${mostControversial}</span>
      <span class="stat-label">MOST CONTROVERSIAL</span>
    </div>
  `;
}

function downloadFormatFile() {
  const content = generateClangFormat();
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '.clang-format';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ============================================================
// NAVIGATION
// ============================================================

function findNextUnvotedRound() {
  for (let i = 0; i < SETTINGS.length; i++) {
    if (!state.userVotes[SETTINGS[i].id]) return i;
  }
  return -1;
}

function goToNextRound() {
  detachListeners();
  state.currentRound++;
  const next = findNextUnvotedRound();
  if (next === -1) {
    showVictory();
    return;
  }
  state.currentRound = next;
  showRoundIntro(state.currentRound, () => renderFight(state.currentRound));
}

function startGame() {
  stopTaglineRotator();
  const next = findNextUnvotedRound();
  if (next === -1) {
    showVictory();
    return;
  }
  state.currentRound = next;
  showRoundIntro(state.currentRound, () => renderFight(state.currentRound));
}

function restartGame() {
  clearSession();
  detachListeners();
  showScreen('screen-title');
  startTaglineRotator();
}

// ============================================================
// UTILITIES
// ============================================================

function escapeHtml(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

// ============================================================
// INIT
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  loadVotes();
  initFirebase();
  startTaglineRotator();
  listenToTotalVotes();

  document.getElementById('btn-enter').addEventListener('click', startGame);
  document.getElementById('btn-results').addEventListener('click', () => { stopTaglineRotator(); showVictory(); });
  document.getElementById('btn-next').addEventListener('click', goToNextRound);
  document.getElementById('btn-download').addEventListener('click', downloadFormatFile);
  document.getElementById('btn-restart').addEventListener('click', restartGame);
});
