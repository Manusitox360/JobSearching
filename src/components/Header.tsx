import React from 'react';
import { Briefcase } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-green-600 text-white shadow-md py-6 px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Briefcase className="w-8 h-8" />
          <h1 className="text-2xl font-bold tracking-tight">Job Searching App 💼</h1>
        </div>
        <nav aria-label="Main Navigation">
          <span className="text-sm bg-green-700 px-3 py-1.5 rounded-full font-medium">
            Active Tracker
          </span>
        </nav>
      </div>
    </header>
  );
};
