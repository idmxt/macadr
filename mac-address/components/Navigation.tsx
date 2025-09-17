import React from 'react';

interface NavigationProps {
  currentSlide: number;
  totalSlides: number;
  goToPrevSlide: () => void;
  goToNextSlide: () => void;
}

const Navigation: React.FC<NavigationProps> = ({
  currentSlide,
  totalSlides,
  goToPrevSlide,
  goToNextSlide,
}) => {
  const progressPercentage = totalSlides > 1 ? ((currentSlide) / (totalSlides - 1)) * 100 : 0;

  return (
    <div className="w-full bg-white dark:bg-gray-800 p-4 shadow-inner border-t dark:border-gray-700">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-2">
            <button
              onClick={goToPrevSlide}
              disabled={currentSlide === 0}
              className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-md shadow hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              aria-label="Алдыңғы слайд"
            >
              Алдыңғы
            </button>
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {currentSlide + 1} / {totalSlides}
            </span>
            <button
              onClick={goToNextSlide}
              disabled={currentSlide === totalSlides - 1}
              className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-md shadow hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              aria-label="Келесі слайд"
            >
              Келесі
            </button>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
          <div
            className="bg-blue-600 h-2.5 rounded-full transition-all duration-300 ease-in-out"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Navigation;
