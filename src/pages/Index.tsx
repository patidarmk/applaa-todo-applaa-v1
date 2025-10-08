import React, { useState, useMemo } from 'react';
import { useTodos } from '@/hooks/useTodos';
import Header from '@/components/Header';
import TodoItem from '@/components/TodoItem';
import TodoForm from '@/components/TodoForm';
import TodoFilters from '@/components/TodoFilters';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, CheckCircle2, Circle, Filter } from 'lucide-react';
import { Todo } from '@/data/todos';

const Index = () => {
  const { todos, loading, addTodo, updateTodo, deleteTodo, toggleComplete, clearCompleted } = useTodos();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Filter todos based on search and filters
  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      const matchesSearch = todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           todo.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || todo.category === categoryFilter;
      const matchesPriority = priorityFilter === 'all' || todo.priority === priorityFilter;
      const matchesStatus = statusFilter === 'all' || 
                           (statusFilter === 'completed' && todo.completed) ||
                           (statusFilter === 'active' && !todo.completed);
      
      return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
    });
  }, [todos, searchTerm, categoryFilter, priorityFilter, statusFilter]);

  const completedCount = todos.filter(todo => todo.completed).length;
  const activeCount = todos.filter(todo => !todo.completed).length;

  const handleAddTodo = () => {
    setEditingTodo(null);
    setIsFormOpen(true);
  };

  const handleEditTodo = (todo: Todo) => {
    setEditingTodo(todo);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (title: string, description: string, priority: Todo['priority'], category: string) => {
    if (editingTodo) {
      updateTodo(editingTodo.id, { title, description, priority, category });
    } else {
      addTodo(title, description, priority, category);
    }
    setIsFormOpen(false);
    setEditingTodo(null);
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setCategoryFilter('all');
    setPriorityFilter('all');
    setStatusFilter('all');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onAddTodo={handleAddTodo} completedCount={completedCount} totalCount={todos.length} />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Your Tasks</h2>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <Circle className="w-4 h-4" />
                {activeCount} active
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                {completedCount} completed
              </span>
            </div>
          </div>
          
          <TodoFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            categoryFilter={categoryFilter}
            onCategoryChange={setCategoryFilter}
            priorityFilter={priorityFilter}
            onPriorityChange={setPriorityFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            onClearFilters={handleClearFilters}
          />
        </div>

        {filteredTodos.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="max-w-md mx-auto">
              <Circle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {todos.length === 0 ? 'No tasks yet' : 'No tasks match your filters'}
              </h3>
              <p className="text-gray-600 mb-6">
                {todos.length === 0 
                  ? 'Get started by adding your first task!' 
                  : 'Try adjusting your search or filter criteria.'}
              </p>
              <Button onClick={handleAddTodo}>
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Task
              </Button>
            </div>
          </Card>
        ) : (
          <div className="space-y-3">
            {filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggleComplete={toggleComplete}
                onEdit={handleEditTodo}
                onDelete={deleteTodo}
              />
            ))}
          </div>
        )}

        {completedCount > 0 && (
          <div className="mt-8 text-center">
            <Button
              variant="outline"
              onClick={clearCompleted}
              className="text-red-600 hover:text-red-700"
            >
              Clear {completedCount} Completed Tasks
            </Button>
          </div>
        )}
      </main>

      <TodoForm
        open={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingTodo(null);
        }}
        onSubmit={handleFormSubmit}
        editingTodo={editingTodo}
      />

      <MadeWithApplaa />
    </div>
  );
};

export default Index;