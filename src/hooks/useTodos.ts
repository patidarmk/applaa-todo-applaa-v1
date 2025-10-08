import { useState, useEffect } from 'react';
import { Todo, initialTodos } from '@/data/todos';
import { showSuccess, showError } from '@/utils/toast';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  // Load todos from localStorage on mount
  useEffect(() => {
    const loadTodos = () => {
      try {
        const stored = localStorage.getItem('todos');
        if (stored) {
          const parsedTodos = JSON.parse(stored).map((todo: any) => ({
            ...todo,
            createdAt: new Date(todo.createdAt)
          }));
          setTodos(parsedTodos);
        } else {
          // Initialize with mock data if no stored todos
          setTodos(initialTodos);
          localStorage.setItem('todos', JSON.stringify(initialTodos));
        }
      } catch (error) {
        console.error('Error loading todos:', error);
        setTodos(initialTodos);
      } finally {
        setLoading(false);
      }
    };

    loadTodos();
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos, loading]);

  const addTodo = (title: string, description: string, priority: Todo['priority'], category: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      title,
      description,
      completed: false,
      createdAt: new Date(),
      priority,
      category
    };
    setTodos(prev => [newTodo, ...prev]);
    showSuccess('Todo added successfully!');
  };

  const updateTodo = (id: string, updates: Partial<Todo>) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, ...updates } : todo
    ));
    showSuccess('Todo updated successfully!');
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
    showSuccess('Todo deleted successfully!');
  };

  const toggleComplete = (id: string) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const clearCompleted = () => {
    setTodos(prev => prev.filter(todo => !todo.completed));
    showSuccess('Completed todos cleared!');
  };

  return {
    todos,
    loading,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleComplete,
    clearCompleted
  };
}