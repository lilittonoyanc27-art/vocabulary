import './index.css';
import {
  allChapters,
  allRoleplays,
  conversationSets,
  buildAllCards,
} from './curriculum.js';
import { icons } from './icons.js';
import { speakSpanish } from './speech.js';
import { state, persistState, escapeHtml } from './state.js';
import {
  renderGuideSidebar,
  renderGuideMain,
  getChapterCardIds,
} from './renderGuide.js';
import {
  renderRoleplaysSidebar,
  renderRoleplaysMain,
  getRoleplayCardIds,
} from './renderRoleplays.js';
import {
  renderConversationsSidebar,
  renderConversationsMain,
  getConvCardIds,
} from './renderConversations.js';
import {
  renderFlashcardsView,
  ensureFlashcardDeck,
} from './renderFlashcards.js';
import { renderSearchResults } from './renderSearch.js';

const allCards = buildAllCards();
const cardsById = new Map(allCards.map((c) => [c.id, c]));

const rootEl = document.getElementById('app');

function getSectionCardIds(sectionId) {
  const ch = allChapters.find((c) => c.id === sectionId);
  if (ch) return getChapterCardIds(ch);

  const rp = allRoleplays.find((r) => r.id === sectionId);
  if (rp) return getRoleplayCardIds(rp);

  const conv = conversationSets.find((s) => s.id === sectionId);
  if (conv) return getConvCardIds(conv);

  return [];
}

function renderSidebarContent() {
  if (state.activeTab === 'guide') return renderGuideSidebar();
  if (state.activeTab === 'roleplays') return renderRoleplaysSidebar();
  if (state.activeTab === 'conversations') return renderConversationsSidebar();
  return '';
}

function renderMainContent() {
  if (state.searchQuery.trim().length > 0) {
    return renderSearchResults(allCards);
  }
  if (state.activeTab === 'guide') return renderGuideMain();
  if (state.activeTab === 'roleplays') return renderRoleplaysMain();
  if (state.activeTab === 'conversations') return renderConversationsMain();
  return renderFlashcardsView(allCards, cardsById);
}

