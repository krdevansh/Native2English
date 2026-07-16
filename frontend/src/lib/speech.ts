const findIndianVoice = (voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null => {
  return voices.find(v =>
    v.name.toLowerCase().includes('india')
    || v.name.toLowerCase().includes('indian')
    || v.lang.startsWith('en-IN')
    || v.lang.startsWith('en-in')
  ) || null;
};

export const speakText = (
  text: string,
  onEnd?: () => void,
  onBoundary?: (charIndex: number, charLength: number, word: string) => void
): SpeechSynthesisUtterance | null => {
  if (!('speechSynthesis' in window)) return null;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  const pickVoice = (voices: SpeechSynthesisVoice[]) => {
    return findIndianVoice(voices)
      || voices.find(v => v.lang.startsWith('en-GB') || v.name.toLowerCase().includes('uk'))
      || voices.find(v => v.lang.startsWith('en'));
  };

  const setupUtterance = () => {
    const voice = pickVoice(voices);
    if (voice) utterance.voice = voice;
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

  let voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) {
    speechSynthesis.onvoiceschanged = () => {
      voices = window.speechSynthesis.getVoices();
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

export const getAvailableVoices = (): SpeechSynthesisVoice[] => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  return window.speechSynthesis.getVoices();
};