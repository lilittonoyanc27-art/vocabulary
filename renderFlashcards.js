import { allChapters, allRoleplays, conversationSets } from './curriculum.js';
import { icons } from './icons.js';
import { state, escapeHtml } from './state.js';

export function getFilteredFlashcardIds(allCards) {
  const filter = state.flashcards.deckFilter;
  let filtered = allCards;

  if (filter === 'guide') {
    filtered = allCards.filter((c) => c.sourceType === 'guide');
  } else if (filter === 'roleplays') {
    filtered = allCards.filter((c) => c.sourceType === 'roleplay');
  } else if (filter === 'conversations') {
    filtered = allCards.filter((c) => c.sourceType === 'conversation');
  } else if (filter !== 'all') {
    filtered = allCards.filter((c) => c.groupId === filter);
  }

  if (state.flashcards.onlyUnlearned) {
    filtered = filtered.filter((c) => !state.learnedIds.has(c.id));
  }

  return filtered.map((c) => c.id);
}

export function ensureFlashcardDeck(allCards, forceReset = false) {
  const validIds = getFilteredFlashcardIds(allCards);
  if (
    forceReset ||
    state.flashcards.deckIds.length === 0 ||
    state.flashcards.deckIds.some((id) => !validIds.includes(id))
  ) {
    state.flashcards.deckIds = [...validIds];
    state.flashcards.index = 0;
    state.flashcards.flipped = false;
  } else if (state.flashcards.index >= state.flashcards.deckIds.length) {
    state.flashcards.index = Math.max(0, state.flashcards.deckIds.length - 1);
  }
}

