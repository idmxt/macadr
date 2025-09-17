
import React from 'react';
import type { Topic } from '../types';

interface SidebarProps {
  topics: Topic[];
  selectedTopicId: string;
  onSelectTopic: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ topics, selectedTopicId, onSelectTopic }) => {
  return (
    <aside className="w-full md:w-64 bg-white dark:bg-gray-800 p-4 border-r dark:border-gray-700 md:h-[calc(100vh-100px)]">
      <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">Тақырыптар</h2>
      <nav>
        <ul>
          {topics.map((topic) => (
            <li key={topic.id} className="mb-2">
              <button
                onClick={() => onSelectTopic(topic.id)}
                className={`w-full text-left px-4 py-2 rounded-md transition-colors duration-200 ${
                  selectedTopicId === topic.id
                    ? 'bg-blue-500 text-white font-semibold shadow'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {topic.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
