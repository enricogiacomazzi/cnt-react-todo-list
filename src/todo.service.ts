import axios from "axios";
import type { TodoModel } from "./models/todo.model";

const baseUrl = 'http://localhost:3000/todos';

const delay = (time: number) => new Promise<void>(r => {
    setTimeout(() => r(), time);
});



export const getTodos = async () => {
    const res = await axios.get<TodoModel[]>(baseUrl);
    // await delay(2000);
    return res.data;
}

export const getTodoById = async (id: TodoModel['id']) => {
    const res = await axios.get<TodoModel>(`${baseUrl}/${id}`);
    return res.data;
}

export const addTodo = async (todo: Omit<TodoModel, 'id'>) => {
    const res = await axios.post<TodoModel>(baseUrl, todo);
    return res.data;
}

export const editTodo = async (todo: TodoModel) => {
    const res = await axios.put<TodoModel>(`${baseUrl}/${todo.id}`, todo);
    return res.data;
}

export const deleteTodo = async (todo: TodoModel) => {
    await axios.delete<TodoModel>(`${baseUrl}/${todo.id}`);
}