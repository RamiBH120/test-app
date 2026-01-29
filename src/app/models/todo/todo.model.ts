export interface Todo {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  endDate: Date;
  completed: boolean;
  createdAt: Date;
}

export interface CreateTodoDto {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  endDate: Date;
}

export interface UpdateTodoDto {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  endDate: Date;
}