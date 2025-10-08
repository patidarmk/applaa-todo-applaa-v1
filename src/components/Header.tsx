import React from 'react';
import { Button } from '@/components/ui/button';
import { Plus, CheckSquare, ListTodo } from 'lucide-react';

interface HeaderProps {
  onAddTodo: () => void;
  completedCount: number;
  totalCount: number;
}

export default function Header({ onAddTodo, completedCount, totalCount }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl shadow-lg border-b border-gray-200/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <ListTodo className="text-white w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
                TaskMaster
              </h1>
              <p className="text-sm text-gray-500">
                {completedCount} of {totalCount} tasks completed
              </p>
            </div>
          </div>
          
          <Button onClick={onAddTodo} className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Task
          </Button>
        </div>
      </div>
    </header>
  );
}