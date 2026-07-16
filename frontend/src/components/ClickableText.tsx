'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiVolumeUp, HiX, HiRefresh } from 'react-icons/hi';
import { aiService } from '@/lib/ai';
import { speakText } from '@/lib/speech';
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';

interface ClickableTextProps {
  text: string;
  className?: string;
}

interface WordInfo {
  word: string;
  partOfSpeech: string;
  englishMeaning: string;
  nativeMeaning: string;
}

export default function ClickableText({ text, className = '' }: ClickableTextProps) {
  const { user } = useAuth();
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [wordInfo, setWordInfo] = useState<WordInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Coordinates relative to container
  const [popupPosition, setPopupPosition] = useState<{ top: number; left: number; placeBelow: boolean } | null>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  // Close popup when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        popupRef.current && 
        !popupRef.current.contains(event.target as Node) &&
        !(event.target as HTMLElement).closest('.clickable-word-span')
      ) {
        handleClose();
      }
    }
    
    if (selectedWord) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [selectedWord]);

  const handleClose = () => {
    setSelectedWord(null);
    setWordInfo(null);
    setError(null);
    setPopupPosition(null);
  };

  const handleWordClick = async (word: string, event: React.MouseEvent<HTMLSpanElement>) => {
    event.stopPropagation();
    
    // Clean word from any stray punctuation
    const cleanWord = word.replace(/[^a-zA-Z0-9'-]/g, '');
    if (!cleanWord) return;

    setSelectedWord(cleanWord);
    setWordInfo(null);
    setError(null);
    setLoading(true);

    // Calculate position relative to viewport, then clamp to prevent overflow
    const span = event.currentTarget;
    const spanRect = span.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const popupWidth = 288;
    const padding = 12;
    
    let centerLeft = spanRect.left + spanRect.width / 2;
    const halfPopup = popupWidth / 2;
    if (centerLeft - halfPopup < padding) centerLeft = halfPopup + padding;
    if (centerLeft + halfPopup > viewportWidth - padding) centerLeft = viewportWidth - halfPopup - padding;
    
    setPopupPosition({
      top: spanRect.top,
      left: centerLeft,
      placeBelow: spanRect.top < 160,
    });

    try {
      const data = await aiService.getWordInfo(cleanWord, user?.nativeLanguage);
      setWordInfo(data);
    } catch (err: any) {
      console.error(err);
      setError('Could not fetch word meaning. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePronounce = (wordToSpeak: string, e: React.MouseEvent) => {
    e.stopPropagation();
    speakText(wordToSpeak);
  };

  // Helper to re-fetch on error
  const handleRetry = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedWord && popupPosition) {
      const cleanWord = selectedWord;
      setSelectedWord(cleanWord);
      setWordInfo(null);
      setError(null);
      setLoading(true);
      
      aiService.getWordInfo(cleanWord, user?.nativeLanguage)
        .then(data => setWordInfo(data))
        .catch(() => setError('Could not fetch word meaning. Please try again.'))
        .finally(() => setLoading(false));
    }
  };

  // Split text into tokens of alternating words and non-words
  const tokens = (text || '').split(/(\b[a-zA-Z0-9'-]+\b)/g);

  return (
    <div ref={containerRef} className={`relative inline-block w-full ${className}`}>
      {tokens.map((token, i) => {
        const isWord = /^[a-zA-Z0-9'-]+$/.test(token);
        if (isWord) {
          const isSelected = selectedWord?.toLowerCase() === token.toLowerCase();
          return (
            <span
              key={i}
              onClick={(e) => handleWordClick(token, e)}
              className={`clickable-word-span inline-block cursor-pointer px-0.5 rounded transition-all duration-150 underline decoration-dotted decoration-purple-400 dark:decoration-purple-600 underline-offset-4 hover:decoration-solid hover:bg-purple-100 dark:hover:bg-purple-900/30 hover:text-purple-600 dark:hover:text-purple-400 ${
                isSelected ? 'bg-purple-200/80 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 font-medium scale-102' : ''
              }`}
            >
              {token}
            </span>
          );
        }
        return <span key={i}>{token}</span>;
      })}

      <AnimatePresence>
        {selectedWord && popupPosition && (
          <motion.div
            ref={popupRef}
            initial={{ opacity: 0, scale: 0.95, y: popupPosition.placeBelow ? 5 : -5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            style={{
              position: 'fixed',
              top: popupPosition.placeBelow ? popupPosition.top + 28 : popupPosition.top - 8,
              left: `${popupPosition.left}px`,
              transform: popupPosition.placeBelow ? 'translate(-50%, 0)' : 'translate(-50%, -100%)',
              zIndex: 50,
            }}
            className="w-72 max-w-[calc(100vw-24px)] bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border border-purple-100 dark:border-purple-900/40 shadow-2xl rounded-2xl p-4 text-left select-none"
          >
            {/* Header info */}
            <div className="flex items-start justify-between mb-2">
              <div className="flex flex-wrap items-center gap-2 pr-4">
                <span className="font-bold text-gray-900 dark:text-white text-lg tracking-tight">
                  {selectedWord}
                </span>
                
                {wordInfo?.partOfSpeech && (
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 capitalize">
                    {wordInfo.partOfSpeech}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={(e) => handlePronounce(selectedWord, e)}
                  title="Pronounce word"
                  className="p-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/20 dark:hover:bg-purple-900/40 text-purple-600 dark:text-purple-400 transition-all hover:scale-105 active:scale-95"
                >
                  <HiVolumeUp className="w-4 h-4" />
                </button>
                <button
                  onClick={handleClose}
                  className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 dark:text-gray-500 transition-colors"
                >
                  <HiX className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Content states */}
            {loading && (
              <div className="space-y-2 py-2">
                <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded animate-pulse w-3/4"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded animate-pulse w-1/2"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded animate-pulse w-5/6"></div>
              </div>
            )}

            {error && (
              <div className="py-2">
                <p className="text-xs text-red-500 mb-2">{error}</p>
                <button
                  onClick={handleRetry}
                  className="flex items-center gap-1 text-xs text-purple-600 dark:text-purple-400 font-semibold hover:underline"
                >
                  <HiRefresh className="w-3.5 h-3.5" /> Retry lookup
                </button>
              </div>
            )}

            {wordInfo && !loading && !error && (
              <div className="space-y-3 mt-2 text-sm">
                <div>
                  <div className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider mb-0.5">
                    English Meaning
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed font-normal text-xs font-sans">
                    {wordInfo.englishMeaning}
                  </p>
                </div>

                {wordInfo.nativeMeaning && (
                  <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
                    <div className="text-[10px] text-purple-400 dark:text-purple-500 font-bold uppercase tracking-wider mb-0.5">
                      Translation / Native Meaning
                    </div>
                    <p className="text-purple-700 dark:text-purple-300 font-medium text-xs">
                      {wordInfo.nativeMeaning}
                    </p>
                  </div>
                )}
              </div>
            )}
            
            {/* Popover Bubble Tail */}
            <div 
              style={{
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%) rotate(45deg)',
                borderWidth: '1px',
              }}
              className={`w-3.5 h-3.5 bg-white dark:bg-gray-900 border-purple-100 dark:border-purple-900/40 border-t-0 border-l-0 ${
                popupPosition.placeBelow 
                  ? '-top-[8px] border-r-0 border-b-0 border-t border-l border-purple-100 dark:border-purple-900/40' 
                  : '-bottom-[8px] border-r border-b border-purple-100 dark:border-purple-900/40'
              }`}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
