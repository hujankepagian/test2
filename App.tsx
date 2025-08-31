
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ExtractedTextView } from './components/ExtractedTextView';
import { Loader } from './components/Loader';
import { Footer } from './components/Footer';
import { extractTextFromImage } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [extractedText, setExtractedText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleImageSelect = useCallback((file: File) => {
    setImageFile(file);
    setExtractedText('');
    setError('');
    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);
  }, []);

  const handleClear = useCallback(() => {
    setImageFile(null);
    setImagePreview(null);
    setExtractedText('');
    setError('');
    // Revoke the object URL to free up memory
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
  }, [imagePreview]);

  const handleExtract = useCallback(async () => {
    if (!imageFile) {
      setError('Please select an image file first.');
      return;
    }

    setIsLoading(true);
    setError('');
    setExtractedText('');

    try {
      const { base64, mimeType } = await fileToBase64(imageFile);
      const text = await extractTextFromImage(base64, mimeType);
      if (text.trim()) {
        setExtractedText(text);
      } else {
        setError('No text could be extracted from the image, or the image contains no text.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [imageFile]);

  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      const items = event.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.kind === 'file' && item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            handleImageSelect(file);
            event.preventDefault(); // Prevent default paste action
            break; // Stop after handling the first image
          }
        }
      }
    };

    window.addEventListener('paste', handlePaste);

    return () => {
      window.removeEventListener('paste', handlePaste);
    };
  }, [handleImageSelect]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-between text-slate-800 font-sans p-4">
      <Header />
      <main className="w-full max-w-4xl mx-auto flex-grow flex flex-col items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl shadow-slate-200 w-full p-6 md:p-10 transition-all duration-300">
          <ImageUploader 
            onImageSelect={handleImageSelect} 
            imagePreview={imagePreview}
            onClear={handleClear}
          />

          <div className="mt-6 text-center">
            <button
              onClick={handleExtract}
              disabled={!imageFile || isLoading}
              className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-md hover:bg-indigo-700 disabled:bg-slate-400 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all duration-300 ease-in-out transform hover:scale-105 disabled:scale-100"
            >
              {isLoading ? 'Extracting...' : 'Extract Text'}
            </button>
          </div>
          
          {isLoading && <Loader />}
          
          {error && (
            <div className="mt-6 p-4 bg-red-100 text-red-700 border border-red-300 rounded-lg text-center">
              <strong>Error:</strong> {error}
            </div>
          )}
          
          {extractedText && !isLoading && (
            <ExtractedTextView text={extractedText} />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
