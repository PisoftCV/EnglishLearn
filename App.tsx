import React, { useState, useEffect } from 'react';
import { UnitData, AppMode } from './types';
import { UNITS } from './constants';
import { UnitView } from './components/UnitView';

function App() {
  const [mode, setMode] = useState<AppMode>(AppMode.DASHBOARD);
  const [selectedUnit, setSelectedUnit] = useState<UnitData | null>(null);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      // Prevent Chrome 67 and earlier from automatically showing the prompt
      e.preventDefault();
      // Stash the event so it can be triggered later.
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult: any) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted the install prompt');
        }
        setDeferredPrompt(null);
      });
    }
  };

  const handleUnitSelect = (unit: UnitData) => {
    setSelectedUnit(unit);
    setMode(AppMode.UNIT_VIEW);
  };

  const handleBack = () => {
    setMode(AppMode.DASHBOARD);
    setSelectedUnit(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-blue-100">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900 hidden sm:block">English Smart Learn</span>
              <span className="font-bold text-xl tracking-tight text-gray-900 sm:hidden">Smart Learn</span>
            </div>
            {deferredPrompt && (
              <div className="flex items-center">
                <button
                  onClick={handleInstallClick}
                  className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center gap-2 border border-blue-200"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  Install App
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <main className="pt-6 pb-20">
        {mode === AppMode.DASHBOARD ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4">
                Let's Learn English!
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Select a unit below to start studying vocabulary, sentences, and grammar.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {UNITS.map((unit) => (
                <div 
                  key={unit.id}
                  onClick={() => handleUnitSelect(unit)}
                  className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                >
                  <div className={`h-32 bg-gradient-to-br ${getGradient(unit.id)} p-6 flex flex-col justify-between`}>
                    <span className="text-white/90 font-semibold uppercase tracking-wider text-sm">Unit {unit.id}</span>
                    <h2 className="text-white font-bold text-2xl truncate shadow-black/10 drop-shadow-md">{unit.subtitle}</h2>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 text-sm mb-6 line-clamp-2">{unit.description}</p>
                    <div className="flex items-center justify-between">
                       <div className="flex space-x-2">
                          <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-medium">{unit.vocabulary.length} Words</span>
                          <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-medium">{unit.grammar.length} Grammar Points</span>
                       </div>
                       <span className="text-blue-600 group-hover:translate-x-1 transition-transform">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                       </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          selectedUnit && <UnitView unit={selectedUnit} onBack={handleBack} />
        )}
      </main>
    </div>
  );
}

function getGradient(id: number): string {
  const gradients = [
    'from-blue-500 to-indigo-600',
    'from-emerald-500 to-teal-600',
    'from-orange-400 to-red-500',
    'from-violet-500 to-purple-600',
    'from-pink-500 to-rose-600',
    'from-cyan-500 to-blue-600',
  ];
  return gradients[(id - 1) % gradients.length];
}

export default App;