function renderApp() {
  const hasSidebar = state.activeTab !== 'flashcards';
  const totalCount = allCards.length;
  const learnedCount = state.learnedIds.size;
  const progressPct = totalCount > 0 ? Math.round((learnedCount / totalCount) * 100) : 0;

  const navItems = [
    { id: 'guide', label: 'Guía' },
    { id: 'roleplays', label: 'Juegos de rol' },
    { id: 'conversations', label: 'Conversación' },
    { id: 'flashcards', label: 'Tarjetas' },
  ];

  rootEl.innerHTML = `
    <div class="min-h-screen flex flex-col bg-stone-50 text-stone-900">
      <!-- Top Bar (3-zone contract) -->
      <header class="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-orange-200/80">
        <div class="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            data-nav-tab="guide"
            class="font-display text-xl font-bold tracking-tight text-orange-700 whitespace-nowrap shrink-0"
          >
            Ruta ES·HY
          </a>

          <nav class="hidden md:flex items-center gap-7 text-base font-medium text-stone-600" aria-label="Secciones principales">
            ${navItems
              .map(
                (item) => `
                  <button
                    type="button"
                    data-nav-tab="${item.id}"
                    class="py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      state.activeTab === item.id && !state.searchQuery.trim()
                        ? 'border-orange-600 text-stone-900 font-semibold'
                        : 'border-transparent hover:text-stone-900 hover:border-orange-300'
                    }"
                  >
                    ${item.label}
                  </button>
                `
              )
              .join('')}
          </nav>

          <div class="flex items-center shrink-0">
            <button
              type="button"
              data-start-practice="true"
              class="px-4 py-2 text-sm font-medium text-white bg-orange-600 rounded-lg hover:bg-orange-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Practicar tarjetas
            </button>
          </div>
        </div>
      </header>

      <!-- Workspace Toolbar -->
      <div class="bg-orange-50/50 border-b border-stone-200">
        <div class="max-w-[1440px] mx-auto px-4 sm:px-6 py-3.5 flex flex-col gap-3">
          <!-- Mobile nav row -->
          <div class="flex md:hidden items-center gap-1.5 overflow-x-auto pb-0.5">
            ${navItems
              .map(
                (item) => `
                  <button
                    type="button"
                    data-nav-tab="${item.id}"
                    class="px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      state.activeTab === item.id && !state.searchQuery.trim()
                        ? 'bg-orange-100 text-orange-950 font-semibold'
                        : 'text-stone-600 hover:bg-white'
                    }"
                  >
                    ${item.label}
                  </button>
                `
              )
              .join('')}
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2.5 flex-1 min-w-[220px] max-w-xl">
              ${
                hasSidebar
                  ? `<button
                      type="button"
                      data-toggle-sidebar="true"
                      class="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-orange-50 whitespace-nowrap shrink-0 cursor-pointer"
                      aria-label="Abrir lista de temas"
                    >
                      ${icons.menu}
                      <span>Temas</span>
                    </button>`
                  : ''
              }

              <div class="relative flex-1 min-w-0">
                <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400">
                  ${icons.search}
                </span>
                <input
                  id="global-search-input"
                  type="search"
                  value="${escapeHtml(state.searchQuery)}"
                  placeholder="Buscar en español o armenio (metro, taxi, calle)..."
                  class="w-full pl-10 pr-9 py-2.5 text-sm sm:text-base bg-white border border-stone-200 rounded-lg text-stone-900 placeholder:text-stone-400 focus:border-orange-500 transition-colors"
                />
                ${
                  state.searchQuery
                    ? `<button
                        type="button"
                        data-clear-search="true"
                        aria-label="Limpiar búsqueda"
                        class="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
                      >
                        ${icons.close}
                      </button>`
                    : ''
                }
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-4">
              <div class="inline-flex items-center gap-1 p-1 bg-white border border-stone-200 rounded-lg" role="group" aria-label="Dirección de traducción">
                <button
                  type="button"
                  data-direction="es-hy"
                  class="px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    state.direction === 'es-hy'
                      ? 'bg-orange-600 text-white'
                      : 'text-stone-600 hover:text-stone-900'
                  }"
                  title="Ver español y abrir traducción al armenio al hacer clic"
                >
                  ES → HY
                </button>
                <button
                  type="button"
                  data-direction="hy-es"
                  class="px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    state.direction === 'hy-es'
                      ? 'bg-orange-600 text-white'
                      : 'text-stone-600 hover:text-stone-900'
                  }"
                  title="Ver armenio y abrir traducción al español al hacer clic"
                >
                  HY → ES
                </button>
              </div>

              <div class="hidden sm:flex items-center gap-2 text-sm text-stone-600 whitespace-nowrap shrink-0">
                <span>Aprendido</span>
                <span aria-hidden="true">·</span>
                <span id="global-progress-text" class="font-mono-num font-semibold text-stone-900">${learnedCount} / ${totalCount} (${progressPct}%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Workspace -->
      <div class="flex-1 max-w-[1440px] w-full mx-auto flex relative">
        ${
          hasSidebar
            ? `
              <!-- Desktop Sidebar -->
              <aside class="hidden lg:block w-[324px] shrink-0 border-r border-stone-200 bg-white">
                <div class="sticky top-[64px] h-[calc(100vh-64px)] overflow-y-auto sidebar-scroll p-4">
                  ${renderSidebarContent()}
                </div>
              </aside>

              <!-- Mobile Sidebar Drawer -->
              ${
                state.sidebarOpen
                  ? `
                    <div class="fixed inset-0 z-40 lg:hidden flex">
                      <div data-close-sidebar="true" class="fixed inset-0 bg-stone-900/35 backdrop-blur-[1px]"></div>
                      <aside class="relative z-10 w-[310px] max-w-[85vw] bg-white h-full border-r border-stone-200 flex flex-col">
                        <div class="px-4 py-3.5 border-b border-stone-200 flex items-center justify-between">
                          <span class="text-base font-semibold text-stone-900">Índice</span>
                          <button
                            type="button"
                            data-close-sidebar="true"
                            aria-label="Cerrar menú"
                            class="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 cursor-pointer"
                          >
                            ${icons.close}
                          </button>
                        </div>
                        <div class="flex-1 overflow-y-auto p-3">
                          ${renderSidebarContent()}
                        </div>
                      </aside>
                    </div>
                  `
                  : ''
              }
            `
            : ''
        }

        <main id="main-content" class="flex-1 min-w-0 px-4 sm:px-8 py-6 sm:py-9">
          ${renderMainContent()}
        </main>
      </div>

      <!-- Quiet Footer -->
      <footer class="border-t border-stone-200 bg-white">
        <div class="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-sm text-stone-500">
          <span>Ruta ES·HY · Guía interactiva de español y armenio (Nivel A1–A2)</span>
          <span class="font-mono-num">35 temas · 40 juegos de rol · 25 preguntas</span>
        </div>
      </footer>
    </div>
  `;

  const searchInput = document.getElementById('global-search-input');
  if (searchInput && document.activeElement !== searchInput && state._restoreSearchFocus) {
    searchInput.focus();
    const len = searchInput.value.length;
    searchInput.setSelectionRange(len, len);
    state._restoreSearchFocus = false;
  }
}

