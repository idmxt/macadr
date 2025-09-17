import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Content from './components/Content';
import Footer from './components/Footer';
import Navigation from './components/Navigation';
import { TOPICS } from './constants/topics';
import type { Topic } from './types';

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);

  const goToNextSlide = useCallback(() => {
    setCurrentSlideIndex((prevIndex) => Math.min(prevIndex + 1, TOPICS.length - 1));
  }, []);

  const goToPrevSlide = useCallback(() => {
    setCurrentSlideIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  }, []);

  const activeSlide = TOPICS[currentSlideIndex];

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 overflow-hidden">
      <Header />
      <main className="flex-1 flex items-center justify-center p-4 md:p-8">
        {activeSlide ? (
          <Content topic={activeSlide} slideKey={currentSlideIndex} />
        ) : (
          <div className="text-center text-xl">Слайд табылмады.</div>
        )}
      </main>
      <Navigation
        currentSlide={currentSlideIndex}
        totalSlides={TOPICS.length}
        goToPrevSlide={goToPrevSlide}
        goToNextSlide={goToNextSlide}
      />
      <Footer />
    </div>
  );
};

export default App;