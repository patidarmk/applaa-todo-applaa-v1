export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
  priority: 'low' | 'medium' | 'high';
  category: string;
}

export const initialTodos: Todo[] = [
  {
    id: '1',
    title: 'Complete project documentation',
    description: 'Write comprehensive documentation for the new feature including API endpoints and usage examples',
    completed: false,
    createdAt: new Date('2024-01-15'),
    priority: 'high',
    category: 'Work'
  },
  {
    id: '2',
    title: 'Review pull requests',
    description: 'Check and approve pending pull requests from the development team',
    completed: true,
    createdAt: new Date('2024-01-14'),
    priority: 'medium',
    category: 'Work'
  },
  {
    id: '3',
    title: 'Grocery shopping',
    description: 'Buy milk, bread, eggs, and fresh vegetables for the week',
    completed: false,
    createdAt: new Date('2024-01-13'),
    priority: 'low',
    category: 'Personal'
  },
  {
    id: '4',
    title: 'Gym workout',
    description: 'Complete upper body workout routine including bench press and pull-ups',
    completed: false,
    createdAt: new Date('2024-01-12'),
    priority: 'medium',
    category: 'Health'
  },
  {
    id: '5',
    title: 'Call dentist',
    description: 'Schedule appointment for annual dental checkup',
    completed: true,
    createdAt: new Date('2024-01-11'),
    priority: 'low',
    category: 'Health'
  },
  {
    id: '6',
    title: 'Update portfolio website',
    description: 'Add recent projects and update skills section with new technologies',
    completed: false,
    createdAt: new Date('2024-01-10'),
    priority: 'high',
    category: 'Personal'
  }
];

export const categories = ['Work', 'Personal', 'Health', 'Education', 'Finance', 'Other'];