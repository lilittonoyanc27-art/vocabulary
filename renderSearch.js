import { icons } from './icons.js';
import { state, escapeHtml } from './state.js';

export function renderSearchResults(allCards) {
  const query = state.searchQuery.trim().toLowerCase();
  const matches = allCards.filter((card) => {
    return (
      card.es.toLowerCase().includes(query) ||
      card.hy.toLowerCase().includes(query) ||
      (card.exampleEs && card.exampleEs.toLowerCase().includes(query)) ||
      (card.exampleHy && card.exampleHy.toLowerCase().includes(query)) ||
      card.groupLabelEs.toLowerCase().includes(query) ||
      card.groupLabelHy.toLowerCase().includes(query)
    );
  });

  const shown = matches.slice(0, 80);
  const isEsFirst = state.direction === 'es-hy';

  return `
    <div class="max-w-4xl mx-auto">
      <div class="pb-5 mb-6 border-b border-stone-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-semibold text-stone-900">
            Resultados para «${escapeHtml(state.searchQuery.trim())}»
          </h1>
          <p class="mt-1 text-sm sm:text-base text-stone-500 font-mono-num">
            ${matches.length} coincidencias${matches.length > 80 ? ' (mostrando las primeras 80)' : ''}
          </p>
        </div>
        <button
          type="button"
          data-clear-search="true"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-orange-50 cursor-pointer"
        >
          ${icons.close}
          <span>Limpiar búsqueda</span>
        </button>
      </div>

      ${
        shown.length === 0
          ? `
            <div class="bg-white border border-stone-200 rounded-xl p-10 text-center">
              <p class="text-lg font-medium text-stone-900">No se encontraron resultados.</p>
              <p class="mt-1.5 text-base text-stone-500">Prueba con otra palabra en español o armenio (ej.: metro, taxi, billete, calle).</p>
            </div>
          `
          : `
            <div class="space-y-3">
              ${shown
                .map((card) => {
                  const hyMatched =
                    card.hy.toLowerCase().includes(query) ||
                    (card.exampleHy && card.exampleHy.toLowerCase().includes(query));
                  const isOpen = state.revealedIds.has(card.id) || hyMatched;
                  const isLearned = state.learnedIds.has(card.id);
                  const front = isEsFirst ? card.es : card.hy;
                  const back = isEsFirst ? card.hy : card.es;
                  const backLabel = isEsFirst ? 'Armenio' : 'Español';

                  return `
                    <article
                      data-toggle-card="${escapeHtml(card.id)}"
                      role="button"
                      tabindex="0"
                      aria-expanded="${isOpen ? 'true' : 'false'}"
                      class="group bg-white border rounded-xl p-5 transition-colors cursor-pointer select-none ${
                        isOpen ? 'border-orange-300 bg-orange-50/50' : 'border-stone-200 hover:border-orange-200'
                      }"
                    >
                      <div class="flex items-start justify-between gap-3">
                        <div class="min-w-0 flex-1">
                          <div class="flex flex-wrap items-center gap-x-2 text-xs sm:text-sm text-stone-500 mb-1">
                            <span>${escapeHtml(card.groupLabelEs)}</span>
                            <span aria-hidden="true">·</span>
                            <button
                              type="button"
                              data-no-toggle="true"
                              data-jump-type="${card.sourceType}"
                              data-jump-group="${escapeHtml(card.groupId)}"
                              class="text-orange-700 font-medium hover:underline cursor-pointer"
                            >
                              Ir al tema
                            </button>
                          </div>
                          <p class="text-lg sm:text-xl font-semibold text-stone-900">${escapeHtml(front)}</p>
                          ${card.exampleEs && isEsFirst ? `<p class="text-base text-stone-600 mt-1">${escapeHtml(card.exampleEs)}</p>` : ''}
                        </div>
                        <div class="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            data-no-toggle="true"
                            data-speak="${escapeHtml(card.speakEs || card.es)}"
                            class="inline-flex items-center justify-center w-10 h-10 rounded-lg text-stone-500 hover:text-orange-700 hover:bg-orange-50 transition-colors cursor-pointer"
                            title="Escuchar pronunciación"
                          >
                            ${icons.speaker}
                          </button>
                          <button
                            type="button"
                            data-no-toggle="true"
                            data-learn-id="${escapeHtml(card.id)}"
                            class="inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors cursor-pointer ${
                              isLearned
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                                : 'border-transparent text-stone-400 hover:text-stone-700 hover:bg-stone-100'
                            }"
                            title="${isLearned ? 'Aprendido' : 'Marcar como aprendido'}"
                          >
                            ${icons.check}
                          </button>
                          <span
                            data-chevron="${escapeHtml(card.id)}"
                            class="inline-flex items-center justify-center w-8 h-10 text-stone-400 transition-transform duration-150 ${
                              isOpen ? 'rotate-180 text-orange-600' : ''
                            }"
                          >
                            ${icons.chevron}
                          </span>
                        </div>
                      </div>

                      <div data-reveal-body="${escapeHtml(card.id)}" class="translation-reveal ${isOpen ? 'is-open' : ''}">
                        <div>
                          <div class="mt-3.5 pt-3.5 border-t border-orange-200/80 flex items-baseline gap-3">
                            <span class="text-xs sm:text-sm font-medium text-orange-700 shrink-0">${backLabel}</span>
                            <span class="text-base sm:text-lg font-medium text-stone-800">${escapeHtml(back)}</span>
                          </div>
                          ${
                            card.exampleHy && isEsFirst
                              ? `<p class="mt-1.5 text-base text-stone-600">${escapeHtml(card.exampleHy)}</p>`
                              : ''
                          }
                        </div>
                      </div>
                    </article>
                  `;
                })
                .join('')}
            </div>
          `
      }
    </div>
  `;
}
