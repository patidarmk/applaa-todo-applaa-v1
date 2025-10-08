import React from 'react';
import { Todo } from '@/data/todos';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Edit, 
  Trash2, 
  Calendar,
  AlertCircle,
  AlertTriangle,
  Info
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface TodoItemProps {
  todo: Todo;
  onToggleComplete: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

const priorityConfig = {
  high: { icon: AlertCircle, color: 'text-red-500', bgColor: 'bg-red-50' },
  medium: { icon: AlertTriangle, color: 'text-yellow-500', bgColor: 'bg-yellow-50' },
  low: { icon: Info, color: 'text-blue-500', bgColor: 'bg-blue-50' }
};

export default function TodoItem({ todo, onToggleComplete, onEdit, onDelete }: TodoItemProps) {
  const PriorityIcon = priorityConfig[todo.priority].icon;

  return (
    <Card className={cn(
      "p-4 mb-3 transition-all duration-200 hover:shadow-md",
      todo.completed && "opacity-75 bg-gray-50"
    )}>
      <div className="flex items-start gap-3">
        <Checkbox
          checked={todo.completed}
          onCheckedChange={() => onToggleComplete(todo.id)}
          className="mt-1"
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className={cn(
              "font-semibold text-lg text-gray-900",
              todo.completed && "line-through text-gray-500"
            )}>
              {todo.title}
            </h3>
            <div className="flex items-center gap-2 flex-shrink-0">
              <Badge variant="outline" className={cn(
                "text-xs",
                priorityConfig[todo.priority].bgColor,
                priorityConfig[todo.priority].color
              )}>
                <PriorityIcon className="w-3 h-3 mr-1" />
                {todo.priority}
              </Badge>
              <Badge variant="secondary" className="text-xs">
                {todo.category}
              </Badge>
            </div>
          </div>
          
          {todo.description && (
            <p className={cn(
              "text-gray-600 mt-1 text-sm",
              todo.completed && "line-through"
            )}>
              {todo.description}
            </p>
          )}
          
          <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {todo.createdAt.toLocaleDateString()}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-1 flex-shrink-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(todo)}
            className="h-8 w-8 p-0"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(todo.id)}
            className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}