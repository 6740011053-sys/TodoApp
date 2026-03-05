"use client"
import { useEffect, useState, ChangeEventHandler } from "react"

const IndexPage = () => {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState<any[]>([])

  const url = "https://jsonplaceholder.typicode.com/todos"

  useEffect(() => {
    const fetchTodo = async () => {
      const res = await fetch(url)
      const data = await res.json()
      setTodos(data.slice(0,5))
    }

    fetchTodo()
  }, [])

  const handleTodoFormChanged: ChangeEventHandler<HTMLInputElement> = (event) => {
    setTodo(event.target.value)
  }

  const addTodo = () => {
    const newTodo = {
      id: todos.length + 1,
      title: todo
    }

    setTodos([newTodo, ...todos])
    setTodo("")
  }

  return (
    <>
      <input
        type="text"
        value={todo}
        onChange={handleTodoFormChanged}
      />

      <button onClick={addTodo}>
        Add Todo
      </button>

      <ul>
        {todos.map((todo:any) => (
          <li key={todo.id}>
            {todo.title}
          </li>
        ))}
      </ul>
    </>
  )
}

export default IndexPage