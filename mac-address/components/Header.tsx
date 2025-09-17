import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex items-center border-b dark:border-gray-700">
       <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v11.494m-9-5.747h18" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12a8.25 8.25 0 0116.5 0M3.75 12a8.25 8.25 0 0016.5 0" />
      </svg>
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white">MAC-адрес және ARP</h1>
    </header>
  );
};

export default Header;