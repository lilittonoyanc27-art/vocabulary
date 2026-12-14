import { allChapters, guideBooks } from './curriculum.js';
import { icons, renderRoadSignSvg, renderCompassSvg } from './icons.js';
import { state, escapeHtml } from './state.js';

function getDirectionTexts(esText, hyText) {
  const isEsFirst = state.direction === 'es-hy';
  return {
    front: isEsFirst ? esText : hyText,
    back: isEsFirst ? hyText : esText,
    backLabel: isEsFirst ? 'Armenio' : 'Español',
  };
}

function renderActionButtons(cardId, speakText, isLearned, lang = 'es-ES') {
  return `
    <div class="flex items-center gap-1 shrink-0" data-no-toggle="true">
      <button
        type="button"
        data-speak="${escapeHtml(speakText)}"
        data-lang="${lang}"
        class="inline-flex items-center justify-center w-10 h-10 rounded-lg text-stone-500 hover:text-orange-700 hover:bg-orange-50 transition-colors cursor-pointer"
        title="Escuchar pronunciación en español"
        aria-label="Escuchar pronunciación"
      >
        ${icons.speaker}
      </button>
      <button
        type="button"
        data-learn-id="${escapeHtml(cardId)}"
        aria-pressed="${isLearned ? 'true' : 'false'}"
        class="inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors cursor-pointer ${
          isLearned
            ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
            : 'border-transparent text-stone-400 hover:text-stone-700 hover:bg-stone-100'
        }"
        title="${isLearned ? 'Aprendido (clic para desmarcar)' : 'Marcar como aprendido'}"
        aria-label="${isLearned ? 'Desmarcar aprendido' : 'Marcar como aprendido'}"
      >
        ${icons.check}
      </button>
    </div>
  `;
}

