/**
 * BetterVillasis.org — Villasis Heritage Quiz
 * Interactive 10-question civic & historical quiz grounded in verified Villasis,
 * Pangasinan municipal records, PSA 2024 POPCEN data, and local landmarks.
 */
(function () {
  'use strict';

  const STORAGE_BEST_KEY = 'bettervillasis_quiz_best';

  const QUESTIONS = [
    {
      category: 'Origins & Etymology',
      question: 'Before it was renamed Villasis, what was the original name of the settlement (derived from "oyocan", meaning bees)?',
      options: [
        'Pandoyocan',
        'Cabugawan',
        'Binalatongan',
        'Lingayen Norte'
      ],
      correctIndex: 0,
      explanation: 'Villasis began as a forested barrio of Malasiqui called Pandoyocan, named after "oyocan" — the abundant swarms of bees that produced honey and beeswax in its forests.',
      source: 'Province of Pangasinan / LGU Villasis Historical Records'
    },
    {
      category: 'Founding & History',
      question: 'What founding date is officially commemorated by the Municipality of Villasis?',
      options: [
        'March 4, 1748',
        'November 28, 1852',
        'June 12, 1898',
        'July 4, 1946'
      ],
      correctIndex: 0,
      explanation: 'LGU Villasis commemorates March 4, 1748 as its founding date, with early town status in October 1759 and formal renaming to Villasis by decree on March 2, 1807.',
      source: 'LGU Villasis / Province of Pangasinan'
    },
    {
      category: 'Agricultural Identity',
      question: 'Because of its massive fresh vegetable production and trading hub, Villasis is popularly known as:',
      options: [
        'The Bangus Capital of the North',
        'The Vegetable Bowl of Pangasinan',
        'The Salt Capital of Luzon',
        'The Bamboo Craft Center'
      ],
      correctIndex: 1,
      explanation: 'Villasis is widely celebrated as the Vegetable Bowl (or Vegetable Basket) of Pangasinan, supplying fresh eggplant (talong) and pinakbet vegetables across Luzon.',
      source: 'Province of Pangasinan / LGU Villasis'
    },
    {
      category: 'Festivals & Culture',
      question: 'In what month and year was the signature Villasis Talong (Eggplant) Festival first launched?',
      options: [
        'January 2012',
        'May 2005',
        'June 2018',
        'October 1999'
      ],
      correctIndex: 0,
      explanation: 'The Talong Festival was launched in January 2012 alongside the opening of the Villasis Vegetable Trading Post ("Bagsakan"), featuring street dancing, Pinakbet sa Kawa, and Talong Bumbong.',
      source: 'LGU Villasis / Province of Pangasinan'
    },
    {
      category: 'Patron Saint & Fiesta',
      question: 'Who is the patron saint of Villasis, whose town fiesta is celebrated every January 17?',
      options: [
        'Saint Anthony the Abbot',
        'Saint Dominic de Guzman',
        'Saint John the Evangelist',
        'Our Lady of Manaoag'
      ],
      correctIndex: 0,
      explanation: 'Saint Anthony Abbot Parish Church in Zone I (Poblacion) honors Saint Anthony the Abbot, with the town fiesta celebrated annually every January 17.',
      source: 'LGU Villasis / ParishPH'
    },
    {
      category: 'Demographics (PSA 2024)',
      question: 'According to the 2024 PSA Census (POPCEN), what is the official population of Villasis, Pangasinan?',
      options: [
        '44,707',
        '58,210',
        '65,086',
        '75,830'
      ],
      correctIndex: 2,
      explanation: 'The Philippine Statistics Authority (PSA 2024 POPCEN) recorded 65,086 residents across 16,612 households in Villasis (up from 65,047 in the 2020 Census).',
      source: 'Philippine Statistics Authority (PSA 2024 POPCEN)'
    },
    {
      category: 'Political Subdivisions',
      question: 'How many official barangays make up the Municipality of Villasis (PSGC 0105547000)?',
      options: [
        '15 barangays',
        '21 barangays',
        '28 barangays',
        '37 barangays'
      ],
      correctIndex: 1,
      explanation: 'Villasis is composed of 21 official barangays: 6 Poblacion zones (Zones I–V and Piaz) and 15 rural barangays (Amamperez through Unzad).',
      source: 'PSA PSGC 0105547000 / DILG / COMELEC'
    },
    {
      category: 'Geography & Postal Code',
      question: 'What is the official Philippine Postal ZIP Code of Villasis, Pangasinan?',
      options: [
        '2427',
        '2428',
        '2441',
        '2400'
      ],
      correctIndex: 0,
      explanation: 'Villasis, Pangasinan uses Postal ZIP Code 2427 and belongs to the 5th Congressional District of Pangasinan.',
      source: 'PHLPost / PSA'
    },
    {
      category: 'Local Economy & Trade',
      question: 'What is the popular name of the major wholesale vegetable trading post located along MacArthur Highway in Villasis?',
      options: [
        'The Bagsakan',
        'The Presidencia',
        'The Carmen Strip',
        'The Pier Market'
      ],
      correctIndex: 0,
      explanation: 'The Villasis Vegetable Trading Post—popularly known as the "Bagsakan"—is regulated under the Updated Villasis Market Code of 2022 (Mun. Ord. 168-050922).',
      source: 'LGU Villasis / Mun. Ord. 168-050922'
    },
    {
      category: 'Eco-Tourism & Landmarks',
      question: 'Which Villasis barangay is home to Reotutar\'s Garden and Resort and the Minuyungan Butterfly Sanctuary?',
      options: [
        'Brgy. Lipay',
        'Brgy. Unzad',
        'Brgy. Tombod',
        'Brgy. La Paz'
      ],
      correctIndex: 0,
      explanation: 'Barangay Lipay hosts Reotutar\'s Garden and Resort and the 2,000 sq. m. Minuyungan Butterfly Sanctuary, home to around 20 butterfly species.',
      source: 'I Love Pangasinan / Local Tourism Directory'
    }
  ];

  let currentIndex = 0;
  let score = 0;
  let answered = false;

  function getBestScore() {
    try {
      const val = parseInt(localStorage.getItem(STORAGE_BEST_KEY) || '0', 10);
      return Number.isNaN(val) ? 0 : val;
    } catch {
      return 0;
    }
  }

  function saveBestScore(val) {
    try {
      if (val > getBestScore()) {
        localStorage.setItem(STORAGE_BEST_KEY, String(val));
      }
    } catch {
      /* ignore */
    }
  }

  function getRank(s, total) {
    const pct = (s / total) * 100;
    if (pct === 100) return { title: 'True Villasis Historian', badge: 'Perfect Score', icon: 'bi-trophy-fill' };
    if (pct >= 80) return { title: 'Proud Villasian', badge: 'Heritage Expert', icon: 'bi-award-fill' };
    if (pct >= 60) return { title: 'Town Explorer', badge: 'Civic Learner', icon: 'bi-compass-fill' };
    return { title: 'Curious Visitor', badge: 'Keep Exploring', icon: 'bi-book-fill' };
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderQuestion(root) {
    const q = QUESTIONS[currentIndex];
    const total = QUESTIONS.length;
    const pct = Math.round(((currentIndex) / total) * 100);
    answered = false;

    root.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-top-meta">
          <span class="quiz-category-pill"><i class="bi bi-bookmark-star-fill" aria-hidden="true"></i> ${escapeHtml(q.category)}</span>
          <span class="quiz-progress-text">Question ${currentIndex + 1} of ${total}</span>
        </div>
        <div class="quiz-progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
          <div class="quiz-progress-fill" style="width:${pct}%"></div>
        </div>
        <h2 class="quiz-question">${escapeHtml(q.question)}</h2>
        <div class="quiz-options" role="radiogroup" aria-label="Answer choices">
          ${q.options
            .map(
              (opt, idx) => `
            <button type="button" class="quiz-option-btn" data-opt-idx="${idx}">
              <span class="quiz-opt-letter">${String.fromCharCode(65 + idx)}</span>
              <span class="quiz-opt-text">${escapeHtml(opt)}</span>
            </button>`
            )
            .join('')}
        </div>
        <div class="quiz-feedback" id="quiz-feedback" hidden></div>
        <div class="quiz-footer-bar">
          <span class="quiz-score-live">Score: <strong>${score}</strong> / ${total}</span>
          <button type="button" class="btn btn-primary" id="quiz-next-btn" hidden>
            ${currentIndex + 1 < total ? 'Next Question <i class="bi bi-arrow-right" aria-hidden="true"></i>' : 'View Results <i class="bi bi-trophy" aria-hidden="true"></i>'}
          </button>
        </div>
      </div>
    `;

    const optBtns = root.querySelectorAll('.quiz-option-btn');
    const feedbackEl = root.querySelector('#quiz-feedback');
    const nextBtn = root.querySelector('#quiz-next-btn');

    optBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const chosen = parseInt(btn.dataset.optIdx, 10);
        const isCorrect = chosen === q.correctIndex;
        if (isCorrect) score++;

        optBtns.forEach((b, i) => {
          b.disabled = true;
          if (i === q.correctIndex) b.classList.add('is-correct');
          else if (i === chosen && !isCorrect) b.classList.add('is-wrong');
        });

        feedbackEl.hidden = false;
        feedbackEl.className = `quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`;
        feedbackEl.innerHTML = `
          <div class="quiz-fb-head">
            <i class="bi ${isCorrect ? 'bi-check-circle-fill' : 'bi-x-circle-fill'}" aria-hidden="true"></i>
            <strong>${isCorrect ? 'Correct!' : 'Not quite right.'}</strong>
          </div>
          <p>${escapeHtml(q.explanation)}</p>
          <span class="quiz-fb-source"><i class="bi bi-patch-check-fill" aria-hidden="true"></i> Source: ${escapeHtml(q.source)}</span>
        `;

        const liveScore = root.querySelector('.quiz-score-live strong');
        if (liveScore) liveScore.textContent = String(score);
        nextBtn.hidden = false;
        nextBtn.focus();
      });
    });

    nextBtn.addEventListener('click', () => {
      currentIndex++;
      if (currentIndex < QUESTIONS.length) {
        renderQuestion(root);
      } else {
        saveBestScore(score);
        renderResults(root);
      }
    });
  }

  function renderResults(root) {
    const total = QUESTIONS.length;
    const rank = getRank(score, total);
    const best = getBestScore();

    root.innerHTML = `
      <div class="quiz-card quiz-result-card">
        <div class="quiz-result-icon"><i class="bi ${rank.icon}" aria-hidden="true"></i></div>
        <span class="quiz-rank-badge">${escapeHtml(rank.badge)}</span>
        <h2 class="quiz-result-title">${escapeHtml(rank.title)}</h2>
        <p class="quiz-result-score">You scored <strong>${score} out of ${total}</strong> (${Math.round((score / total) * 100)}%)</p>
        <p class="quiz-result-best">Personal Best: <strong>${best} / ${total}</strong></p>
        <div class="quiz-result-actions">
          <button type="button" class="btn btn-primary" id="quiz-retry-btn">
            <i class="bi bi-arrow-clockwise" aria-hidden="true"></i> Play Again
          </button>
          <a href="../about/" class="btn btn-secondary">Read About Villasis</a>
          <a href="../tourism/" class="btn btn-secondary">Explore Villasis Tourism</a>
        </div>
      </div>
    `;

    const retryBtn = root.querySelector('#quiz-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        currentIndex = 0;
        score = 0;
        renderQuestion(root);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('heritage-quiz-app') || document.getElementById('quiz-container');
    if (root) renderQuestion(root);
  });
})();
