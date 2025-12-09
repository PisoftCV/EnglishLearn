import React, { useState, useEffect, useMemo } from 'react';
import { UnitData, TabView } from '../types';
import { playTextToSpeech } from '../services/geminiService';
import { AIChat } from './AIChat';
import { Quiz } from './Quiz';

interface UnitViewProps {
  unit: UnitData;
  onBack: () => void;
}

export const UnitView: React.FC<UnitViewProps> = ({ unit, onBack }) => {
  const [activeTab, setActiveTab] = useState<TabView>(TabView.VOCABULARY);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [showChinese, setShowChinese] = useState(true);
  const [currentVocabIndex, setCurrentVocabIndex] = useState(0);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);

  // Combine and sort vocabulary: Core first, then Supplementary
  const sortedVocab = useMemo(() => {
    const core = unit.vocabulary.filter(v => v.category === 'core' || !v.category);
    const supp = unit.vocabulary.filter(v => v.category === 'supplementary');
    return [...core, ...supp];
  }, [unit]);

  // Analyze unit data to create a list of terms to highlight in sentences
  const highlightTerms = useMemo(() => {
    const terms = new Set<string>();
    
    // 1. Vocabulary phrases/words
    unit.vocabulary.forEach(v => {
      // Clean up entries like "mouse (mice)" -> "mouse", "mice"
      // "buy ... back" -> "buy", "back"
      const cleanParts = v.en
        .split(/[\(\)\/]|(\.\.\.)/) // Split by parens, slashes, or ellipsis
        .map(s => s?.trim())
        .filter(s => s && s.length > 1); // Filter out empty or single chars
      
      cleanParts.forEach(p => terms.add(p));
    });

    // 2. Grammar phrases from titles
    unit.grammar.forEach(g => {
      // Clean common prefixes
      let text = g.title
        .replace(/Usage of\s?/i, '')
        .replace(/Word Usage:\s?/i, '')
        .replace(/Pattern:\s?/i, '');
      
      // Split by common separators
      const parts = text.split(/[\/]| vs /).map(s => s.trim());
      
      parts.forEach(p => {
         // Handle quotes: "Prepositions with 'live'" -> extract "live"
         const quoteMatch = p.match(/'([^']+)'/);
         if (quoteMatch) {
            terms.add(quoteMatch[1]);
         } else {
             // Remove wrapping quotes if any: 'Some' -> Some
             const cleanP = p.replace(/^['"]|['"]$/g, '');
             // Add if meaningful length and not a full question mark sentence (unless it's short)
             if (cleanP.length > 1) {
                 terms.add(cleanP.replace('?', ''));
             }
         }
      });
    });

    // Sort by length descending to match longest phrases first (e.g., match "a lot of" before "of")
    return Array.from(terms).sort((a, b) => b.length - a.length);
  }, [unit]);

  const currentVocab = sortedVocab[currentVocabIndex];
  const isCore = currentVocab?.category === 'core' || !currentVocab?.category;

  // Reset indexes when tab or unit changes
  useEffect(() => {
    setCurrentVocabIndex(0);
    setCurrentSentenceIndex(0);
  }, [activeTab, unit]);

  // Vocab Navigation
  const handleVocabPrev = () => {
    setCurrentVocabIndex(prev => Math.max(0, prev - 1));
  };

  const handleVocabNext = () => {
    setCurrentVocabIndex(prev => Math.min(sortedVocab.length - 1, prev + 1));
  };

  // Sentence Navigation
  const handleSentencePrev = () => {
    setCurrentSentenceIndex(prev => Math.max(0, prev - 1));
  };

  const handleSentenceNext = () => {
    setCurrentSentenceIndex(prev => Math.min(unit.sentences.length - 1, prev + 1));
  };

  const handleSpeak = async (text: string, id: string) => {
    if (playingId) return;
    setPlayingId(id);
    await playTextToSpeech(text);
    setPlayingId(null);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeTab === TabView.VOCABULARY) {
        if (e.key === 'ArrowLeft') handleVocabPrev();
        if (e.key === 'ArrowRight') handleVocabNext();
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault(); 
            if(sortedVocab[currentVocabIndex]) {
                handleSpeak(sortedVocab[currentVocabIndex].en, `vocab-${currentVocabIndex}`);
            }
        }
      } else if (activeTab === TabView.SENTENCES) {
        if (e.key === 'ArrowLeft') handleSentencePrev();
        if (e.key === 'ArrowRight') handleSentenceNext();
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault(); 
            if(unit.sentences[currentSentenceIndex]) {
                handleSpeak(unit.sentences[currentSentenceIndex].en, `sent-${currentSentenceIndex}`);
            }
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, currentVocabIndex, currentSentenceIndex, sortedVocab, unit.sentences]);

  const TabButton = ({ tab, label, icon }: { tab: TabView, label: string, icon: string }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-t-lg border-b-2 transition-colors ${
        activeTab === tab 
          ? 'border-blue-600 text-blue-600 bg-blue-50/50' 
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
      }`}
    >
      <span>{icon}</span>
      {label}
    </button>
  );

  // Helper to render colored phonics
  const renderPhonics = (phonics: string, sizeClass: string = "text-base") => {
    // Vivid colors for better distinction
    const colors = ['text-blue-600', 'text-rose-500', 'text-teal-600', 'text-purple-600'];
    
    return (
      <div className={`flex flex-wrap justify-center gap-x-3 font-bold tracking-wide leading-none ${sizeClass}`}>
        {phonics.toLowerCase().split(' ').map((word, wIdx) => {
          const syllables = word.split('-');
          return (
            <span key={wIdx} className="inline-flex">
              {syllables.map((syl, sIdx) => (
                <span key={sIdx} className={colors[sIdx % colors.length]}>
                  {syl}
                </span>
              ))}
            </span>
          );
        })}
      </div>
    );
  };

  // Helper to render sentence with highlighted terms
  const renderSentenceWithHighlights = (text: string) => {
    if (!highlightTerms.length) return text;
    
    // Escape terms for regex
    const escapedTerms = highlightTerms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (escapedTerms.length === 0) return text;

    // Create regex: \b(term1|term2|...)\b to match whole words/phrases only
    // Note: This prevents matching 'use' inside 'cause', but handles 'all kinds of' correctly.
    const pattern = new RegExp(`\\b(${escapedTerms.join('|')})\\b`, 'gi');
    
    // Split includes capturing groups which are the matches
    const parts = text.split(pattern);
    
    return parts.map((part, i) => {
      const isMatch = highlightTerms.some(t => t.toLowerCase() === part.toLowerCase());
      if (isMatch) {
        return (
            <span key={i} className="text-blue-600 font-bold">
                {part}
            </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <button 
          onClick={onBack}
          className="flex items-center text-gray-500 hover:text-blue-600 mb-4 transition-colors font-medium"
        >
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Back to Units
        </button>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
             <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">{unit.title}: {unit.subtitle}</h1>
             <p className="text-gray-600 mt-2 text-lg">{unit.description}</p>
          </div>
          {/* Global Controls for Vocab/Sentences */}
          {(activeTab === TabView.VOCABULARY || activeTab === TabView.SENTENCES) && (
             <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm">
               <span className="text-sm font-semibold text-gray-600">Show Translations</span>
               <button
                 onClick={() => setShowChinese(!showChinese)}
                 className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                   showChinese ? 'bg-blue-600' : 'bg-gray-300'
                 }`}
                 role="switch"
                 aria-checked={showChinese}
               >
                 <span
                   aria-hidden="true"
                   className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                     showChinese ? 'translate-x-5' : 'translate-x-0'
                   }`}
                 />
               </button>
             </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8 overflow-x-auto">
        <div className="flex space-x-1 min-w-max">
          <TabButton tab={TabView.VOCABULARY} label="Vocabulary" icon="📚" />
          <TabButton tab={TabView.SENTENCES} label="Sentences" icon="💬" />
          <TabButton tab={TabView.GRAMMAR} label="Grammar" icon="🧠" />
          <TabButton tab={TabView.PRACTICE} label="Quiz" icon="✏️" />
          <TabButton tab={TabView.AI_TUTOR} label="AI Tutor" icon="🤖" />
        </div>
      </div>

      {/* Content Area */}
      <div className="animate-fade-in-up min-h-[400px]">
        {activeTab === TabView.VOCABULARY && (
          <div className="max-w-3xl mx-auto flex flex-col items-center justify-start py-4">
            {/* Progress & Category Label */}
            <div className="w-full flex justify-between items-center mb-6 px-4">
               <span className={`px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase shadow-sm ${
                   isCore ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'
               }`}>
                  {isCore ? 'Core Word' : 'Supplementary'}
               </span>
               <span className="text-gray-400 font-mono text-sm font-medium">
                  Word <span className="text-gray-900 font-bold">{currentVocabIndex + 1}</span> of {sortedVocab.length}
               </span>
            </div>

            {/* Main Card */}
            <div className="w-full bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-16 text-center relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
                {/* Word */}
                <div className="mb-8">
                   <h2 className="text-5xl md:text-7xl font-black text-gray-900 mb-4 tracking-tight leading-tight">
                       {currentVocab.en}
                   </h2>
                </div>

                {/* Phonics & Phonetic */}
                <div className="flex flex-col items-center justify-center gap-4 mb-12">
                   {currentVocab.phonics && (
                      <div className="bg-blue-50/50 px-8 py-4 rounded-2xl border border-blue-100/50">
                         {renderPhonics(currentVocab.phonics, "text-3xl md:text-4xl")}
                      </div>
                   )}
                   {currentVocab.phonetic && (
                      <span className="text-xl md:text-2xl text-gray-400 font-serif italic font-light">
                          {currentVocab.phonetic}
                      </span>
                   )}
                </div>

                {/* Translation (Toggleable) */}
                 <div className={`transition-all duration-500 ease-in-out transform mb-10 ${
                    showChinese ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                 }`}>
                    <p className="text-3xl md:text-4xl text-gray-700 font-medium">
                        {currentVocab.cn}
                    </p>
                 </div>
                 
                 {/* Play Button */}
                 <div className="flex justify-center">
                     <button
                       onClick={() => handleSpeak(currentVocab.en, `vocab-${currentVocabIndex}`)}
                       disabled={!!playingId}
                       className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
                           playingId === `vocab-${currentVocabIndex}`
                           ? 'bg-blue-100 text-blue-600 scale-110 shadow-inner'
                           : 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-110 hover:shadow-blue-200'
                       }`}
                       title="Listen"
                     >
                        {playingId === `vocab-${currentVocabIndex}` ? (
                            <div className="flex space-x-1 items-center justify-center">
                                <div className="w-1.5 h-4 bg-blue-500 rounded-full animate-bounce"></div>
                                <div className="w-1.5 h-6 bg-blue-500 rounded-full animate-bounce delay-75"></div>
                                <div className="w-1.5 h-3 bg-blue-500 rounded-full animate-bounce delay-150"></div>
                            </div>
                        ) : (
                            <svg className="w-8 h-8 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        )}
                     </button>
                 </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center gap-4 mt-8 w-full max-w-lg px-2">
                <button 
                    onClick={handleVocabPrev} 
                    disabled={currentVocabIndex === 0}
                    className="flex-1 py-4 rounded-xl bg-white border border-gray-200 text-gray-700 font-bold hover:bg-gray-50 hover:border-gray-300 hover:text-gray-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm flex items-center justify-center gap-2 group"
                >
                    <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    Previous
                </button>
                <button 
                    onClick={handleVocabNext} 
                    disabled={currentVocabIndex === sortedVocab.length - 1}
                    className="flex-1 py-4 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-blue-200 flex items-center justify-center gap-2 group"
                >
                    Next
                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
            </div>
            
            {/* Keyboard hint */}
            <div className="mt-6 text-sm text-gray-400 hidden md:flex items-center gap-2">
                <span className="bg-gray-100 border border-gray-200 rounded px-1.5 py-0.5 text-xs font-mono">←</span>
                <span className="bg-gray-100 border border-gray-200 rounded px-1.5 py-0.5 text-xs font-mono">→</span>
                <span>to navigate</span>
                <span className="mx-1">•</span>
                <span className="bg-gray-100 border border-gray-200 rounded px-1.5 py-0.5 text-xs font-mono">Space</span>
                <span>to play</span>
            </div>
          </div>
        )}

        {activeTab === TabView.SENTENCES && (
          <div className="max-w-4xl mx-auto flex flex-col items-center justify-start py-4">
            {/* Progress Label */}
            <div className="w-full flex justify-end items-center mb-6 px-4">
               <span className="text-gray-400 font-mono text-sm font-medium">
                  Sentence <span className="text-gray-900 font-bold">{currentSentenceIndex + 1}</span> of {unit.sentences.length}
               </span>
            </div>

            {/* Main Card */}
            <div className="w-full bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-16 text-center relative overflow-hidden group hover:shadow-2xl transition-all duration-300 min-h-[400px] flex flex-col justify-center">
                {/* Sentence */}
                <div className="mb-10">
                   <p className="text-3xl md:text-5xl font-medium text-gray-900 mb-4 leading-tight">
                       {renderSentenceWithHighlights(unit.sentences[currentSentenceIndex].en)}
                   </p>
                </div>

                {/* Translation (Toggleable) */}
                 <div className={`transition-all duration-500 ease-in-out transform mb-10 ${
                    showChinese ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                 }`}>
                    <p className="text-2xl md:text-3xl text-gray-600 font-normal">
                        {unit.sentences[currentSentenceIndex].cn}
                    </p>
                 </div>
                 
                 {/* Play Button */}
                 <div className="flex justify-center">
                     <button
                       onClick={() => handleSpeak(unit.sentences[currentSentenceIndex].en, `sent-${currentSentenceIndex}`)}
                       disabled={!!playingId}
                       className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
                           playingId === `sent-${currentSentenceIndex}`
                           ? 'bg-indigo-100 text-indigo-600 scale-110 shadow-inner'
                           : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-110 hover:shadow-indigo-200'
                       }`}
                       title="Listen"
                     >
                        {playingId === `sent-${currentSentenceIndex}` ? (
                            <div className="flex space-x-1 items-center justify-center">
                                <div className="w-1.5 h-4 bg-indigo-500 rounded-full animate-bounce"></div>
                                <div className="w-1.5 h-6 bg-indigo-500 rounded-full animate-bounce delay-75"></div>
                                <div className="w-1.5 h-3 bg-indigo-500 rounded-full animate-bounce delay-150"></div>
                            </div>
                        ) : (
                            <svg className="w-8 h-8 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        )}
                     </button>
                 </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center gap-4 mt-8 w-full max-w-lg px-2">
                <button 
                    onClick={handleSentencePrev} 
                    disabled={currentSentenceIndex === 0}
                    className="flex-1 py-4 rounded-xl bg-white border border-gray-200 text-gray-700 font-bold hover:bg-gray-50 hover:border-gray-300 hover:text-gray-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm flex items-center justify-center gap-2 group"
                >
                    <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    Previous
                </button>
                <button 
                    onClick={handleSentenceNext} 
                    disabled={currentSentenceIndex === unit.sentences.length - 1}
                    className="flex-1 py-4 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-indigo-200 flex items-center justify-center gap-2 group"
                >
                    Next
                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
            </div>
             {/* Keyboard hint */}
             <div className="mt-6 text-sm text-gray-400 hidden md:flex items-center gap-2">
                <span className="bg-gray-100 border border-gray-200 rounded px-1.5 py-0.5 text-xs font-mono">←</span>
                <span className="bg-gray-100 border border-gray-200 rounded px-1.5 py-0.5 text-xs font-mono">→</span>
                <span>to navigate</span>
                <span className="mx-1">•</span>
                <span className="bg-gray-100 border border-gray-200 rounded px-1.5 py-0.5 text-xs font-mono">Space</span>
                <span>to play</span>
            </div>
          </div>
        )}

        {activeTab === TabView.GRAMMAR && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {unit.grammar.map((point, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-5 border-b border-amber-100 flex items-center gap-3">
                  <span className="text-2xl">💡</span>
                  <h3 className="font-bold text-amber-900 text-xl">{point.title}</h3>
                </div>
                <div className="p-6">
                  <ul className="space-y-4">
                    {point.content.map((line, lIdx) => (
                      <li key={lIdx} className="flex items-start gap-3 text-gray-700">
                        <span className="text-amber-500 mt-2 text-[10px] flex-shrink-0">●</span>
                        <span className="leading-relaxed text-lg">{renderSentenceWithHighlights(line)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === TabView.PRACTICE && (
          <Quiz unit={unit} onFinish={() => setActiveTab(TabView.VOCABULARY)} />
        )}

        {activeTab === TabView.AI_TUTOR && (
          <AIChat unit={unit} />
        )}
      </div>
    </div>
  );
};