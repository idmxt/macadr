
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-white dark:bg-gray-800 text-center p-4 border-t dark:border-gray-700 shadow-inner">
      <p className="text-sm text-gray-600 dark:text-gray-400">
        &copy; {currentYear} Компьютерлік Желілер Оқулығы. Барлық құқықтар қорғалған.
      </p>
    </footer>
  );
};

export default Footer;
