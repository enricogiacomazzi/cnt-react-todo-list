import { useSelector } from "react-redux";
import type { TodoModel } from "../../models/todo.model"
import { TodoListItem } from "./TodoListItem";
import { counterSlice } from "../../store/counter";

interface TodoListProps {
    todos: Array<TodoModel>;
    toggleTodo: (todo: TodoModel) => void;
    deleteTodo: (todo: TodoModel) => void;
}



export const TodoList = ({todos, toggleTodo, deleteTodo}: TodoListProps) => {
    const state = useSelector(counterSlice.selectors.pippo);

    console.log('render');
    return (
        <ul className="space-y-2 my-4 mx-8">
            <li>counter: {state}</li>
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