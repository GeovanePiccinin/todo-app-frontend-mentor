import { createContext, useCallback, useMemo } from "react";
import type{ Todo } from "./types";
const TodoContext = createContext<>(null)

export function TodoProvider({children}: Props) {
    const [todos, setTodos] = useState<Todo[]>([])
    const activeTodos = useMemo(
        ()=>todos.filter((t: Todo) => !t.completed),
        [todos]
    )

    const addTodo = useCallback(async(text:string) => {
        const todo = await createTodo(text)
        setTodos((prev) => [...prev, todo])
    },[])
    return (
        <TodoContext.Provider value={{todos, activeTodos, addTodo}}>
{children}
</TodoContext.Provider>
    )
}