function toggleCardInDom(cardEl, cardId) {
  const wasOpen = cardEl.getAttribute('aria-expanded') === 'true';
  const isNowOpen = !wasOpen;
  if (isNowOpen) {
    state.revealedIds.add(cardId);
  } else {
    state.revealedIds.delete(cardId);
  }

  cardEl.setAttribute('aria-expanded', isNowOpen ? 'true' : 'false');
  cardEl.classList.toggle('border-orange-300', isNowOpen);
  cardEl.classList.toggle('bg-orange-50/50', isNowOpen && cardEl.tagName === 'ARTICLE');
  cardEl.classList.toggle('bg-orange-50/55', isNowOpen && cardEl.tagName === 'DIV');
  if (!isNowOpen) {
    cardEl.classList.remove('bg-orange-50/50', 'bg-orange-50/55');
    cardEl.classList.add('border-stone-200');
  } else {
    cardEl.classList.remove('border-stone-200');
  }

  const revealBody = cardEl.querySelector(`[data-reveal-body="${CSS.escape(cardId)}"]`);
  if (revealBody) {
    revealBody.classList.toggle('is-open', isNowOpen);
  }

  const chevron = cardEl.querySelector(`[data-chevron="${CSS.escape(cardId)}"]`);
  if (chevron) {
    chevron.classList.toggle('rotate-180', isNowOpen);
    chevron.classList.toggle('text-orange-600', isNowOpen);
  }
}

