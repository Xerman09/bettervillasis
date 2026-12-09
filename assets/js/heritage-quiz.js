/**
 * BetterRosales.org — Rosales Heritage Quiz
 * Interactive 10-question civic & historical quiz grounded in verified Rosales,
 * Pangasinan municipal records, PSA 2020 census data, and local landmarks.
 */
(function () {
  'use strict';

  const STORAGE_BEST_KEY = 'betterrosales_quiz_best';

  const QUESTIONS = [
    {
      category: 'Founding & History',
      question: 'On what date was Rosales founded as an independent municipality by Royal Decree?',
      options: [
        'November 28, 1852',
        'June 13, 1853',
        'July 4, 1924',
        'January 15, 1898'
      ],
      correctIndex: 0,
      explanation: 'Rosales was established as an independent municipality on November 28, 1852 by Royal Decree, named in honor of Don Antonio Rosales.',
      source: 'Municipality of Rosales Historical Records'
    },
    {
      category: 'Provincial History',
      question: 'Before being formally annexed to the Province of Pangasinan in 1853, which province did Rosales originally belong to?',
      options: [
        'Tarlac',
        'Nueva Ecija',
        'La Union',
        'Zambales'
      ],
      correctIndex: 1,
      explanation: 'Originally part of Nueva Ecija, Rosales was transferred and formally annexed to Pangasinan in 1853 due to river trade and geographic proximity.',
      source: 'Provincial Annexation Records (1853)'
    },
    {
      category: 'Literature & Heritage',
      question: 'Which National Artist for Literature was born in Barrio Cabugawan, Rosales in 1924 and immortalized the town in "The Rosales Saga"?',
      options: [
        'Nick Joaquin',
        'F. Sionil José',
        'Carlos P. Romulo',
        'Virgilio S. Almario'
      ],
      correctIndex: 1,
      explanation: 'Francisco Sionil José (1924–2022), National Artist for Literature, drew on his childhood in Rosales for his five-novel epic "The Rosales Saga" (Po-on, Tree, My Brother My Executioner, The Pretenders, Mass).',
      source: 'NCCA / National Artist Registry'
    },
    {
      category: 'Landmarks & Culture',
      question: 'Which historic 1939 bridge spans the Agno River in Rosales and is also famous for charcoal-grilled tupig stalls nearby?',
      options: [
        'San Juanico Bridge',
        'Carmen Bridge',
        'Agno Viaduct',
        'Buntun Bridge'
      ],
      correctIndex: 1,
      explanation: 'Built in 1939 across the Agno River, Carmen Bridge connects Rosales to Villasis and Northern Luzon, while Barangay Carmen is widely known for freshly grilled tupig.',
      source: 'Rosales Cultural & Infrastructure Profile'
    },
    {
      category: 'Demographics & Geography',
      question: 'According to the 2020 PSA Census, how many barangays make up the 1st Class Municipality of Rosales?',
      options: [
        '25 barangays',
        '32 barangays',
        '37 barangays',
        '44 barangays'
      ],
      correctIndex: 2,
      explanation: 'Rosales comprises 37 barangays across 66.39 km², with a PSA 2020 Census population of 66,711 residents.',
      source: 'Philippine Statistics Authority (PSA 2020 Census)'
    },
    {
      category: 'Civic Landmarks',
      question: 'What is the historic name of the 1924 Rosales Municipal Hall located in Barangay Zone I (Poblacion)?',
      options: [
        'Casa Real',
        'The Presidencia',
        'Palacio de Rosales',
        'Ayuntamiento'
      ],
      correctIndex: 1,
      explanation: 'Constructed in 1924, The Presidencia serves as the historic Municipal Hall of Rosales in Poblacion and was restored during the administration of Mayor Ricardo V. Revita (2004–2013).',
      source: 'Municipality of Rosales Heritage Inventory'
    },
    {
      category: 'Feasts & Traditions',
      question: 'Who is the patron saint of Rosales whose annual town fiesta is celebrated every June 13?',
      options: [
        'St. Anthony of Padua',
        'San Isidro Labrador',
        'St. John the Baptist',
        'Our Lady of Manaoag'
      ],
      correctIndex: 0,
      explanation: 'Rosales celebrates its annual Patronal Fiesta every June 13 in honor of St. Anthony of Padua, the town’s titular patron.',
      source: 'Rosales Parish & Cultural Calendar'
    },
    {
      category: 'Modern Gateway',
      question: 'Which milestone opened in Barangay Carmen in 2008 as the first SM supermall in the Province of Pangasinan?',
      options: [
        'SM City Urdaneta Central',
        'SM City Rosales',
        'SM Center Dagupan',
        'SM City Tarlac'
      ],
      correctIndex: 1,
      explanation: 'SM City Rosales opened in Barangay Carmen in 2008 as Pangasinan’s first SM supermall, followed by the TPLEX Rosales/Carmen Interchange in 2013.',
      source: 'Rosales Economic Development Timeline'
    },
    {
      category: 'Local Governance',
      question: 'Who made history as the first female Municipal Mayor of Rosales (serving 2001–2004)?',
      options: [
        'Hon. Maria Julieta Yu',
        'Hon. Susan Casareno',
        'Hon. Liam Cezar',
        'Hon. Rosario Perez'
      ],
      correctIndex: 0,
      explanation: 'Hon. Maria Julieta Yu served from 2001 to 2004 as the first female Municipal Mayor of Rosales, Pangasinan.',
      source: 'Rosales Municipal Mayors Roster'
    },
    {
      category: 'Public Healthcare',
      question: 'Which Level III regional hospital operates in Barangay Carmay East, Rosales?',
      options: [
        'Region 1 Medical Center',
        'Conrado F. Estrella Regional Medical and Trauma Center (CFERMTC)',
        'Pangasinan Provincial Hospital',
        'Eastern Pangasinan District Hospital'
      ],
      correctIndex: 1,
      explanation: 'The Conrado F. Estrella Regional Medical and Trauma Center (CFERMTC) in Barangay Carmay East provides Level III tertiary and trauma care for Eastern Pangasinan and nearby provinces.',
      source: 'Department of Health / BetterRosales Emergency Directory'
    }
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getBestScore() {
    try {
      const raw = localStorage.getItem(STORAGE_BEST_KEY);
      if (!raw) return null;
      const num = parseInt(raw, 10);
      return Number.isFinite(num) ? num : null;
    } catch (_) {
      return null;
    }
  }

  function saveBestScore(score) {
    try {
      const prev = getBestScore();
      if (prev === null || score > prev) {
        localStorage.setItem(STORAGE_BEST_KEY, String(score));
        return true;
      }
    } catch (_) {
      // Ignore storage failures in private browsing
    }
    return false;
  }

  function getRank(score, total) {
    const ratio = total > 0 ? score / total : 0;
    if (ratio >= 0.9) {
      return {
        badge: 'Rosalian Heritage Master',
        icon: 'bi-award-fill',
        tone: 'gold',
        summary: 'Outstanding command of Rosales history, civic landmarks, and cultural heritage.'
      };
    }
    if (ratio >= 0.6) {
      return {
        badge: 'Town Historian',
        icon: 'bi-journal-bookmark-fill',
        tone: 'blue',
        summary: 'Solid knowledge of Rosales milestones, governance, and local traditions.'
      };
    }
    return {
      badge: 'Rosales Explorer',
      icon: 'bi-compass-fill',
      tone: 'slate',
      summary: 'Great start! Explore the About Rosales guide to uncover more municipal history.'
    };
  }

  function initHeritageQuiz() {
    const root = document.getElementById('rosales-heritage-quiz');
    if (!root) return;

    const state = {
      index: 0,
      score: 0,
      answered: false,
      selectedOption: null,
      history: []
    };

    function renderQuestion() {
      const q = QUESTIONS[state.index];
      const total = QUESTIONS.length;
      const pct = Math.round(((state.index + (state.answered ? 1 : 0)) / total) * 100);
      const best = getBestScore();

      const optionsHtml = q.options.map((opt, idx) => {
        const letter = String.fromCharCode(65 + idx);
        let cls = 'quiz-option-btn';
        let statusIcon = '';
        if (state.answered) {
          if (idx === q.correctIndex) {
            cls += ' is-correct';
            statusIcon = '<i class="bi bi-check-circle-fill quiz-opt-icon" aria-hidden="true"></i>';
          } else if (idx === state.selectedOption) {
            cls += ' is-wrong';
            statusIcon = '<i class="bi bi-x-circle-fill quiz-opt-icon" aria-hidden="true"></i>';
          } else {
            cls += ' is-muted';
          }
        }
        return (
          `<button type="button" class="${cls}" data-idx="${idx}" ${state.answered ? 'disabled' : ''}>` +
            `<span class="quiz-option-key">${letter}</span>` +
            `<span class="quiz-option-text">${escapeHtml(opt)}</span>` +
            statusIcon +
          `</button>`
        );
      }).join('');

      let feedbackHtml = '';
      if (state.answered) {
        const isCorrect = state.selectedOption === q.correctIndex;
        const isLast = state.index === total - 1;
        feedbackHtml = (
          `<div class="quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}" role="status" aria-live="polite">` +
            `<div class="quiz-feedback-head">` +
              `<i class="bi ${isCorrect ? 'bi-check-circle-fill' : 'bi-info-circle-fill'}" aria-hidden="true"></i>` +
              `<strong>${isCorrect ? 'Correct!' : 'Not quite — here is the verified fact:'}</strong>` +
            `</div>` +
            `<p class="quiz-feedback-body">${escapeHtml(q.explanation)}</p>` +
            `<div class="quiz-feedback-source"><i class="bi bi-shield-check" aria-hidden="true"></i> Source: ${escapeHtml(q.source)}</div>` +
            `<div class="quiz-feedback-actions">` +
              `<button type="button" class="quiz-next-btn" id="quiz-next-btn">` +
                `<span>${isLast ? 'See Final Score' : 'Next Question'}</span>` +
                `<i class="bi bi-arrow-right" aria-hidden="true"></i>` +
              `</button>` +
            `</div>` +
          `</div>`
        );
      }

      root.innerHTML = (
        `<div class="quiz-card">` +
          `<div class="quiz-meta-bar">` +
            `<span class="quiz-category-pill"><i class="bi bi-bookmark-star" aria-hidden="true"></i> ${escapeHtml(q.category)}</span>` +
            `<div class="quiz-stats-inline">` +
              `<span class="quiz-counter">Question <strong>${state.index + 1}</strong> of ${total}</span>` +
              `<span class="quiz-score-pill">Score: <strong>${state.score}</strong></span>` +
              (best !== null ? `<span class="quiz-best-pill" title="Personal best"><i class="bi bi-trophy-fill" aria-hidden="true"></i> Best: ${best}/${total}</span>` : '') +
            `</div>` +
          `</div>` +
          `<div class="quiz-progress-track" aria-hidden="true">` +
            `<div class="quiz-progress-fill" style="width:${pct}%"></div>` +
          `</div>` +
          `<h2 class="quiz-question-title">${escapeHtml(q.question)}</h2>` +
          `<div class="quiz-options-grid">${optionsHtml}</div>` +
          feedbackHtml +
        `</div>`
      );

      if (!state.answered) {
        root.querySelectorAll('.quiz-option-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = parseInt(btn.getAttribute('data-idx'), 10);
            state.selectedOption = idx;
            state.answered = true;
            const correct = idx === q.correctIndex;
            if (correct) state.score += 1;
            state.history.push({
              question: q.question,
              chosen: q.options[idx],
              correctAnswer: q.options[q.correctIndex],
              isCorrect: correct
            });
            renderQuestion();
            const nextBtn = document.getElementById('quiz-next-btn');
            if (nextBtn) nextBtn.focus();
          });
        });
      } else {
        const nextBtn = document.getElementById('quiz-next-btn');
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            if (state.index < total - 1) {
              state.index += 1;
              state.answered = false;
              state.selectedOption = null;
              renderQuestion();
            } else {
              renderSummary();
            }
          });
        }
      }
    }

    function renderSummary() {
      const total = QUESTIONS.length;
      const isNewBest = saveBestScore(state.score);
      const best = getBestScore();
      const rank = getRank(state.score, total);
      const pct = Math.round((state.score / total) * 100);

      const reviewRows = state.history.map((item, idx) => (
        `<li class="quiz-review-item ${item.isCorrect ? 'is-correct' : 'is-wrong'}">` +
          `<div class="quiz-review-icon">` +
            `<i class="bi ${item.isCorrect ? 'bi-check-circle-fill' : 'bi-x-circle-fill'}" aria-hidden="true"></i>` +
          `</div>` +
          `<div class="quiz-review-text">` +
            `<div class="quiz-review-q">${idx + 1}. ${escapeHtml(item.question)}</div>` +
            `<div class="quiz-review-a">` +
              (item.isCorrect
                ? `Answered: <strong>${escapeHtml(item.chosen)}</strong>`
                : `Your answer: <span class="quiz-wrong-label">${escapeHtml(item.chosen)}</span> &middot; Correct: <strong>${escapeHtml(item.correctAnswer)}</strong>`) +
            `</div>` +
          `</div>` +
        `</li>`
      )).join('');

      root.innerHTML = (
        `<div class="quiz-card quiz-summary-card">` +
          `<div class="quiz-rank-badge tone-${rank.tone}">` +
            `<i class="bi ${rank.icon}" aria-hidden="true"></i>` +
            `<span>${escapeHtml(rank.badge)}</span>` +
          `</div>` +
          `<h2 class="quiz-summary-title">You scored ${state.score} out of ${total} (${pct}%)</h2>` +
          `<p class="quiz-summary-subtitle">${escapeHtml(rank.summary)}</p>` +
          (isNewBest && state.score > 0
            ? `<div class="quiz-new-best"><i class="bi bi-stars" aria-hidden="true"></i> New Personal Best Saved!</div>`
            : (best !== null ? `<div class="quiz-best-note">Personal Best: <strong>${best}/${total}</strong></div>` : '')) +
          `<div class="quiz-summary-actions">` +
            `<button type="button" class="quiz-btn-cta" id="quiz-restart-btn">` +
              `<i class="bi bi-arrow-clockwise" aria-hidden="true"></i>` +
              `<span>Play Again</span>` +
            `</button>` +
            `<a href="../about/" class="quiz-secondary-link">` +
              `<i class="bi bi-book-half" aria-hidden="true"></i>` +
              `<span>Read About Rosales</span>` +
            `</a>` +
          `</div>` +
          `<details class="quiz-review-details">` +
            `<summary><i class="bi bi-list-check" aria-hidden="true"></i> Review Your Answers (${total})</summary>` +
            `<ol class="quiz-review-list">${reviewRows}</ol>` +
          `</details>` +
        `</div>`
      );

      const restartBtn = document.getElementById('quiz-restart-btn');
      if (restartBtn) {
        restartBtn.addEventListener('click', () => {
          state.index = 0;
          state.score = 0;
          state.answered = false;
          state.selectedOption = null;
          state.history = [];
          renderQuestion();
        });
      }
    }

    renderQuestion();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeritageQuiz);
  } else {
    initHeritageQuiz();
  }
})();
