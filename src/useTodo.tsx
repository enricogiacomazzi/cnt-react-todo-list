import { useEffect, useState } from "react"
import type { TodoModel } from "./models/todo.model";
import { addTodo, deleteTodo, editTodo, getTodos } from "./todo.service";



export const useTodo = () => {
    const [todos, setTodos] = useState<TodoModel[]>([]);
    const [error, setError] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);

    // useEffect(() => {
    //     setLoading(true);
    //     getTodos()
    //         .then(data => {
    //             setTodos(data);
    //             setError(false);
    //         })
    //         .catch(() => {
    //             setTodos([]);
    //             setError(true);
    //         })
    //         .finally(() => {
    //             setLoading(false);
    //         });
    // }, []);

    const add = async (text: string) => {
        const added = await addTodo({text, done: false});
        setTodos(s => [...s, added]);
    }

    const toggleTodo = async (todo: TodoModel) => {
        const edited = await editTodo({...todo, done: !todo.done});
        setTodos(s => s.map(t => t.id === edited.id ? edited : t));
    }

    const del = async (todo: TodoModel) => {
        await deleteTodo(todo);
        setTodos(s => s.filter(t => t.id !== todo.id));
    }


    return {
        todos, 
        error, 
        loading,
        addTodo: add,
        toggleTodo,
        deleteTodo: del
    }
}