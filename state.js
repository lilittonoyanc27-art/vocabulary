const STORAGE_KEY = 'ruta_es_hy_state_v1';

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function savePersisted(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        learnedIds: Array.from(state.learnedIds),
        direction: state.direction,
        activeTab: state.activeTab,
        activeChapterId: state.activeChapterId,
        activeRoleplayId: state.activeRoleplayId,
        activeConvId: state.activeConvId,
      })
    );
  } catch {
    // Ignore storage quota errors
  }
}

const persisted = loadPersisted();

export const state = {
  // Primary tabs: 'guide' | 'roleplays' | 'conversations' | 'flashcards'
  activeTab: persisted.activeTab || 'guide',
  // Direction: 'es-hy' (default: Spanish shown, click opens Armenian) or 'hy-es'
  direction: persisted.direction || 'es-hy',
  activeChapterId: persisted.activeChapterId || 'ch-1',
  activeRoleplayId: persisted.activeRoleplayId || 'rp-1',
  activeConvId: persisted.activeConvId || 'conv-1',
  roleFilter: 'all', // 'all' | 'Profesora' | 'Alumno'
  searchQuery: '',
  sidebarOpen: false,
  selectedCompassDir: null,
  // Set of card IDs currently showing their translation
  revealedIds: new Set(),
  // Set of card IDs marked as learned
  learnedIds: new Set(Array.isArray(persisted.learnedIds) ? persisted.learnedIds : []),
  // Flashcards session state
  flashcards: {
    deckFilter: 'all', // 'all' | 'unlearned' | 'guide' | 'roleplays' | 'conversations' | chapter/rp id
    deckIds: [],
    index: 0,
    flipped: false,
    onlyUnlearned: false,
  },
};

export function persistState() {
  savePersisted(state);
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