function renderPairCard(cardId, es, hy) {
  const isOpen = state.revealedIds.has(cardId);
  const isLearned = state.learnedIds.has(cardId);
  const { front, back, backLabel } = getDirectionTexts(es, hy);

  return `
    <article
      data-toggle-card="${escapeHtml(cardId)}"
      role="button"
      tabindex="0"
      aria-expanded="${isOpen ? 'true' : 'false'}"
      class="group bg-white border rounded-xl p-4 sm:p-5 transition-colors cursor-pointer select-none ${
        isOpen ? 'border-orange-300 bg-orange-50/50' : 'border-stone-200 hover:border-orange-200 hover:bg-orange-50/20'
      }"
    >
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0 flex-1 pt-0.5">
          <span class="text-lg sm:text-xl font-semibold text-stone-900 leading-snug">${escapeHtml(front)}</span>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          ${renderActionButtons(cardId, es, isLearned)}
          <span
            data-chevron="${escapeHtml(cardId)}"
            class="inline-flex items-center justify-center w-8 h-10 text-stone-400 transition-transform duration-150 ${
              isOpen ? 'rotate-180 text-orange-600' : 'group-hover:text-stone-600'
            }"
          >
            ${icons.chevron}
          </span>
        </div>
      </div>

      <div data-reveal-body="${escapeHtml(cardId)}" class="translation-reveal ${isOpen ? 'is-open' : ''}">
        <div>
          <div class="mt-3.5 pt-3.5 border-t border-orange-200/80 flex items-baseline gap-3">
            <span class="text-xs sm:text-sm font-medium text-orange-700 shrink-0">${backLabel}</span>
            <span class="text-base sm:text-lg font-medium text-stone-800 leading-relaxed">${escapeHtml(back)}</span>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderImperativeBlock(chapterId, block, counterRef) {
  const isEsFirst = state.direction === 'es-hy';
  const rowsHtml = block.items
    .map((item) => {
      counterRef.idx += 1;
      const cardId = `${chapterId}-i-${counterRef.idx}`;
      const isOpen = state.revealedIds.has(cardId);
      const isLearned = state.learnedIds.has(cardId);
      const speakText = `${item.infinitivo}. ${item.tu}. ${item.usted}.`;

      return `
        <div
          data-toggle-card="${escapeHtml(cardId)}"
          role="button"
          tabindex="0"
          aria-expanded="${isOpen ? 'true' : 'false'}"
          class="group border-b last:border-b-0 border-stone-200 px-5 py-4 transition-colors cursor-pointer select-none ${
            isOpen ? 'bg-orange-50/55' : 'hover:bg-orange-50/25'
          }"
        >
          <div class="flex items-center justify-between gap-3">
            ${
              isEsFirst
                ? `
                  <div class="grid grid-cols-3 gap-2 sm:gap-4 flex-1 min-w-0 items-baseline">
                    <span class="font-semibold text-stone-900 text-base sm:text-lg">${escapeHtml(item.infinitivo)}</span>
                    <span class="text-stone-700 text-base sm:text-lg"><span class="text-xs text-stone-400 sm:hidden">Tú: </span>${escapeHtml(item.tu)}</span>
                    <span class="text-orange-700 font-semibold text-base sm:text-lg"><span class="text-xs text-stone-400 sm:hidden">Usted: </span>${escapeHtml(item.usted)}</span>
                  </div>
                `
                : `
                  <div class="flex-1 min-w-0">
                    <span class="font-semibold text-stone-900 text-lg">${escapeHtml(item.hy)}</span>
                  </div>
                `
            }
            <div class="flex items-center gap-1 shrink-0">
              ${renderActionButtons(cardId, speakText, isLearned)}
              <span
                data-chevron="${escapeHtml(cardId)}"
                class="inline-flex items-center justify-center w-8 h-10 text-stone-400 transition-transform duration-150 ${
                  isOpen ? 'rotate-180 text-orange-600' : ''
                }"
              >
                ${icons.chevron}
              </span>
            </div>
          </div>

          <div data-reveal-body="${escapeHtml(cardId)}" class="translation-reveal ${isOpen ? 'is-open' : ''}">
            <div>
              <div class="mt-3 pt-3 border-t border-orange-200/80 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                ${
                  isEsFirst
                    ? `<span class="text-sm font-medium text-orange-700">Armenio</span><span class="text-base sm:text-lg font-medium text-stone-800">${escapeHtml(item.hy)}</span>`
                    : `<span class="text-sm font-medium text-orange-700">Español</span>
                       <span class="text-base sm:text-lg font-semibold text-stone-900">${escapeHtml(item.infinitivo)}</span>
                       <span class="text-stone-300">·</span>
                       <span class="text-base text-stone-700">Tú: ${escapeHtml(item.tu)}</span>
                       <span class="text-stone-300">·</span>
                       <span class="text-base font-semibold text-orange-700">Usted: ${escapeHtml(item.usted)}</span>`
                }
              </div>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  return `
    <div class="mt-9">
      ${
        block.titleEs
          ? `<div class="mb-3.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <h3 class="text-xl sm:text-2xl font-semibold text-stone-900">${escapeHtml(block.titleEs)}</h3>
            </div>`
          : ''
      }
      <div class="bg-white border border-stone-200 rounded-xl overflow-hidden">
        ${
          isEsFirst
            ? `<div class="hidden sm:grid grid-cols-[1fr_1fr_1fr_124px] gap-4 px-5 py-3 bg-orange-50/60 border-b border-stone-200 text-sm font-medium text-stone-600">
                <span>Infinitivo</span>
                <span>Tú</span>
                <span>Usted</span>
                <span class="text-right">Acciones</span>
              </div>`
            : ''
        }
        ${rowsHtml}
      </div>
      ${
        block.note
          ? `<p class="mt-3.5 px-5 py-3.5 rounded-xl bg-orange-50/70 border border-orange-200/80 text-base text-stone-800 leading-relaxed">${escapeHtml(block.note)}</p>`
          : ''
      }
    </div>
  `;
}

