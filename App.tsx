import React, 'react';
import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageProcessor } from './components/ImageProcessor';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [processedImageUrl, setProcessedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setOriginalImage(file);
    setProcessedImageUrl(null);
    setError(null);
  };

  const handleReset = () => {
    setOriginalImage(null);
    setProcessedImageUrl(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-gray-100">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 flex items-center justify-center">
        <ImageProcessor
          originalImage={originalImage}
          processedImageUrl={processedImageUrl}
          isLoading={isLoading}
          error={error}
          setOriginalImage={setOriginalImage}
          setProcessedImageUrl={setProcessedImageUrl}
          setIsLoading={setIsLoading}
          setError={setError}
          onImageUpload={handleImageUpload}
          onReset={handleReset}
        />
      </main>
      <Footer />
    </div>
  );
};

export default App;
