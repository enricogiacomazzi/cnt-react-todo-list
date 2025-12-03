import './App.css';
import { ErrorMsg } from './components/ErrorMsg';
import { Loader } from './components/Loader';
import { AddTodo } from './components/todo-list/AddTodo';
import { TodoList } from './components/todo-list/TodoList';
import { useTodo } from './useTodo';


function App() {
  const {todos, loading, error, addTodo, toggleTodo, deleteTodo} = useTodo();

  if(loading) {
    return <Loader />
  }

  if(error) {
       return <ErrorMsg message="C'è stato un problema..." />
  }

  return (
    <>
        <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
        <AddTodo addTodo={addTodo} />
    </>
  )
}

export default App