function renderSignsBlock(chapterId, block, counterRef) {
  return `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      ${block.items
        .map((item) => {
          counterRef.idx += 1;
          const cardId = `${chapterId}-i-${counterRef.idx}`;
          const isOpen = state.revealedIds.has(cardId);
          const isLearned = state.learnedIds.has(cardId);
          const { front, back, backLabel } = getDirectionTexts(item.es, item.hy);

          return `
            <article
              data-toggle-card="${escapeHtml(cardId)}"
              role="button"
              tabindex="0"
              aria-expanded="${isOpen ? 'true' : 'false'}"
              class="group bg-white border rounded-xl p-5 flex flex-col justify-between transition-colors cursor-pointer select-none ${
                isOpen ? 'border-orange-300 bg-orange-50/50' : 'border-stone-200 hover:border-orange-200'
              }"
            >
              <div class="flex items-center gap-4">
                <div class="shrink-0">${renderRoadSignSvg(item.signType)}</div>
                <div class="min-w-0 flex-1">
                  <div class="font-semibold text-stone-900 text-lg leading-snug">${escapeHtml(front)}</div>
                  <div class="mt-2 flex items-center gap-1" data-no-toggle="true">
                    ${renderActionButtons(cardId, item.es, isLearned)}
                  </div>
                </div>
              </div>
              <div data-reveal-body="${escapeHtml(cardId)}" class="translation-reveal ${isOpen ? 'is-open' : ''}">
                <div>
                  <div class="mt-3.5 pt-3.5 border-t border-orange-200/80 flex items-baseline gap-2.5">
                    <span class="text-xs sm:text-sm font-medium text-orange-700 shrink-0">${backLabel}</span>
                    <span class="text-base font-medium text-stone-800">${escapeHtml(back)}</span>
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderVerbsOrPrepositionsBlock(chapterId, block, counterRef) {
  const isEsFirst = state.direction === 'es-hy';
  const isPrep = block.type === 'prepositions';

  return `
    <div class="space-y-3">
      ${block.items
        .map((item) => {
          counterRef.idx += 1;
          const cardId = `${chapterId}-i-${counterRef.idx}`;
          const isOpen = state.revealedIds.has(cardId);
          const isLearned = state.learnedIds.has(cardId);
          const speakText = `${item.es}. ${item.exampleEs}`;

          return `
            <article
              data-toggle-card="${escapeHtml(cardId)}"
              role="button"
              tabindex="0"
              aria-expanded="${isOpen ? 'true' : 'false'}"
              class="group bg-white border rounded-xl p-5 transition-colors cursor-pointer select-none ${
                isOpen ? 'border-orange-300 bg-orange-50/50' : 'border-stone-200 hover:border-orange-200'
              }"
            >
              <div class="flex items-start justify-between gap-3">
                <div class="flex-1 min-w-0">
                  ${
                    isEsFirst
                      ? `
                        <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span class="text-lg sm:text-xl font-semibold text-stone-900">${escapeHtml(item.es)}</span>
                          <span class="text-stone-300" aria-hidden="true">·</span>
                          <span class="text-base sm:text-lg text-stone-700">${escapeHtml(item.exampleEs)}</span>
                        </div>
                      `
                      : `
                        <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span class="text-lg sm:text-xl font-semibold text-stone-900">${escapeHtml(item.hy)}</span>
                          <span class="text-stone-300" aria-hidden="true">·</span>
                          <span class="text-base sm:text-lg text-stone-700">${escapeHtml(item.exampleHy)}</span>
                        </div>
                      `
                  }
                </div>
                <div class="flex items-center gap-1 shrink-0">
                  ${renderActionButtons(cardId, speakText, isLearned)}
                  <span
                    data-chevron="${escapeHtml(cardId)}"
                    class="inline-flex items-center justify-center w-8 h-10 text-stone-400 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-orange-600' : ''
                    }"
                  >
                    ${icons.chevron}
                  </span>
                </div>
              </div>

              <div data-reveal-body="${escapeHtml(cardId)}" class="translation-reveal ${isOpen ? 'is-open' : ''}">
                <div>
                  <div class="mt-3.5 pt-3.5 border-t border-orange-200/80 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <span class="text-xs sm:text-sm font-medium text-orange-700 block">${
                        isEsFirst ? (isPrep ? 'Uso (Armenio)' : 'Armenio') : 'Español'
                      }</span>
                      <span class="text-base sm:text-lg font-medium text-stone-900">${escapeHtml(
                        isEsFirst ? item.hy : item.es
                      )}</span>
                    </div>
                    <div>
                      <span class="text-xs sm:text-sm font-medium text-stone-500 block">${
                        isEsFirst ? 'Traducción del ejemplo' : 'Ejemplo'
                      }</span>
                      <span class="text-base sm:text-lg text-stone-800">${escapeHtml(
                        isEsFirst ? item.exampleHy : item.exampleEs
                      )}</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderRegionalBlock(chapterId, block, counterRef) {
  const isEsFirst = state.direction === 'es-hy';

  return `
    <div class="bg-white border border-stone-200 rounded-xl overflow-hidden">
      ${
        isEsFirst
          ? `<div class="hidden sm:grid grid-cols-[1fr_1fr_124px] gap-4 px-5 py-3 bg-orange-50/60 border-b border-stone-200 text-sm font-medium text-stone-600">
              <span>España</span>
              <span>Argentina</span>
              <span class="text-right">Acciones</span>
            </div>`
          : ''
      }
      ${block.items
        .map((item) => {
          counterRef.idx += 1;
          const cardId = `${chapterId}-i-${counterRef.idx}`;
          const isOpen = state.revealedIds.has(cardId);
          const isLearned = state.learnedIds.has(cardId);

          return `
            <div
              data-toggle-card="${escapeHtml(cardId)}"
              role="button"
              tabindex="0"
              aria-expanded="${isOpen ? 'true' : 'false'}"
              class="group border-b last:border-b-0 border-stone-200 px-5 py-4 transition-colors cursor-pointer select-none ${
                isOpen ? 'bg-orange-50/55' : 'hover:bg-orange-50/25'
              }"
            >
              <div class="flex items-center justify-between gap-3">
                ${
                  isEsFirst
                    ? `
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-4 flex-1 min-w-0">
                        <div class="flex items-center gap-2">
                          <span class="text-xs text-stone-400 sm:hidden">ES:</span>
                          <span class="font-semibold text-stone-900 text-lg">${escapeHtml(item.spain)}</span>
                        </div>
                        <div class="flex items-center gap-2">
                          <span class="text-xs text-stone-400 sm:hidden">AR:</span>
                          <span class="font-medium text-orange-700 text-lg">${escapeHtml(item.argentina)}</span>
                          <button
                            type="button"
                            data-no-toggle="true"
                            data-speak="${escapeHtml(item.argentina)}"
                            data-lang="es-AR"
                            class="inline-flex items-center justify-center w-8 h-8 rounded-md text-stone-400 hover:text-orange-700 hover:bg-orange-50 transition-colors cursor-pointer"
                            title="Escuchar variante de Argentina"
                          >
                            ${icons.speaker}
                          </button>
                        </div>
                      </div>
                    `
                    : `<div class="flex-1 min-w-0 font-semibold text-stone-900 text-lg">${escapeHtml(item.hy)}</div>`
                }
                <div class="flex items-center gap-1 shrink-0">
                  ${renderActionButtons(cardId, item.spain, isLearned, 'es-ES')}
                  <span
                    data-chevron="${escapeHtml(cardId)}"
                    class="inline-flex items-center justify-center w-8 h-10 text-stone-400 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-orange-600' : ''
                    }"
                  >
                    ${icons.chevron}
                  </span>
                </div>
              </div>

              <div data-reveal-body="${escapeHtml(cardId)}" class="translation-reveal ${isOpen ? 'is-open' : ''}">
                <div>
                  <div class="mt-3 pt-3 border-t border-orange-200/80 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    ${
                      isEsFirst
                        ? `<span class="text-sm font-medium text-orange-700">Armenio</span><span class="text-base sm:text-lg font-medium text-stone-800">${escapeHtml(item.hy)}</span>`
                        : `<span class="text-sm font-medium text-orange-700">España</span>
                           <span class="text-base sm:text-lg font-semibold text-stone-900">${escapeHtml(item.spain)}</span>
                           <span class="text-stone-300" aria-hidden="true">·</span>
                           <span class="text-sm font-medium text-orange-700">Argentina</span>
                           <span class="text-base sm:text-lg font-medium text-stone-800">${escapeHtml(item.argentina)}</span>`
                    }
                  </div>
                </div>
              </div>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderVerbComparisonBlock(chapterId, block, counterRef) {
  return `
    <div class="space-y-9">
      ${block.groups
        .map((group) => {
          let contentHtml = '';
          if (group.subgroups) {
            contentHtml = `
              <div class="space-y-6">
                ${group.subgroups
                  .map(
                    (sub) => `
                    <div>
                      <p class="mb-3 text-base text-stone-700">
                        <strong class="font-semibold text-stone-900">${escapeHtml(sub.verbEs)}</strong>
                        <span class="text-stone-400 mx-1.5">—</span>
                        <span>${escapeHtml(sub.noteHy)}</span>
                      </p>
                      <div class="grid grid-cols-1 gap-3">
                        ${sub.items
                          .map((item) => {
                            counterRef.idx += 1;
                            return renderPairCard(`${chapterId}-i-${counterRef.idx}`, item.es, item.hy);
                          })
                          .join('')}
                      </div>
                    </div>
                  `
                  )
                  .join('')}
              </div>
            `;
          } else if (group.items) {
            contentHtml = `
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                ${group.items
                  .map((item) => {
                    counterRef.idx += 1;
                    return renderPairCard(`${chapterId}-i-${counterRef.idx}`, item.es, item.hy);
                  })
                  .join('')}
              </div>
            `;
          }

          return `
            <section>
              <div class="mb-3.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <h3 class="text-xl sm:text-2xl font-semibold text-stone-900">${escapeHtml(group.titleEs)}</h3>
              </div>
              ${contentHtml}
            </section>
          `;
        })
        .join('')}
    </div>
  `;
}

