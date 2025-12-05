import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import './App.css';
import { ErrorMsg } from './components/ErrorMsg';
import { Loader } from './components/Loader';
import { AddTodo } from './components/todo-list/AddTodo';
import { TodoList } from './components/todo-list/TodoList';
import { useTodo } from './useTodo';
import { editTodo, getTodos } from './todo.service';
import type { TodoModel } from './models/todo.model';
import { Increment } from './components/Increment';


function App() {
  const client = useQueryClient()
  const {isLoading, isError, data} = useQuery<TodoModel[]>({queryKey: ['todos'], queryFn: getTodos});
  const {mutate: toggleTodo} = useMutation<TodoModel, any, TodoModel>({
    mutationKey: ['toggleTodo'], 
    mutationFn:  (todo) => editTodo({...todo, done: !todo.done}),
    onSuccess: (edited) => {
      //client.invalidateQueries({queryKey: ['todos']});
      client.setQueryData<TodoModel[]>(['todos'], (state) => (state ?? []).map(t => t.id === edited.id ? edited : t))
    }
  })

  const {addTodo, deleteTodo} = useTodo();


  if(isLoading) {
    return <Loader />
  }

  if(isError) {
       return <ErrorMsg message="C'è stato un problema..." />
  }

  return (
    <>
        <TodoList todos={data!} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
        <AddTodo addTodo={addTodo} />
        <Increment />
    </>
  )
}

export default App
