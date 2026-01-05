
import React, { useState } from 'react';
import { BibleVerse } from '../types';
import { Copy, Check } from 'lucide-react';

interface VerseCardProps {
  verse: BibleVerse;
  isVisible: boolean;
}

const VerseCard: React.FC<VerseCardProps> = ({ verse, isVisible }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const fullText = `${verse.text} (${verse.reference})`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className={`relative transition-all duration-700 ease-out transform w-full max-w-md ${
        isVisible ? 'opacity-100 scale-100 rotate-0 translate-y-0' : 'opacity-0 scale-95 -rotate-2 translate-y-4'
      }`}
    >
      {/* Tape effects */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 bg-gray-800/20 rotate-1 z-20 backdrop-blur-sm border border-white/10"></div>
      
      {/* Card Body */}
      <div className="bg-white paper-texture p-8 md:p-12 rounded-sm shadow-2xl border border-gray-100 flex flex-col justify-center items-center text-center relative overflow-hidden">
        <div className="absolute top-2 right-2">
           <button 
             onClick={handleCopy}
             title="Copiar versículo"
             className="p-2 text-gray-400 hover:text-yellow-600 transition-colors"
           >
             {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
           </button>
        </div>

        <h2 className="text-sm font-black text-gray-400 mb-6 uppercase tracking-[0.2em] border-b border-yellow-200 pb-1">
          {verse.reference}
        </h2>
        
        <p className="text-2xl md:text-3xl font-handwriting text-gray-800 leading-snug">
          {verse.text}
        </p>
      </div>

      {/* Decorative Shadow for "lifted" paper look */}
      <div className="absolute inset-0 bg-black/5 -z-10 blur-xl translate-y-4 scale-95 rounded-full"></div>
    </div>
  );
};

export default VerseCard;
