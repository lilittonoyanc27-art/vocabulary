import { conversationSets } from './curriculum.js';
import { icons } from './icons.js';
import { state, escapeHtml } from './state.js';

export function getConvCardIds(set) {
  const ids = [];
  set.items.forEach((_, idx) => {
    ids.push(`${set.id}-q-${idx + 1}`);
    ids.push(`${set.id}-a-${idx + 1}`);
    ids.push(`${set.id}-p-${idx + 1}`);
  });
  return ids;
}

function renderSubRevealCell(cardId, roleLabel, es, hy) {
  const isOpen = state.revealedIds.has(cardId);
  const isLearned = state.learnedIds.has(cardId);
  const isEsFirst = state.direction === 'es-hy';
  const front = isEsFirst ? es : hy;
  const back = isEsFirst ? hy : es;
  const backLabel = isEsFirst ? 'Armenio' : 'Español';

  return `
    <div
      data-toggle-card="${escapeHtml(cardId)}"
      role="button"
      tabindex="0"
      aria-expanded="${isOpen ? 'true' : 'false'}"
      class="group rounded-xl border p-4 transition-colors cursor-pointer select-none ${
        isOpen ? 'border-orange-300 bg-orange-50/55' : 'border-stone-200 bg-stone-50/60 hover:bg-orange-50/20 hover:border-orange-200'
      }"
    >
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0 flex-1">
          <div class="text-xs sm:text-sm font-medium text-stone-500 mb-1">${escapeHtml(roleLabel)}</div>
          <p class="text-base sm:text-lg font-semibold text-stone-900 leading-snug">${escapeHtml(front)}</p>
        </div>
        <div class="flex items-center gap-0.5 shrink-0" data-no-toggle="true">
          <button
            type="button"
            data-speak="${escapeHtml(es)}"
            class="inline-flex items-center justify-center w-9 h-9 rounded-md text-stone-400 hover:text-orange-700 hover:bg-orange-50 transition-colors cursor-pointer"
            title="Escuchar pronunciación"
          >
            ${icons.speaker}
          </button>
          <button
            type="button"
            data-learn-id="${escapeHtml(cardId)}"
            aria-pressed="${isLearned ? 'true' : 'false'}"
            class="inline-flex items-center justify-center w-9 h-9 rounded-md border transition-colors cursor-pointer ${
              isLearned
                ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                : 'border-transparent text-stone-400 hover:text-stone-700 hover:bg-stone-100'
            }"
            title="${isLearned ? 'Aprendido' : 'Marcar como aprendido'}"
          >
            ${icons.check}
          </button>
        </div>
      </div>

      <div data-reveal-body="${escapeHtml(cardId)}" class="translation-reveal ${isOpen ? 'is-open' : ''}">
        <div>
          <div class="mt-3 pt-3 border-t border-orange-200/80 flex items-baseline gap-2.5">
            <span class="text-xs sm:text-sm font-medium text-orange-700 shrink-0">${backLabel}</span>
            <span class="text-base text-stone-800 leading-relaxed">${escapeHtml(back)}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderConversationsSidebar() {
  return `
    <div class="space-y-2">
      <div class="px-3 mb-2">
        <div class="text-xs font-medium text-stone-500">Secciones · 25 preguntas</div>
      </div>
      ${conversationSets
        .map((set) => {
          const isActive = state.activeConvId === set.id;
          return `
            <button
              type="button"
              data-select-conv="${escapeHtml(set.id)}"
              class="w-full text-left px-3 py-3 rounded-lg transition-colors cursor-pointer ${
                isActive ? 'bg-orange-50 text-orange-950 font-semibold' : 'text-stone-700 hover:bg-stone-100'
              }"
            >
              <span class="block text-[15px] leading-snug">${escapeHtml(set.titleEs)}</span>
              <span class="block text-xs text-stone-500 mt-0.5">${set.items.length} preguntas y respuestas</span>
            </button>
          `;
        })
        .join('')}
    </div>
  `;
}

export function renderConversationsMain() {
  const set = conversationSets.find((s) => s.id === state.activeConvId) || conversationSets[0];
  const ids = getConvCardIds(set);
  const revealedCount = ids.filter((id) => state.revealedIds.has(id)).length;
  const allRevealed = ids.length > 0 && revealedCount === ids.length;

  return `
    <div class="max-w-4xl mx-auto">
      <div class="pb-6 mb-7 border-b border-stone-200">
        <div class="flex flex-wrap items-center gap-2 text-sm text-stone-500">
          <span>${escapeHtml(set.subtitleEs)}</span>
          <span aria-hidden="true">·</span>
          <span class="font-mono-num">${set.items.length} preguntas</span>
        </div>

        <h1 class="mt-2 font-display text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight">
          ${escapeHtml(set.titleEs)}
        </h1>

        <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p class="text-sm sm:text-base text-stone-600">
            Haz clic en cada pregunta o respuesta en español para ver su traducción al armenio.
          </p>
          <div class="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              data-reveal-section="${escapeHtml(set.id)}"
              data-reveal-action="${allRevealed ? 'hide' : 'show'}"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-orange-50 hover:border-orange-200 hover:text-stone-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              ${allRevealed ? icons.eyeOff : icons.eye}
              <span>${allRevealed ? 'Ocultar todo' : 'Mostrar todo'}</span>
            </button>
            <button
              type="button"
              data-practice-group="${escapeHtml(set.id)}"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg bg-orange-600 text-white hover:bg-orange-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Practicar preguntas</span>
            </button>
          </div>
        </div>
      </div>

      <div class="space-y-4">
        ${set.items
          .map((item, idx) => {
            const qId = `${set.id}-q-${idx + 1}`;
            const aId = `${set.id}-a-${idx + 1}`;
            const pId = `${set.id}-p-${idx + 1}`;

            return `
              <section class="bg-white border border-stone-200 rounded-xl p-5 space-y-3.5">
                <div class="flex items-center gap-2 text-xs sm:text-sm text-orange-700 font-mono-num font-medium">
                  <span>Pregunta ${String(idx + 1).padStart(2, '0')}</span>
                </div>
                ${renderSubRevealCell(qId, 'Pregunta', item.qEs, item.qHy)}
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  ${renderSubRevealCell(aId, 'Respuesta del alumno', item.aEs, item.aHy)}
                  ${renderSubRevealCell(pId, 'Respuesta de la profesora', item.pEs, item.pHy)}
                </div>
              </section>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}
