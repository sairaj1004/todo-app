import { useState, useEffect } from "react";
import axios from "axios";

function TodoList() {

  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");

  function loadTodos() {

    axios
      .get("http://localhost:5000/todos")
      .then(res => {
        setTodos(res.data);
      });
  }

  useEffect(() => {
    loadTodos();
  }, []);

  function addTodo() {

    if (!title) return;

    axios
      .post(
        "http://localhost:5000/todos",
        {
          title,
          description
        }
      )
      .then(() => {

        setTitle("");
        setDescription("");

        loadTodos();
      });
  }

  function deleteTodo(id) {

    axios
      .delete(
        `http://localhost:5000/todos/${id}`
      )
      .then(() => {
        loadTodos();
      });
  }

  function toggleStatus(todo) {

    axios
      .put(
        `http://localhost:5000/todos/${todo.id}`,
        {
          ...todo,
          completed: !todo.completed
        }
      )
      .then(() => {
        loadTodos();
      });
  }

  const filteredTodos =
    todos.filter(todo =>
      todo.title
      .toLowerCase()
      .includes(search.toLowerCase())
    );

  return (

    <div className="container">

      <h1 className="title">
        Todo Dashboard
      </h1>

      <div className="form-card">

        <input
          placeholder="Todo Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <button onClick={addTodo}>
          Add Todo
        </button>

      </div>

      <input
        placeholder="Search Todo"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <br />
      <br />

      {
        filteredTodos.map(todo => (

          <div
            key={todo.id}
            className="todo-card"
          >

            <h3>{todo.title}</h3>

            <p>{todo.description}</p>

            <p
              className={
                todo.completed
                  ? "completed"
                  : "pending"
              }
            >
              {
                todo.completed
                  ? "Completed"
                  : "Pending"
              }
            </p>

            <a href={`/todo?id=${todo.id}`}>
              View Details
            </a>

            <br />
            <br />

            <button
              onClick={() =>
                toggleStatus(todo)
              }
            >
              Toggle Status
            </button>

            <button
              onClick={() =>
                deleteTodo(todo.id)
              }
            >
              Delete
            </button>

          </div>

        ))
      }

    </div>
  );
}

export default TodoList;