'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiVolumeUp, HiX, HiRefresh } from 'react-icons/hi';
import { aiService } from '@/lib/ai';
import { speakText } from '@/lib/speech';
import { useAuth } from '@/hooks/useAuth';

interface WordInfo {
  word: string;
  partOfSpeech: string;
  englishMeaning: string;
  nativeMeaning: string;
}

export default function GlobalDictionaryPopup() {
  const { user } = useAuth();
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [wordRect, setWordRect] = useState<DOMRect | null>(null);
  const [wordInfo, setWordInfo] = useState<WordInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [coords, setCoords] = useState<{
    top: number;
    left: number;
    placeBelow: boolean;
    arrowLeft: number;
  } | null>(null);

  const popupRef = useRef<HTMLDivElement>(null);

  const handleClose = () => {
    setSelectedWord(null);
    setWordRect(null);
    setWordInfo(null);
    setError(null);
    setCoords(null);
  };

  // 1. Global Document click listener
  useEffect(() => {
    const handleGlobalClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target) return;

      // Ignore interactive elements
      if (
        target.closest('button') ||
        target.closest('a') ||
        target.closest('input') ||
        target.closest('textarea') ||
        target.closest('select') ||
        target.closest('option') ||
        target.closest('nav') ||
        target.closest('.no-click-lookup') ||
        target.closest('#dictionary-popup')
      ) {
        return;
      }

      // Ignore if user is selecting multiple words (selection/drag)
      const selection = window.getSelection();
      if (selection && selection.toString().trim().split(/\s+/).length > 1) {
        return;
      }

      // Resolve caret position
      let range: Range | null = null;
      let textNode: Node | null = null;
      let offset = 0;

      if (document.caretRangeFromPoint) {
        range = document.caretRangeFromPoint(event.clientX, event.clientY);
        if (range) {
          textNode = range.startContainer;
          offset = range.startOffset;
        }
      } else if ((document as any).caretPositionFromPoint) {
        const position = (document as any).caretPositionFromPoint(event.clientX, event.clientY);
        if (position) {
          textNode = position.offsetNode;
          offset = position.offset;
        }
      }

      if (!textNode || textNode.nodeType !== Node.TEXT_NODE) {
        return;
      }

      const text = textNode.nodeValue || '';
      if (!text.trim()) return;

      // Find boundaries of the word
      let start = offset;
      let end = offset;

      while (start > 0 && /^[a-zA-Z0-9'-]$/.test(text[start - 1])) {
        start--;
      }
      while (end < text.length && /^[a-zA-Z0-9'-]$/.test(text[end])) {
        end++;
      }

      const word = text.slice(start, end).replace(/[^a-zA-Z0-9'-]/g, '');
      // Ensure the word contains letters (e.g. not just pure numbers/symbols)
      if (!word || !/[a-zA-Z]/.test(word)) return;

      // Measure exact word bounds
      const wordRange = document.createRange();
      wordRange.setStart(textNode, start);
      wordRange.setEnd(textNode, end);
      const rect = wordRange.getBoundingClientRect();
      wordRange.detach();

      const resolvedRect = (rect.width > 0 && rect.height > 0)
        ? rect
        : new DOMRect(event.clientX, event.clientY, 0, 0);

      setSelectedWord(word);
      setWordRect(resolvedRect);
      setWordInfo(null);
      setError(null);
      setLoading(true);
    };

    document.addEventListener('click', handleGlobalClick);
    return () => {
      document.removeEventListener('click', handleGlobalClick);
    };
  }, []);

  // 2. Fetch word info when word is selected
  useEffect(() => {
    if (!selectedWord) return;

    let active = true;
    const fetchWord = async () => {
      try {
        const data = await aiService.getWordInfo(selectedWord, user?.nativeLanguage);
        if (active) {
          setWordInfo(data);
        }
      } catch (err) {
        if (active) {
          setError('Could not fetch word meaning. Please try again.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchWord();

    return () => {
      active = false;
    };
  }, [selectedWord, user?.nativeLanguage]);

  // 3. Measure popup dimensions and compute smart positioning boundaries
  useEffect(() => {
    if (!selectedWord || !wordRect || !popupRef.current) return;

    const popup = popupRef.current;
    const popupRect = popup.getBoundingClientRect();
    let W = popupRect.width;
    let H = popupRect.height;

    // Fallback for when popup hasn't finished rendering
    if (W === 0 || H === 0) {
      W = 288;
      H = 200;
    }

    const viewportW = window.innerWidth;
    const viewportH = window.innerHeight;
    const isMobile = viewportW < 640;
    const padding = isMobile ? 8 : 12;
    const gap = isMobile ? 8 : 12;

    const wordCenter = wordRect.left + wordRect.width / 2;

    // --- Horizontal: center over word, clamp to viewport edges ---
    let left = wordCenter - W / 2;
    left = Math.max(padding, Math.min(left, viewportW - W - padding));

    // Arrow relative to popup
    let arrowLeft = wordCenter - left;
    arrowLeft = Math.max(16, Math.min(W - 16, arrowLeft));

    // --- Vertical: choose side with more available space ---
    const spaceAbove = wordRect.top - gap;
    const spaceBelow = viewportH - wordRect.bottom - gap;

    let top: number;
    let placeBelow: boolean;

    if (H <= spaceBelow) {
      // Fits below — preferred
      top = wordRect.bottom + gap;
      placeBelow = true;
    } else if (H <= spaceAbove) {
      // Fits above
      top = wordRect.top - H - gap;
      placeBelow = false;
    } else if (spaceBelow >= spaceAbove && spaceBelow > padding) {
      // Doesn't fit fully either side, place in the larger space (below)
      top = wordRect.bottom + gap;
      placeBelow = true;
    } else {
      // Place above (or the larger space is above)
      top = wordRect.top - H - gap;
      placeBelow = false;
    }

    // Clamp top so popup stays fully visible
    top = Math.max(padding, Math.min(top, viewportH - H - padding));

    setCoords({ top, left, placeBelow, arrowLeft });
  }, [selectedWord, wordInfo, wordRect, loading, error]);

  // 4. Listen to scroll, resize and click outside to automatically dismiss
  useEffect(() => {
    if (!selectedWord) return;

    const handleScrollOrResize = () => {
      handleClose();
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (popupRef.current && !popupRef.current.contains(target)) {
        handleClose();
      }
    };

    window.addEventListener('scroll', handleScrollOrResize, { capture: true, passive: true });
    window.addEventListener('resize', handleScrollOrResize);
    
    const timeout = setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside);
    }, 100);

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize, { capture: true });
      window.removeEventListener('resize', handleScrollOrResize);
      document.removeEventListener('mousedown', handleClickOutside);
      clearTimeout(timeout);
    };
  }, [selectedWord]);

  const handlePronounce = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedWord) {
      speakText(selectedWord);
    }
  };

  const handleRetry = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedWord) {
      setWordInfo(null);
      setError(null);
      setLoading(true);
      aiService.getWordInfo(selectedWord, user?.nativeLanguage)
        .then(data => setWordInfo(data))
        .catch(() => setError('Could not fetch word meaning. Please try again.'))
        .finally(() => setLoading(false));
    }
  };

  return (
    <AnimatePresence>
      {selectedWord && (
        <motion.div
          id="dictionary-popup"
          ref={popupRef}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: coords ? 1 : 0, scale: coords ? 1 : 0.95 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.15 }}
          style={{
            position: 'fixed',
            top: coords ? `${coords.top}px` : '0px',
            left: coords ? `${coords.left}px` : '0px',
            visibility: coords ? 'visible' : 'hidden',
            zIndex: 9999,
          }}
          className="w-72 max-w-[calc(100vw-24px)] max-h-[min(400px,calc(100vh-32px))] overflow-y-auto bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border border-purple-100 dark:border-purple-900/40 shadow-2xl rounded-2xl p-4 text-left select-none custom-scrollbar"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-2">
            <div className="flex flex-wrap items-center gap-2 pr-4">
              <span className="font-bold text-gray-900 dark:text-white text-lg tracking-tight capitalize">
                {selectedWord}
              </span>
              
              {wordInfo?.partOfSpeech && (
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 capitalize">
                  {wordInfo.partOfSpeech}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                onClick={handlePronounce}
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

          {/* Content */}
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
          {coords && (
            <div 
              style={{
                position: 'absolute',
                left: `${coords.arrowLeft}px`,
                transform: 'translateX(-50%) rotate(45deg)',
                borderWidth: '1px',
              }}
              className={`w-3 h-3 bg-white dark:bg-gray-900 border-purple-100 dark:border-purple-900/40 border-t-0 border-l-0 ${
                coords.placeBelow 
                  ? '-top-[6px] border-r-0 border-b-0 border-t border-l border-purple-100 dark:border-purple-900/40' 
                  : '-bottom-[6px] border-r border-b border-purple-100 dark:border-purple-900/40'
              }`}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
