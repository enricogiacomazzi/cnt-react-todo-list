import type { TodoModel } from "../../models/todo.model"
import { TodoListItem } from "./TodoListItem";

interface TodoListProps {
    todos: Array<TodoModel>;
    toggleTodo: (todo: TodoModel) => void;
    deleteTodo: (todo: TodoModel) => void;
}



export const TodoList = ({todos, toggleTodo, deleteTodo}: TodoListProps) => {
    return (
        <ul className="space-y-2 my-4 mx-8">
            {todos.map(t => <TodoListItem 
                                key={t.id} 
                                todo={t} 
                                toggleTodo={() => toggleTodo(t)} 
                                deleteTodo={() => deleteTodo(t)} 
                            />
            )}
        </ul>
    )
}