export function renderDialogueLines(prefix, lines, counterRef = null, roleFilter = 'all') {
  return `
    <div class="space-y-3">
      ${lines
        .map((line, i) => {
          let cardId;
          if (counterRef) {
            counterRef.idx += 1;
            cardId = `${prefix}-i-${counterRef.idx}`;
          } else {
            cardId = `${prefix}-l-${i + 1}`;
          }

          const isOpen = state.revealedIds.has(cardId);
          const isLearned = state.learnedIds.has(cardId);
          const { front, back, backLabel } = getDirectionTexts(line.es, line.hy);
          const isRightSide =
            line.speaker === 'Alumno' ||
            line.speaker === 'Taxista' ||
            line.speaker === 'Conductor' ||
            line.speaker === 'Empleado' ||
            line.speaker === 'Persona' ||
            line.speaker === 'B';

          const dimmed = roleFilter !== 'all' && line.speaker !== roleFilter;

          return `
            <article
              data-toggle-card="${escapeHtml(cardId)}"
              role="button"
              tabindex="0"
              aria-expanded="${isOpen ? 'true' : 'false'}"
              class="group border rounded-xl p-5 transition-all cursor-pointer select-none ${
                isOpen
                  ? 'border-orange-300 bg-orange-50/50'
                  : isRightSide
                  ? 'bg-stone-50/90 border-stone-200 hover:border-orange-200'
                  : 'bg-white border-stone-200 hover:border-orange-200'
              } ${dimmed ? 'opacity-45' : ''}"
            >
              <div class="flex items-start justify-between gap-3">
                <div class="min-w-0 flex-1">
                  <div class="text-sm font-semibold ${
                    isRightSide ? 'text-stone-500' : 'text-orange-700'
                  } mb-1">${escapeHtml(line.speaker)}</div>
                  <p class="text-lg sm:text-xl font-medium text-stone-900 leading-relaxed">${escapeHtml(front)}</p>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                  ${renderActionButtons(cardId, line.es, isLearned)}
                  <span
                    data-chevron="${escapeHtml(cardId)}"
                    class="inline-flex items-center justify-center w-8 h-10 text-stone-400 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-orange-600' : ''
                    }"
                  >
                    ${icons.chevron}
                  </span>
                </div>
              </div>

              <div data-reveal-body="${escapeHtml(cardId)}" class="translation-reveal ${isOpen ? 'is-open' : ''}">
                <div>
                  <div class="mt-3.5 pt-3.5 border-t border-orange-200/80 flex items-baseline gap-3">
                    <span class="text-xs sm:text-sm font-medium text-orange-700 shrink-0">${backLabel}</span>
                    <span class="text-base sm:text-lg text-stone-800 leading-relaxed">${escapeHtml(back)}</span>
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}

