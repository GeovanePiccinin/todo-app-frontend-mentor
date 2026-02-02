import { http, HttpResponse, delay } from "msw";
import type { Todo } from "../todos/domain/todo.entity";

let isAuthenticated = false;

let todos: Todo[] = [
  {
    id: "1",
    text: "Learn Testing",
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

export const handlers = [
  http.post("/login", async ({ request }) => {
    const body = (await request.json()) as {
      email: string;
      password: string;
    };

    if (body.email === "teste@email.com" && body.password === "teste123456") {
      isAuthenticated = true;
      return HttpResponse.json({ ok: true });
    }

    return new HttpResponse("Unauthorized", { status: 401 });
  }),

  http.get("/todos", async () => {
    if (!isAuthenticated) {
      return new HttpResponse("Unauthorized", { status: 401 });
    }
    await delay(1000);
    return HttpResponse.json(todos);
  }),

  http.post("/todos", async ({ request }) => {
    const body = (await request.json()) as { title: string };

    const todo: Todo = {
      id: crypto.randomUUID(),
      text: body.title,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    todos.push(todo);
    return HttpResponse.json(todo, { status: 201 });
  }),

  http.patch("/todos/:id", ({ params }) => {
    const { id } = params as { id: string };
    const todo = todos.find((t) => t.id === id);

    if (!todo) {
      return new HttpResponse("Not Found", { status: 404 });
    }

    todo.completed = !todo.completed;
    return HttpResponse.json(todo);
  }),

  http.delete("/todos/:id", ({ params }) => {
    const { id } = params as { id: string };
    todos = todos.filter((t) => t.id !== id);
    return new HttpResponse(null, { status: 204 });
  }),
];

export function resetTestState() {
  isAuthenticated = false;
  todos = [
    {
      id: "1",
      text: "Learn Testing",
      completed: false,
      createdAt: new Date().toISOString(),
    },
  ];
}
