import { useState, useEffect } from "react";
import axios from "axios";

function TodoDetails() {

  const [todo, setTodo] =
    useState(null);

  const params =
    new URLSearchParams(
      window.location.search
    );

  const id = params.get("id");

  useEffect(() => {

    axios
      .get(
        `http://localhost:5000/todos/${id}`
      )
      .then(res => {
        setTodo(res.data);
      });

  }, []);

  if (!todo) {
    return <h2>Loading...</h2>;
  }

  return (

    <div className="container">

      <h1>Todo Details</h1>

      <div className="todo-card">

        <h2>{todo.title}</h2>

        <p>{todo.description}</p>

        <p>
          Status :
          {
            todo.completed
              ? " Completed"
              : " Pending"
          }
        </p>

        <p>
          Created :
          {todo.createdAt}
        </p>

        <a href="/">
          Back To Todos
        </a>

      </div>

    </div>
  );
}

export default TodoDetails;