export function getChapterCardIds(chapter) {
  const ids = [];
  let idx = 0;
  for (const block of chapter.blocks) {
    if (
      block.type === 'pairs' ||
      block.type === 'signs' ||
      block.type === 'imperativeVerbs' ||
      block.type === 'verbsWithExamples' ||
      block.type === 'prepositions' ||
      block.type === 'regional'
    ) {
      for (let i = 0; i < block.items.length; i += 1) {
        idx += 1;
        ids.push(`${chapter.id}-i-${idx}`);
      }
    } else if (block.type === 'verbComparison') {
      for (const group of block.groups) {
        if (group.subgroups) {
          for (const sub of group.subgroups) {
            for (let i = 0; i < sub.items.length; i += 1) {
              idx += 1;
              ids.push(`${chapter.id}-i-${idx}`);
            }
          }
        } else if (group.items) {
          for (let i = 0; i < group.items.length; i += 1) {
            idx += 1;
            ids.push(`${chapter.id}-i-${idx}`);
          }
        }
      }
    } else if (block.type === 'dialogue') {
      for (let i = 0; i < block.lines.length; i += 1) {
        idx += 1;
        ids.push(`${chapter.id}-i-${idx}`);
      }
    }
  }
  return ids;
}

export function renderGuideSidebar() {
  return `
    <div class="space-y-6">
      ${guideBooks
        .map(
          (book, bIdx) => `
          <div>
            <div class="px-3 mb-2.5">
              <div class="text-xs font-medium text-stone-500">Parte ${bIdx + 1} · ${book.chapters.length} temas</div>
              <div class="text-sm font-semibold text-stone-900 mt-0.5 leading-snug">${escapeHtml(book.titleEs)}</div>
            </div>
            <ul class="space-y-1">
              ${book.chapters
                .map((ch) => {
                  const isActive = state.activeChapterId === ch.id;
                  const chIds = getChapterCardIds(ch);
                  const learnedCount = chIds.filter((id) => state.learnedIds.has(id)).length;
                  const isDone = chIds.length > 0 && learnedCount === chIds.length;

                  return `
                    <li>
                      <button
                        type="button"
                        data-select-chapter="${escapeHtml(ch.id)}"
                        class="w-full text-left px-3 py-2.5 rounded-lg flex items-start gap-2.5 transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-orange-50 text-orange-950 font-semibold'
                            : 'text-stone-700 hover:bg-stone-100 hover:text-stone-900'
                        }"
                      >
                        <span class="font-mono-num text-xs mt-1 shrink-0 ${
                          isActive ? 'text-orange-700 font-semibold' : 'text-stone-400'
                        }">${String(ch.number).padStart(2, '0')}</span>
                        <span class="min-w-0 flex-1">
                          <span class="block text-[15px] leading-snug truncate">${escapeHtml(ch.titleEs)}</span>
                        </span>
                        ${
                          isDone
                            ? `<span class="text-emerald-600 mt-1 shrink-0" title="Completado">${icons.check}</span>`
                            : learnedCount > 0
                            ? `<span class="font-mono-num text-xs text-stone-400 mt-1 shrink-0">${learnedCount}/${chIds.length}</span>`
                            : ''
                        }
                      </button>
                    </li>
                  `;
                })
                .join('')}
            </ul>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

export function renderGuideMain() {
  const chapterIndex = allChapters.findIndex((c) => c.id === state.activeChapterId);
  const chapter = allChapters[chapterIndex] || allChapters[0];
  const prevChapter = chapterIndex > 0 ? allChapters[chapterIndex - 1] : null;
  const nextChapter = chapterIndex < allChapters.length - 1 ? allChapters[chapterIndex + 1] : null;
  const parentBook = guideBooks.find((b) => b.chapters.some((c) => c.id === chapter.id));

  const chapterCardIds = getChapterCardIds(chapter);
  const revealedCount = chapterCardIds.filter((id) => state.revealedIds.has(id)).length;
  const allRevealed = chapterCardIds.length > 0 && revealedCount === chapterCardIds.length;
  const learnedCount = chapterCardIds.filter((id) => state.learnedIds.has(id)).length;

  const counterRef = { idx: 0 };

  const blocksHtml = chapter.blocks
    .map((block, bIndex) => {
      const spacingClass = bIndex === 0 ? '' : 'mt-9';

      if (block.type === 'compass') {
        return `<div class="${spacingClass}">${renderCompassSvg(state.selectedCompassDir)}</div>`;
      }

      if (block.type === 'signs') {
        return `<div class="${spacingClass}">${renderSignsBlock(chapter.id, block, counterRef)}</div>`;
      }

      if (block.type === 'imperativeVerbs') {
        return renderImperativeBlock(chapter.id, block, counterRef);
      }

      if (block.type === 'verbsWithExamples' || block.type === 'prepositions') {
        return `<div class="${spacingClass}">${renderVerbsOrPrepositionsBlock(chapter.id, block, counterRef)}</div>`;
      }

      if (block.type === 'regional') {
        return `<div class="${spacingClass}">${renderRegionalBlock(chapter.id, block, counterRef)}</div>`;
      }

      if (block.type === 'verbComparison') {
        return `<div class="${spacingClass}">${renderVerbComparisonBlock(chapter.id, block, counterRef)}</div>`;
      }

      if (block.type === 'dialogue') {
        return `
          <section class="${spacingClass}">
            ${
              block.titleEs
                ? `<div class="mb-3.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <h3 class="text-xl sm:text-2xl font-semibold text-stone-900">${escapeHtml(block.titleEs)}</h3>
                  </div>`
                : ''
            }
            ${renderDialogueLines(chapter.id, block.lines, counterRef)}
          </section>
        `;
      }

      const useTwoCol = block.items.every((it) => it.es.length < 34);
      return `
        <section class="${spacingClass}">
          ${
            block.titleEs
              ? `<div class="mb-3.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h3 class="text-xl sm:text-2xl font-semibold text-stone-900">${escapeHtml(block.titleEs)}</h3>
                </div>`
              : ''
          }
          <div class="grid grid-cols-1 ${useTwoCol ? 'md:grid-cols-2' : ''} gap-3">
            ${block.items
              .map((item) => {
                counterRef.idx += 1;
                return renderPairCard(`${chapter.id}-i-${counterRef.idx}`, item.es, item.hy);
              })
              .join('')}
          </div>
          ${
            block.notes && block.notes.length
              ? `
                <div class="mt-4 p-5 rounded-xl bg-orange-50/70 border border-orange-200/80 space-y-2">
                  ${block.notes
                    .map(
                      (n) => `
                        <p class="text-base text-stone-800">
                          <strong class="font-semibold text-stone-900">${escapeHtml(n.es)}</strong>
                          <span class="text-stone-400 mx-1.5">—</span>
                          <span>${escapeHtml(n.hy)}</span>
                        </p>
                      `
                    )
                    .join('')}
                </div>
              `
              : ''
          }
        </section>
      `;
    })
    .join('');

  return `
    <div class="max-w-4xl mx-auto">
      <div class="pb-6 mb-7 border-b border-stone-200">
        <div class="flex flex-wrap items-center gap-2 text-sm text-stone-500">
          <span>${escapeHtml(parentBook ? parentBook.titleEs : '')}</span>
          <span aria-hidden="true">·</span>
          <span class="font-mono-num">Tema ${chapter.number} / ${allChapters.length}</span>
          <span aria-hidden="true">·</span>
          <span class="font-mono-num">Aprendido: ${learnedCount} / ${chapterCardIds.length}</span>
        </div>

        <h1 class="mt-2 font-display text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight">
          ${chapter.number}. ${escapeHtml(chapter.titleEs)}
        </h1>

        <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p class="text-sm sm:text-base text-stone-600">
            ${
              state.direction === 'es-hy'
                ? 'Haz clic en cualquier palabra o frase en español para abrir su traducción al armenio.'
                : 'Haz clic en cualquier expresión en armenio para ver su traducción al español.'
            }
          </p>
          <div class="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              data-reveal-section="${escapeHtml(chapter.id)}"
              data-reveal-action="${allRevealed ? 'hide' : 'show'}"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-orange-50 hover:border-orange-200 hover:text-stone-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              ${allRevealed ? icons.eyeOff : icons.eye}
              <span>${allRevealed ? 'Ocultar todo' : 'Mostrar todo'}</span>
            </button>
            <button
              type="button"
              data-practice-group="${escapeHtml(chapter.id)}"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg bg-orange-600 text-white hover:bg-orange-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Practicar tema</span>
            </button>
          </div>
        </div>
      </div>

      <div>${blocksHtml}</div>

      <nav class="mt-10 pt-6 border-t border-stone-200 flex items-center justify-between gap-4" aria-label="Navegación de temas">
        ${
          prevChapter
            ? `<button
                type="button"
                data-select-chapter="${escapeHtml(prevChapter.id)}"
                class="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-stone-200 bg-white text-sm sm:text-base font-medium text-stone-700 hover:border-orange-300 hover:text-stone-900 transition-colors cursor-pointer max-w-[48%]"
              >
                <span class="shrink-0">${icons.arrowLeft}</span>
                <span class="truncate">${prevChapter.number}. ${escapeHtml(prevChapter.titleEs)}</span>
              </button>`
            : '<div></div>'
        }
        ${
          nextChapter
            ? `<button
                type="button"
                data-select-chapter="${escapeHtml(nextChapter.id)}"
                class="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-stone-200 bg-white text-sm sm:text-base font-medium text-stone-700 hover:border-orange-300 hover:text-stone-900 transition-colors cursor-pointer max-w-[48%]"
              >
                <span class="truncate">${nextChapter.number}. ${escapeHtml(nextChapter.titleEs)}</span>
                <span class="shrink-0">${icons.arrowRight}</span>
              </button>`
            : '<div></div>'
        }
      </nav>
    </div>
  `;
}
