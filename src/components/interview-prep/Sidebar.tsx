'use client';

import React from 'react';
import { TabType } from '@/types';
import { 
  BookOpen, 
  History, 
  BarChart3, 
  Settings,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'practice' as TabType, label: 'Practice', icon: BookOpen },
    { id: 'history' as TabType, label: 'History', icon: History },
    { id: 'stats' as TabType, label: 'Statistics', icon: BarChart3 },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-full flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-primary" />
          Interview Prep
        </h1>
        <p className="text-sm text-gray-600 mt-1">Master your interview skills</p>
      </div>
      
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors hover:bg-primary/10 cursor-pointer w-full text-left ${
                  activeTab === tab.id 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
                {activeTab === tab.id && (
                  <ChevronRight className="w-4 h-4 ml-auto" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
      
      <div className="p-4 border-t border-gray-200">
        <button className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors hover:bg-primary/10 cursor-pointer w-full text-left text-gray-600 hover:text-gray-900">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;