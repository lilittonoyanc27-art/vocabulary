import { allRoleplays, roleplayBooks } from './curriculum.js';
import { icons } from './icons.js';
import { state, escapeHtml } from './state.js';
import { renderDialogueLines } from './renderGuide.js';

export function getRoleplayCardIds(rp) {
  return rp.lines.map((_, idx) => `${rp.id}-l-${idx + 1}`);
}

export function renderRoleplaysSidebar() {
  return `
    <div class="space-y-6">
      ${roleplayBooks
        .map(
          (book, bIdx) => `
          <div>
            <div class="px-3 mb-2.5">
              <div class="text-xs font-medium text-stone-500">Bloque ${bIdx + 1} · ${book.level}</div>
              <div class="text-sm font-semibold text-stone-900 mt-0.5 leading-snug">${escapeHtml(book.titleEs)}</div>
            </div>
            <ul class="space-y-1">
              ${book.scenarios
                .map((rp) => {
                  const isActive = state.activeRoleplayId === rp.id;
                  const ids = getRoleplayCardIds(rp);
                  const learnedCount = ids.filter((id) => state.learnedIds.has(id)).length;
                  const isDone = ids.length > 0 && learnedCount === ids.length;

                  return `
                    <li>
                      <button
                        type="button"
                        data-select-roleplay="${escapeHtml(rp.id)}"
                        class="w-full text-left px-3 py-2.5 rounded-lg flex items-start gap-2.5 transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-orange-50 text-orange-950 font-semibold'
                            : 'text-stone-700 hover:bg-stone-100 hover:text-stone-900'
                        }"
                      >
                        <span class="font-mono-num text-xs mt-1 shrink-0 ${
                          isActive ? 'text-orange-700 font-semibold' : 'text-stone-400'
                        }">${String(rp.number).padStart(2, '0')}</span>
                        <span class="min-w-0 flex-1">
                          <span class="block text-[15px] leading-snug truncate">${escapeHtml(rp.titleEs)}</span>
                        </span>
                        ${
                          isDone
                            ? `<span class="text-emerald-600 mt-1 shrink-0">${icons.check}</span>`
                            : learnedCount > 0
                            ? `<span class="font-mono-num text-xs text-stone-400 mt-1 shrink-0">${learnedCount}/${ids.length}</span>`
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

export function renderRoleplaysMain() {
  const rpIndex = allRoleplays.findIndex((r) => r.id === state.activeRoleplayId);
  const rp = allRoleplays[rpIndex] || allRoleplays[0];
  const prevRp = rpIndex > 0 ? allRoleplays[rpIndex - 1] : null;
  const nextRp = rpIndex < allRoleplays.length - 1 ? allRoleplays[rpIndex + 1] : null;
  const parentBook = roleplayBooks.find((b) => b.scenarios.some((s) => s.id === rp.id));

  const cardIds = getRoleplayCardIds(rp);
  const revealedCount = cardIds.filter((id) => state.revealedIds.has(id)).length;
  const allRevealed = cardIds.length > 0 && revealedCount === cardIds.length;
  const learnedCount = cardIds.filter((id) => state.learnedIds.has(id)).length;

  return `
    <div class="max-w-4xl mx-auto">
      <div class="pb-6 mb-7 border-b border-stone-200">
        <div class="flex flex-wrap items-center gap-2 text-sm text-stone-500">
          <span>${escapeHtml(parentBook ? parentBook.titleEs : '')}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(parentBook ? parentBook.level : 'Nivel A1–A2')}</span>
          <span aria-hidden="true">·</span>
          <span class="font-mono-num">Escena ${rp.number} / ${allRoleplays.length}</span>
          <span aria-hidden="true">·</span>
          <span class="font-mono-num">Aprendido: ${learnedCount} / ${cardIds.length}</span>
        </div>

        <h1 class="mt-2 font-display text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight">
          ${rp.number}. ${escapeHtml(rp.titleEs)}
        </h1>
        ${
          rp.roles
            ? `<p class="mt-2 text-base font-medium text-orange-800">${escapeHtml(rp.roles)}</p>`
            : `<p class="mt-2 text-sm text-stone-500">Profesor/a · Alumno/a</p>`
        }

        <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div class="inline-flex items-center gap-1 p-1 bg-stone-100 rounded-lg" role="group" aria-label="Filtrar por papel">
            ${[
              { key: 'all', label: 'Todos' },
              { key: 'Profesora', label: 'Profesora' },
              { key: 'Alumno', label: 'Alumno' },
            ]
              .map(
                (tab) => `
                  <button
                    type="button"
                    data-role-filter="${tab.key}"
                    class="px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      state.roleFilter === tab.key
                        ? 'bg-white text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }"
                  >
                    ${tab.label}
                  </button>
                `
              )
              .join('')}
          </div>

          <div class="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              data-reveal-section="${escapeHtml(rp.id)}"
              data-reveal-action="${allRevealed ? 'hide' : 'show'}"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-orange-50 hover:border-orange-200 hover:text-stone-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              ${allRevealed ? icons.eyeOff : icons.eye}
              <span>${allRevealed ? 'Ocultar todo' : 'Mostrar todo'}</span>
            </button>
            <button
              type="button"
              data-practice-group="${escapeHtml(rp.id)}"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg bg-orange-600 text-white hover:bg-orange-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Practicar diálogo</span>
            </button>
          </div>
        </div>
      </div>

      <p class="mb-4 text-sm sm:text-base text-stone-600">
        ${
          state.direction === 'es-hy'
            ? 'Haz clic en cualquier línea en español para abrir la traducción al armenio.'
            : 'Haz clic en cualquier línea en armenio para ver la frase en español.'
        }
      </p>

      ${renderDialogueLines(rp.id, rp.lines, null, state.roleFilter)}

      <nav class="mt-10 pt-6 border-t border-stone-200 flex items-center justify-between gap-4" aria-label="Navegación de juegos de rol">
        ${
          prevRp
            ? `<button
                type="button"
                data-select-roleplay="${escapeHtml(prevRp.id)}"
                class="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-stone-200 bg-white text-sm sm:text-base font-medium text-stone-700 hover:border-orange-300 hover:text-stone-900 transition-colors cursor-pointer max-w-[48%]"
              >
                <span class="shrink-0">${icons.arrowLeft}</span>
                <span class="truncate">${prevRp.number}. ${escapeHtml(prevRp.titleEs)}</span>
              </button>`
            : '<div></div>'
        }
        ${
          nextRp
            ? `<button
                type="button"
                data-select-roleplay="${escapeHtml(nextRp.id)}"
                class="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-stone-200 bg-white text-sm sm:text-base font-medium text-stone-700 hover:border-orange-300 hover:text-stone-900 transition-colors cursor-pointer max-w-[48%]"
              >
                <span class="truncate">${nextRp.number}. ${escapeHtml(nextRp.titleEs)}</span>
                <span class="shrink-0">${icons.arrowRight}</span>
              </button>`
            : '<div></div>'
        }
      </nav>
    </div>
  `;
}