function toggleLearned(cardId, btnEl) {
  const isNowLearned = !state.learnedIds.has(cardId);
  if (isNowLearned) {
    state.learnedIds.add(cardId);
  } else {
    state.learnedIds.delete(cardId);
  }
  persistState();

  if (btnEl) {
    btnEl.setAttribute('aria-pressed', isNowLearned ? 'true' : 'false');
    if (isNowLearned) {
      btnEl.classList.remove('border-transparent', 'text-stone-400', 'hover:text-stone-700', 'hover:bg-stone-100');
      btnEl.classList.add('bg-emerald-50', 'border-emerald-300', 'text-emerald-700');
    } else {
      btnEl.classList.remove('bg-emerald-50', 'border-emerald-300', 'text-emerald-700');
      btnEl.classList.add('border-transparent', 'text-stone-400', 'hover:text-stone-700', 'hover:bg-stone-100');
    }
  }

  const progressText = document.getElementById('global-progress-text');
  if (progressText) {
    const total = allCards.length;
    const learned = state.learnedIds.size;
    const pct = total > 0 ? Math.round((learned / total) * 100) : 0;
    progressText.textContent = `${learned} / ${total} (${pct}%)`;
  }
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Event delegation for all interactions
rootEl.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const speakBtn = target.closest('[data-speak]');
  if (speakBtn) {
    event.stopPropagation();
    const text = speakBtn.getAttribute('data-speak') || '';
    const lang = speakBtn.getAttribute('data-lang') || 'es-ES';
    speakSpanish(text, lang, speakBtn);
    return;
  }

  const learnBtn = target.closest('[data-learn-id]');
  if (learnBtn) {
    event.stopPropagation();
    const cardId = learnBtn.getAttribute('data-learn-id');
    if (cardId) toggleLearned(cardId, learnBtn);
    return;
  }

  const jumpBtn = target.closest('[data-jump-group]');
  if (jumpBtn) {
    event.stopPropagation();
    const type = jumpBtn.getAttribute('data-jump-type');
    const groupId = jumpBtn.getAttribute('data-jump-group');
    state.searchQuery = '';
    if (type === 'guide') {
      state.activeTab = 'guide';
      state.activeChapterId = groupId;
    } else if (type === 'roleplay') {
      state.activeTab = 'roleplays';
      state.activeRoleplayId = groupId;
    } else if (type === 'conversation') {
      state.activeTab = 'conversations';
      state.activeConvId = groupId;
    }
    persistState();
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const compassDirEl = target.closest('[data-compass-dir]');
  if (compassDirEl) {
    const dirKey = compassDirEl.getAttribute('data-compass-dir');
    state.selectedCompassDir = dirKey;
    const dirSpeakMap = {
      N: 'El norte',
      NE: 'El noreste',
      E: 'El este',
      SE: 'El sureste',
      S: 'El sur',
      SO: 'El suroeste',
      O: 'El oeste',
      NO: 'El noroeste',
    };
    if (dirSpeakMap[dirKey]) speakSpanish(dirSpeakMap[dirKey]);
    renderApp();
    return;
  }

  const navBtn = target.closest('[data-nav-tab]');
  if (navBtn) {
    event.preventDefault();
    const tab = navBtn.getAttribute('data-nav-tab');
    state.activeTab = tab;
    state.searchQuery = '';
    state.sidebarOpen = false;
    persistState();
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (target.closest('[data-start-practice]')) {
    state.activeTab = 'flashcards';
    state.searchQuery = '';
    state.sidebarOpen = false;
    persistState();
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const practiceBtn = target.closest('[data-practice-group]');
  if (practiceBtn) {
    const groupId = practiceBtn.getAttribute('data-practice-group');
    state.flashcards.deckFilter = groupId;
    state.flashcards.onlyUnlearned = false;
    ensureFlashcardDeck(allCards, true);
    state.activeTab = 'flashcards';
    state.searchQuery = '';
    persistState();
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const chapterBtn = target.closest('[data-select-chapter]');
  if (chapterBtn) {
    state.activeChapterId = chapterBtn.getAttribute('data-select-chapter');
    state.sidebarOpen = false;
    persistState();
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const rpBtn = target.closest('[data-select-roleplay]');
  if (rpBtn) {
    state.activeRoleplayId = rpBtn.getAttribute('data-select-roleplay');
    state.sidebarOpen = false;
    persistState();
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const convBtn = target.closest('[data-select-conv]');
  if (convBtn) {
    state.activeConvId = convBtn.getAttribute('data-select-conv');
    state.sidebarOpen = false;
    persistState();
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const dirBtn = target.closest('[data-direction]');
  if (dirBtn) {
    const dir = dirBtn.getAttribute('data-direction');
    if (dir && dir !== state.direction) {
      state.direction = dir;
      state.revealedIds.clear();
      state.flashcards.flipped = false;
      persistState();
      renderApp();
    }
    return;
  }

  const roleBtn = target.closest('[data-role-filter]');
  if (roleBtn) {
    state.roleFilter = roleBtn.getAttribute('data-role-filter') || 'all';
    renderApp();
    return;
  }

  const revealAllBtn = target.closest('[data-reveal-section]');
  if (revealAllBtn) {
    const sectionId = revealAllBtn.getAttribute('data-reveal-section');
    const action = revealAllBtn.getAttribute('data-reveal-action');
    const ids = getSectionCardIds(sectionId);
    if (action === 'show') {
      ids.forEach((id) => state.revealedIds.add(id));
    } else {
      ids.forEach((id) => state.revealedIds.delete(id));
    }
    renderApp();
    return;
  }

  if (target.closest('[data-clear-search]')) {
    state.searchQuery = '';
    renderApp();
    return;
  }

  if (target.closest('[data-toggle-sidebar]')) {
    state.sidebarOpen = !state.sidebarOpen;
    renderApp();
    return;
  }
  if (target.closest('[data-close-sidebar]')) {
    state.sidebarOpen = false;
    renderApp();
    return;
  }

  const fcActionEl = target.closest('[data-fc-action]');
  if (fcActionEl) {
    const action = fcActionEl.getAttribute('data-fc-action');
    if (action === 'flip') {
      if (target.closest('[data-no-toggle]')) return;
      state.flashcards.flipped = !state.flashcards.flipped;
      const surface = document.getElementById('flashcard-surface');
      if (surface) {
        surface.classList.toggle('is-flipped', state.flashcards.flipped);
      }
      return;
    }
    if (action === 'prev') {
      const len = state.flashcards.deckIds.length;
      if (len > 0) {
        state.flashcards.index = (state.flashcards.index - 1 + len) % len;
        state.flashcards.flipped = false;
        renderApp();
      }
      return;
    }
    if (action === 'next') {
      const len = state.flashcards.deckIds.length;
      if (len > 0) {
        state.flashcards.index = (state.flashcards.index + 1) % len;
        state.flashcards.flipped = false;
        renderApp();
      }
      return;
    }
    if (action === 'shuffle') {
      state.flashcards.deckIds = shuffleArray(state.flashcards.deckIds);
      state.flashcards.index = 0;
      state.flashcards.flipped = false;
      renderApp();
      return;
    }
    if (action === 'toggle-unlearned') {
      state.flashcards.onlyUnlearned = !state.flashcards.onlyUnlearned;
      ensureFlashcardDeck(allCards, true);
      renderApp();
      return;
    }
    if (action === 'show-all') {
      state.flashcards.onlyUnlearned = false;
      ensureFlashcardDeck(allCards, true);
      renderApp();
      return;
    }
    if (action === 'mark-learned') {
      const cardId = fcActionEl.getAttribute('data-card-id');
      if (cardId) {
        if (state.learnedIds.has(cardId)) {
          state.learnedIds.delete(cardId);
        } else {
          state.learnedIds.add(cardId);
        }
        persistState();
        if (state.flashcards.onlyUnlearned) {
          ensureFlashcardDeck(allCards, true);
        }
        renderApp();
      }
      return;
    }
  }

  const cardEl = target.closest('[data-toggle-card]');
  if (cardEl && !target.closest('[data-no-toggle]')) {
    const cardId = cardEl.getAttribute('data-toggle-card');
    if (cardId) {
      toggleCardInDom(cardEl, cardId);
    }
  }
});

rootEl.addEventListener('input', (event) => {
  const target = event.target;
  if (target instanceof HTMLInputElement && target.id === 'global-search-input') {
    state.searchQuery = target.value;
    state._restoreSearchFocus = true;
    renderApp();
  }
});

rootEl.addEventListener('change', (event) => {
  const target = event.target;
  if (target instanceof HTMLSelectElement && target.id === 'flashcard-deck-select') {
    state.flashcards.deckFilter = target.value;
    ensureFlashcardDeck(allCards, true);
    renderApp();
  }
});

document.addEventListener('keydown', (event) => {
  const active = document.activeElement;
  const isTyping =
    active instanceof HTMLInputElement ||
    active instanceof HTMLTextAreaElement ||
    active instanceof HTMLSelectElement;

  if (isTyping) return;

  if ((event.key === 'Enter' || event.key === ' ') && active instanceof Element) {
    const cardEl = active.closest('[data-toggle-card]');
    if (cardEl) {
      event.preventDefault();
      const cardId = cardEl.getAttribute('data-toggle-card');
      if (cardId) toggleCardInDom(cardEl, cardId);
      return;
    }
  }

  if (state.activeTab === 'flashcards' && !state.searchQuery.trim()) {
    const len = state.flashcards.deckIds.length;
    if (len === 0) return;

    if (event.key === ' ') {
      event.preventDefault();
      state.flashcards.flipped = !state.flashcards.flipped;
      const surface = document.getElementById('flashcard-surface');
      if (surface) surface.classList.toggle('is-flipped', state.flashcards.flipped);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      state.flashcards.index = (state.flashcards.index + 1) % len;
      state.flashcards.flipped = false;
      renderApp();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      state.flashcards.index = (state.flashcards.index - 1 + len) % len;
      state.flashcards.flipped = false;
      renderApp();
    } else if (event.key.toLowerCase() === 'a') {
      const currentId = state.flashcards.deckIds[state.flashcards.index];
      const card = cardsById.get(currentId);
      if (card) speakSpanish(card.speakEs || card.es);
    }
  }
});

renderApp();
