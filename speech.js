export function speakSpanish(text, lang = 'es-ES', buttonEl = null) {
  if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const cleaned = text.replace(/\(.*?\)/g, '').trim();
    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.lang = lang;
    utterance.rate = 0.94;

    const voices = window.speechSynthesis.getVoices();
    const exactVoice = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
    const fallbackSpanish = voices.find((v) => v.lang.toLowerCase().startsWith('es'));
    if (exactVoice) {
      utterance.voice = exactVoice;
    } else if (fallbackSpanish) {
      utterance.voice = fallbackSpanish;
    }

    if (buttonEl) {
      document.querySelectorAll('.is-speaking').forEach((el) => el.classList.remove('is-speaking', 'text-orange-700', 'bg-orange-100'));
      buttonEl.classList.add('is-speaking', 'text-orange-700', 'bg-orange-100');
      const clearState = () => {
        buttonEl.classList.remove('is-speaking', 'text-orange-700', 'bg-orange-100');
      };
      utterance.onend = clearState;
      utterance.onerror = clearState;
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    // Gracefully ignore speech errors in unsupported browsers
  }
}

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}
