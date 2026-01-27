export type TodoId = string;
export interface Todo {
  id: TodoId;
  text: string;
  completed: boolean;
  createdAt: string;
}

export type TodoFilter = "all" | "active" | "completed";
