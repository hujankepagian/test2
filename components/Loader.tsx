
import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex justify-center items-center py-8">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-t-2 border-indigo-600"></div>
      <p className="ml-4 text-slate-600 font-medium">Analyzing image...</p>
    </div>
  );
};
