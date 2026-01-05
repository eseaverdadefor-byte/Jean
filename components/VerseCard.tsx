
import React from 'react';
import { BibleVerse } from '../types';

interface VerseCardProps {
  verse: BibleVerse;
  isVisible: boolean;
}

const VerseCard: React.FC<VerseCardProps> = ({ verse, isVisible }) => {
  return (
    <div 
      className={`relative transition-all duration-700 transform ${
        isVisible ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-90 -rotate-3'
      }`}
    >
      {/* Tape effects */}
      <div className="absolute -top-3 -left-3 w-12 h-12 bg-gray-800 rotate-[-45deg] z-10 opacity-80 shadow-sm"></div>
      <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-gray-800 rotate-[-45deg] z-10 opacity-80 shadow-sm"></div>

      {/* Card Body */}
      <div className="bg-white p-8 md:p-12 rounded-sm shadow-xl border-2 border-gray-100 max-w-md w-full min-h-[250px] flex flex-col justify-center items-center text-center">
        <h2 className="text-xl font-bold text-gray-800 mb-6 uppercase tracking-wider border-b-2 border-yellow-400 pb-2">
          {verse.reference}
        </h2>
        <p className="text-2xl md:text-3xl font-handwriting text-gray-700 leading-relaxed">
          "{verse.text}"
        </p>
      </div>
    </div>
  );
};

export default VerseCard;
