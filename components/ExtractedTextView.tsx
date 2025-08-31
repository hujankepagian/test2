
import React, { useState, useCallback } from 'react';

interface ExtractedTextViewProps {
  text: string;
}

export const ExtractedTextView: React.FC<ExtractedTextViewProps> = ({ text }) => {
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  }, [text]);

  return (
    <div className="mt-8 w-full">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold text-slate-700">Extracted Text</h2>
        <button
          onClick={handleCopy}
          className="px-4 py-2 text-sm font-medium text-white bg-sky-600 rounded-md hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors duration-200 flex items-center"
        >
          {isCopied ? (
             <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Copied!
             </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>
      <div className="w-full p-4 bg-slate-100 border border-slate-200 rounded-lg min-h-[150px] max-h-96 overflow-y-auto">
        <pre className="whitespace-pre-wrap break-words font-sans text-slate-800">{text}</pre>
      </div>
    </div>
  );
};
