import { useState } from 'react'
import './App.css'
import AddTodo from "../src/components/AddTodo"
import Todos from './components/Todos.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Hello ReduxToolKit</h1>
    <AddTodo />
    <Todos />
    </>
  )
}

export default App
