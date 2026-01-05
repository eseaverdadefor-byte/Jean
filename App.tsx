
import React, { useState, useCallback, useEffect } from 'react';
import { VERSES } from './constants/verses';
import { BibleVerse } from './types';
import VerseCard from './components/VerseCard';
import { Sparkles, RefreshCw, Heart } from 'lucide-react';

const App: React.FC = () => {
  const [currentVerse, setCurrentVerse] = useState<BibleVerse | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const getRandomVerse = useCallback(() => {
    setIsVisible(false);
    setIsRefreshing(true);
    
    // Slight delay to allow fade out animation
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * VERSES.length);
      const nextVerse = VERSES[randomIndex];
      
      // Ensure we don't show the same verse twice in a row if there's more than one
      if (currentVerse && nextVerse.id === currentVerse.id && VERSES.length > 1) {
        getRandomVerse();
        return;
      }

      setCurrentVerse(nextVerse);
      setIsVisible(true);
      setIsRefreshing(false);
    }, 400);
  }, [currentVerse]);

  // Initial load
  useEffect(() => {
    getRandomVerse();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen grid-bg flex flex-col items-center justify-between p-6">
      {/* Header */}
      <header className="w-full max-w-2xl text-center pt-8 pb-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Heart className="text-red-500 fill-red-500" size={24} />
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Jean te ajuda com um versículo
          </h1>
        </div>
        <p className="text-gray-600 font-medium">Palavras de vida para o seu dia a dia</p>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center w-full max-w-xl">
        {currentVerse && (
          <VerseCard verse={currentVerse} isVisible={isVisible} />
        )}

        <div className="mt-12 w-full flex justify-center">
          <button
            onClick={getRandomVerse}
            disabled={isRefreshing}
            className={`
              flex items-center gap-3 px-8 py-4 bg-yellow-400 hover:bg-yellow-500 
              text-gray-900 font-bold rounded-full shadow-lg transition-all 
              hover:shadow-xl active:scale-95 disabled:opacity-50
              ${isRefreshing ? 'cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            {isRefreshing ? (
              <RefreshCw className="animate-spin" size={24} />
            ) : (
              <Sparkles className="animate-pulse" size={24} />
            )}
            <span className="text-lg">Novo Versículo</span>
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-2xl text-center pb-8 pt-4">
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-gray-500 italic">
            "Lâmpada para os meus pés é a tua palavra, e luz para o meu caminho."
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-400 font-medium uppercase tracking-widest mt-4">
            <span>Inspirado por Bolacha Pedagógica</span>
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            <span>Versículos na Lata</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
