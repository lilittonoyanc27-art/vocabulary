export const icons = {
  speaker: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  chevron: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
  check: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  arrowLeft: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
  arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  shuffle: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"/><line x1="4" x2="21" y1="20" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" x2="21" y1="15" y2="21"/><line x1="4" x2="9" y1="4" y2="9"/></svg>`,
  eye: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>`,
  rotate: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`,
};

export function renderRoadSignSvg(signType) {
  switch (signType) {
    case 'stop':
      return `<svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true">
        <polygon points="20,4 44,4 60,20 60,44 44,60 20,60 4,44 4,20" fill="#DC2626" stroke="#FFFFFF" stroke-width="3"/>
        <polygon points="21,6.5 43,6.5 57.5,21 57.5,43 43,57.5 21,57.5 6.5,43 6.5,21" fill="none" stroke="#FFFFFF" stroke-width="1.5"/>
        <text x="32" y="37" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="14" letter-spacing="0.5">STOP</text>
      </svg>`;
    case 'no-entry':
      return `<svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="#DC2626"/>
        <rect x="13" y="26" width="38" height="12" rx="2" fill="#FFFFFF"/>
      </svg>`;
    case 'speed-limit':
      return `<svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="26" fill="#FFFFFF" stroke="#DC2626" stroke-width="6"/>
        <text x="32" y="39" text-anchor="middle" fill="#0F172A" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="20">50</text>
      </svg>`;
    case 'parking':
      return `<svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true">
        <rect x="6" y="6" width="52" height="52" rx="8" fill="#0369A1"/>
        <rect x="10" y="10" width="44" height="44" rx="5" fill="none" stroke="#FFFFFF" stroke-width="2"/>
        <text x="32" y="43" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="30">P</text>
      </svg>`;
    case 'yield':
      return `<svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true">
        <polygon points="8,12 56,12 32,56" fill="#FFFFFF" stroke="#DC2626" stroke-width="6" stroke-linejoin="round"/>
      </svg>`;
    case 'no-parking':
      return `<svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="26" fill="#0369A1" stroke="#DC2626" stroke-width="6"/>
        <line x1="15" y1="15" x2="49" y2="49" stroke="#DC2626" stroke-width="6" stroke-linecap="round"/>
      </svg>`;
    default:
      return '';
  }
}

export function renderCompassSvg(selectedDir) {
  const dirs = [
    { key: 'N', es: 'El norte', hy: 'Հյուսիս', x: 110, y: 24 },
    { key: 'NE', es: 'El noreste', hy: 'Հյուսիս-արևելք', x: 174, y: 48 },
    { key: 'E', es: 'El este', hy: 'Արևելք', x: 196, y: 114 },
    { key: 'SE', es: 'El sureste', hy: 'Հարավ-արևելք', x: 174, y: 178 },
    { key: 'S', es: 'El sur', hy: 'Հարավ', x: 110, y: 204 },
    { key: 'SO', es: 'El suroeste', hy: 'Հարավ-արևմուտք', x: 46, y: 178 },
    { key: 'O', es: 'El oeste', hy: 'Արևմուտք', x: 24, y: 114 },
    { key: 'NO', es: 'El noroeste', hy: 'Հյուսիս-արևմուտք', x: 46, y: 48 },
  ];

  const active = dirs.find((d) => d.key === selectedDir) || null;

  return `
    <div class="bg-white border border-stone-200 rounded-xl p-6 flex flex-col sm:flex-row items-center gap-6">
      <svg width="230" height="230" viewBox="0 0 220 220" class="shrink-0 select-none" role="img" aria-label="Brújula de puntos cardinales">
        <circle cx="110" cy="110" r="76" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1.5"/>
        <circle cx="110" cy="110" r="54" fill="none" stroke="#FED7AA" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="110" y1="40" x2="110" y2="180" stroke="#FDBA74" stroke-width="1"/>
        <line x1="40" y1="110" x2="180" y2="110" stroke="#FDBA74" stroke-width="1"/>
        <polygon points="110,44 118,110 110,102 102,110" fill="#EA580C"/>
        <polygon points="110,176 118,110 110,118 102,110" fill="#A8A29E"/>
        <circle cx="110" cy="110" r="4.5" fill="#1C1917"/>
        ${dirs
          .map((d) => {
            const isSelected = selectedDir === d.key;
            return `
              <g data-compass-dir="${d.key}" class="cursor-pointer">
                <circle cx="${d.x}" cy="${d.y - 4}" r="${d.key.length === 1 ? 16 : 15}" fill="${isSelected ? '#EA580C' : '#FFFFFF'}" stroke="${isSelected ? '#EA580C' : '#D6D3D1'}" stroke-width="1.5"/>
                <text x="${d.x}" y="${d.y}" text-anchor="middle" fill="${isSelected ? '#FFFFFF' : '#1C1917'}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600">${d.key}</text>
              </g>
            `;
          })
          .join('')}
      </svg>
      <div class="flex-1 text-center sm:text-left">
        <p class="text-sm font-medium text-stone-500">Brújula interactiva</p>
        ${
          active
            ? `
              <div class="mt-2">
                <div class="flex items-center justify-center sm:justify-start gap-2.5">
                  <span class="text-2xl font-semibold text-stone-900">${active.es}</span>
                  <button type="button" data-speak="${active.es}" class="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-stone-200 text-stone-600 hover:text-orange-700 hover:border-orange-300 hover:bg-orange-50 transition-colors cursor-pointer" title="Escuchar pronunciación">
                    ${icons.speaker}
                  </button>
                </div>
                <p class="mt-2 text-lg font-medium text-orange-800">${active.hy}</p>
              </div>
            `
            : `<p class="mt-2 text-base text-stone-600">Haz clic en cualquier punto cardinal (N, S, E, O...) para escuchar su nombre en español y ver la traducción al armenio.</p>`
        }
      </div>
    </div>
  `;
}
