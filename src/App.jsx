import { useState } from 'react'
import './App.css'
import { Provider } from 'react-redux'
import Todos from './components/todos'
import AddTodo from './components/AddTodo'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1 style={{textAlign:'center'}}>Redux Toolkit Project</h1>
    <AddTodo/>
    <Todos/>
    </>
  )
}

export default App
