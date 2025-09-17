import React from 'react';
import type { Topic } from '../types';

interface ContentProps {
  topic: Topic;
  slideKey: number;
}

const Content: React.FC<ContentProps> = ({ topic, slideKey }) => {
  return (
    <article key={slideKey} className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-2xl w-full max-w-7xl h-[75vh] flex flex-col justify-center items-center animate-fade-in">
      <div className="prose prose-lg dark:prose-invert max-w-none text-center">
        {topic.content}
      </div>
    </article>
  );
};

export default Content;
