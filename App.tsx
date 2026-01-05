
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
    if (isRefreshing) return;
    
    setIsVisible(false);
    setIsRefreshing(true);
    
    setTimeout(() => {
      let nextVerse;
      const totalVerses = VERSES.length;
      
      // Loop para garantir que não repita o mesmo versículo consecutivamente
      do {
        const randomIndex = Math.floor(Math.random() * totalVerses);
        nextVerse = VERSES[randomIndex];
      } while (currentVerse && nextVerse.id === currentVerse.id && totalVerses > 1);

      setCurrentVerse(nextVerse);
      setIsVisible(true);
      setIsRefreshing(false);
    }, 450);
  }, [currentVerse, isRefreshing]);

  useEffect(() => {
    getRandomVerse();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-4 md:p-8">
      {/* Header */}
      <header className="w-full max-w-2xl text-center pt-4 md:pt-8 animate-fade-in">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="bg-red-500 p-1.5 rounded-full shadow-lg shadow-red-200">
            <Heart className="text-white fill-white" size={20} />
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Jean te ajuda com um versículo
          </h1>
        </div>
        <div className="h-1 w-24 bg-yellow-400 mx-auto rounded-full mb-2"></div>
        <p className="text-gray-500 font-medium text-sm md:text-base">Inspirando o seu dia com a Palavra</p>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center w-full max-w-xl py-8">
        {currentVerse && (
          <VerseCard verse={currentVerse} isVisible={isVisible} />
        )}

        <div className="mt-10 w-full flex justify-center">
          <button
            onClick={getRandomVerse}
            disabled={isRefreshing}
            className={`
              group flex items-center gap-3 px-10 py-5 bg-yellow-400 hover:bg-yellow-500 
              text-gray-900 font-extrabold rounded-2xl shadow-[0_8px_0_0_#ca8a04] 
              transition-all hover:translate-y-[-2px] hover:shadow-[0_10px_0_0_#ca8a04]
              active:translate-y-[4px] active:shadow-[0_4px_0_0_#ca8a04]
              disabled:opacity-50 disabled:translate-y-0
              ${isRefreshing ? 'cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            {isRefreshing ? (
              <RefreshCw className="animate-spin" size={24} />
            ) : (
              <Sparkles className="group-hover:rotate-12 transition-transform" size={24} />
            )}
            <span className="text-lg uppercase tracking-tight">Retirar Versículo</span>
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-2xl text-center pb-8 pt-4">
        <div className="flex flex-col items-center gap-3">
          <div className="text-gray-300 flex gap-1">
             {[...Array(3)].map((_, i) => <Heart key={i} size={12} className="fill-current" />)}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-widest">
            <span>Bolacha Pedagógica</span>
            <span className="w-1 h-1 bg-gray-300 rounded-full hidden sm:block"></span>
            <span>Versículos na Lata</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
