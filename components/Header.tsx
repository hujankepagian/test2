
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center py-6 md:py-8 w-full">
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-sky-500">
        Image to Text Converter
      </h1>
      <p className="mt-3 text-lg text-slate-600">
        Instantly extract text from your images with the power of Gemini.
      </p>
    </header>
  );
};
