import clsx from "clsx";
import type { TodoModel } from "../../models/todo.model"

interface TodoListItemProps {
    todo: TodoModel;
    toggleTodo: () => void;
    deleteTodo: () => void;
}


export const TodoListItem = ({todo, toggleTodo, deleteTodo}: TodoListItemProps) => {
    return (
           <li key={todo.id} className="flex items-center justify-between gap-2 p-2 bg-gray-100 rounded">
          <div className="flex items-center gap-2">
            <i className={clsx('fa',  todo.done ? 'fa-check text-green-600' : 'fa-clock-o text-yellow-500' )}></i>
            <span>{todo.text}</span>
          </div>
          <div className="flex gap-2">
            <button onClick={toggleTodo} className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">
              Toggle
            </button>
            <button onClick={deleteTodo} className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">
              Delete
            </button>
          </div>
        </li>
    )
}