export function renderFlashcardsView(allCards, cardsById) {
  ensureFlashcardDeck(allCards, false);

  const deckIds = state.flashcards.deckIds;
  const total = deckIds.length;
  const currentId = total > 0 ? deckIds[state.flashcards.index] : null;
  const card = currentId ? cardsById.get(currentId) : null;
  const isEsFirst = state.direction === 'es-hy';
  const isLearned = card ? state.learnedIds.has(card.id) : false;

  const frontText = card ? (isEsFirst ? card.es : card.hy) : '';
  const backText = card ? (isEsFirst ? card.hy : card.es) : '';
  const frontExample = card && card.exampleEs ? (isEsFirst ? card.exampleEs : card.exampleHy) : '';
  const backExample = card && card.exampleHy ? (isEsFirst ? card.exampleHy : card.exampleEs) : '';

  const deckOptionsHtml = `
    <option value="all" ${state.flashcards.deckFilter === 'all' ? 'selected' : ''}>Todo el curso (${allCards.length})</option>
    <option value="guide" ${state.flashcards.deckFilter === 'guide' ? 'selected' : ''}>Guía · Temas 1–35</option>
    <option value="roleplays" ${state.flashcards.deckFilter === 'roleplays' ? 'selected' : ''}>Juegos de rol · 1–40</option>
    <option value="conversations" ${state.flashcards.deckFilter === 'conversations' ? 'selected' : ''}>Conversación y preguntas rápidas</option>
    <optgroup label="Guía (1–35)">
      ${allChapters
        .map(
          (ch) =>
            `<option value="${escapeHtml(ch.id)}" ${state.flashcards.deckFilter === ch.id ? 'selected' : ''}>${ch.number}. ${escapeHtml(
              ch.titleEs
            )}</option>`
        )
        .join('')}
    </optgroup>
    <optgroup label="Juegos de rol (1–40)">
      ${allRoleplays
        .map(
          (rp) =>
            `<option value="${escapeHtml(rp.id)}" ${state.flashcards.deckFilter === rp.id ? 'selected' : ''}>${rp.number}. ${escapeHtml(
              rp.titleEs
            )}</option>`
        )
        .join('')}
    </optgroup>
    <optgroup label="Conversación libre">
      ${conversationSets
        .map(
          (set) =>
            `<option value="${escapeHtml(set.id)}" ${state.flashcards.deckFilter === set.id ? 'selected' : ''}>${escapeHtml(
              set.titleEs
            )}</option>`
        )
        .join('')}
    </optgroup>
  `;

  return `
    <div class="max-w-3xl mx-auto">
      <div class="pb-6 mb-7 border-b border-stone-200">
        <h1 class="font-display text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight">
          Tarjetas de estudio
        </h1>
        <p class="mt-1.5 text-base text-stone-600">
          Haz clic en la tarjeta (o pulsa Espacio) para revelar la traducción al armenio.
        </p>

        <div class="mt-5 flex flex-col sm:flex-row sm:items-center gap-3">
          <select
            id="flashcard-deck-select"
            aria-label="Seleccionar tema"
            class="flex-1 min-w-0 px-4 py-2.5 text-base bg-white border border-stone-200 rounded-lg text-stone-800 hover:border-orange-300"
          >
            ${deckOptionsHtml}
          </select>

          <div class="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-fc-action="toggle-unlearned"
              class="px-3.5 py-2.5 text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                state.flashcards.onlyUnlearned
                  ? 'bg-orange-50 border-orange-300 text-orange-800'
                  : 'bg-white border-stone-200 text-stone-700 hover:bg-orange-50/40'
              }"
            >
              Solo pendientes
            </button>
            <button
              type="button"
              data-fc-action="shuffle"
              class="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-orange-50/40 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              ${icons.shuffle}
              <span>Mezclar</span>
            </button>
          </div>
        </div>
      </div>

      ${
        !card
          ? `
            <div class="bg-white border border-stone-200 rounded-xl p-10 text-center">
              <p class="text-xl font-semibold text-stone-900">Todas las tarjetas de este bloque están aprendidas.</p>
              <p class="mt-2 text-base text-stone-600">Desactiva el filtro «Solo pendientes» o selecciona otro tema para seguir practicando.</p>
              <button
                type="button"
                data-fc-action="show-all"
                class="mt-6 px-5 py-2.5 text-base font-medium rounded-lg bg-orange-600 text-white hover:bg-orange-700 transition-colors cursor-pointer"
              >
                Ver todas las tarjetas
              </button>
            </div>
          `
          : `
            <div class="flex items-center justify-between text-sm text-stone-500 mb-3">
              <span class="truncate pr-4">${escapeHtml(card.groupLabelEs)}</span>
              <span class="font-mono-num shrink-0 font-medium">${state.flashcards.index + 1} / ${total}</span>
            </div>

            <div class="w-full h-2 bg-stone-200 rounded-full overflow-hidden mb-6">
              <div
                class="h-full bg-orange-600 transition-all duration-200"
                style="width: ${Math.round(((state.flashcards.index + 1) / total) * 100)}%"
              ></div>
            </div>

            <div class="flashcard-scene">
              <div
                id="flashcard-surface"
                data-fc-action="flip"
                role="button"
                tabindex="0"
                aria-label="Girar tarjeta"
                class="flashcard-inner min-h-[320px] sm:min-h-[360px] cursor-pointer select-none ${
                  state.flashcards.flipped ? 'is-flipped' : ''
                }"
              >
                <!-- Front face -->
                <div class="flashcard-face absolute inset-0 bg-white border border-stone-200 rounded-2xl p-6 sm:p-9 flex flex-col justify-between">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-sm font-semibold text-orange-700">${isEsFirst ? 'Español' : 'Armenio'}${
                      card.speaker ? ` · ${escapeHtml(card.speaker)}` : card.subEs ? ` · ${escapeHtml(card.subEs)}` : ''
                    }</span>
                    <button
                      type="button"
                      data-no-toggle="true"
                      data-speak="${escapeHtml(card.speakEs || card.es)}"
                      class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 text-sm font-medium text-stone-600 hover:text-orange-700 hover:border-orange-300 hover:bg-orange-50 transition-colors cursor-pointer"
                    >
                      ${icons.speaker}
                      <span>Escuchar</span>
                    </button>
                  </div>

                  <div class="my-6 text-center">
                    <p class="font-display text-3xl sm:text-4xl font-semibold text-stone-900 leading-snug">
                      ${escapeHtml(frontText)}
                    </p>
                    ${
                      frontExample
                        ? `<p class="mt-3.5 text-base sm:text-lg text-stone-600">${escapeHtml(frontExample)}</p>`
                        : ''
                    }
                  </div>

                  <div class="text-center text-sm text-stone-400">
                    Haz clic para ver la traducción al ${isEsFirst ? 'armenio' : 'español'}
                  </div>
                </div>

                <!-- Back face -->
                <div class="flashcard-face flashcard-back absolute inset-0 bg-orange-50/85 border border-orange-300 rounded-2xl p-6 sm:p-9 flex flex-col justify-between">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-sm font-semibold text-orange-800">${isEsFirst ? 'Traducción al armenio' : 'Traducción al español'}</span>
                    <button
                      type="button"
                      data-no-toggle="true"
                      data-speak="${escapeHtml(card.speakEs || card.es)}"
                      class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-orange-200 bg-white text-sm font-medium text-orange-800 hover:bg-orange-50 transition-colors cursor-pointer"
                    >
                      ${icons.speaker}
                      <span>Escuchar español</span>
                    </button>
                  </div>

                  <div class="my-6 text-center">
                    <p class="text-2xl sm:text-3xl font-semibold text-stone-900 leading-snug">
                      ${escapeHtml(backText)}
                    </p>
                    ${
                      backExample
                        ? `<p class="mt-3.5 text-base sm:text-lg text-stone-700">${escapeHtml(backExample)}</p>`
                        : ''
                    }
                    <p class="mt-5 pt-3.5 border-t border-orange-200/80 text-sm sm:text-base text-stone-500">
                      ${escapeHtml(frontText)}
                    </p>
                  </div>

                  <div class="text-center text-sm text-orange-700">
                    Haz clic para volver al español
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                data-fc-action="prev"
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-stone-200 bg-white text-base font-medium text-stone-700 hover:bg-orange-50/40 transition-colors cursor-pointer"
              >
                ${icons.arrowLeft}
                <span>Anterior</span>
              </button>

              <div class="flex items-center gap-2">
                <button
                  type="button"
                  data-fc-action="mark-learned"
                  data-card-id="${escapeHtml(card.id)}"
                  class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-base font-medium transition-colors cursor-pointer ${
                    isLearned
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                      : 'bg-white border-stone-200 text-stone-700 hover:border-emerald-300 hover:text-emerald-800'
                  }"
                >
                  ${icons.check}
                  <span>${isLearned ? 'Aprendido' : 'Marcar aprendido'}</span>
                </button>
              </div>

              <button
                type="button"
                data-fc-action="next"
                class="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-orange-600 text-white text-base font-medium hover:bg-orange-700 transition-colors cursor-pointer"
              >
                <span>Siguiente</span>
                ${icons.arrowRight}
              </button>
            </div>
          `
      }
    </div>
  `;
}
