export type Status = 'pending' | 'in_progress' | 'completed' | 'on_hold' | 'cancelled';
export type Priority = 'low' | 'medium' | 'high';

export interface Todo {
    id: number;
    title: string;
    description?: string;
    status: Status;
    priority: Priority;
    due_date?: string;
    completed_at?: string;
    created_at: string;
    updated_at: string;
}

export interface TodoCreateData {
    title: string;
    description?: string;
    status?: Status;
    priority?: Priority;
    due_date?: string;
}

export interface TodoUpdateData {
    id: number;
    title?: string;
    description?: string;
    status?: Status;
    priority?: Priority;
    due_date?: string;
}

export interface TodoResponse {
    todo: Todo;
    message: string;
}

export interface TodoListResponse {
    todos: Todo[];
    message?: string;
}
