export const speakText = (
  text: string,
  onEnd?: () => void,
  onBoundary?: (charIndex: number, charLength: number, word: string) => void
): SpeechSynthesisUtterance | null => {
  if (!('speechSynthesis' in window)) return null;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  const loadVoices = (): SpeechSynthesisVoice[] => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) return voices;
    return [];
  };

  const setupUtterance = () => {
    const indianVoice = voices.find(v => v.lang.startsWith('en-IN') || v.lang.startsWith('en-in'));
    const englishVoice = indianVoice || voices.find(v => v.lang.startsWith('en'));
    if (englishVoice) utterance.voice = englishVoice;
    utterance.rate = 0.9;
    if (onEnd) utterance.onend = onEnd;
    if (onBoundary) {
      utterance.onboundary = (e: SpeechSynthesisEvent) => {
        if (e.name === 'word') {
          const word = text.slice(e.charIndex, e.charIndex + (e as any).charLength || 1);
          onBoundary(e.charIndex, (e as any).charLength || 1, word);
        }
      };
    }
    window.speechSynthesis.speak(utterance);
  };

  let voices = loadVoices();
  if (voices.length === 0) {
    speechSynthesis.onvoiceschanged = () => {
      voices = loadVoices();
      setupUtterance();
    };
    return utterance;
  }

  setupUtterance();
  return utterance;
};

export const stopSpeaking = () => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
};