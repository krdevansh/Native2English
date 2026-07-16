export const speakText = (text: string, onEnd?: () => void): SpeechSynthesisUtterance | null => {
  if (!('speechSynthesis' in window)) return null;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  const loadVoices = (): SpeechSynthesisVoice[] => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) return voices;
    return [];
  };

  let voices = loadVoices();
  if (voices.length === 0) {
    speechSynthesis.onvoiceschanged = () => {
      voices = loadVoices();
      const indianVoice = voices.find(v => v.lang.startsWith('en-IN') || v.lang.startsWith('en-in'));
      const englishVoice = indianVoice || voices.find(v => v.lang.startsWith('en'));
      if (englishVoice) utterance.voice = englishVoice;
      utterance.rate = 0.9;
      if (onEnd) utterance.onend = onEnd;
      window.speechSynthesis.speak(utterance);
    };
    return utterance;
  }

  const indianVoice = voices.find(v => v.lang.startsWith('en-IN') || v.lang.startsWith('en-in'));
  const englishVoice = indianVoice || voices.find(v => v.lang.startsWith('en'));
  if (englishVoice) utterance.voice = englishVoice;
  utterance.rate = 0.9;
  if (onEnd) utterance.onend = onEnd;
  window.speechSynthesis.speak(utterance);
  return utterance;
};

export const stopSpeaking = () => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
};