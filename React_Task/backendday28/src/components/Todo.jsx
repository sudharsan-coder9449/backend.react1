import React, { useReducer, useState } from "react";

const initialState = { todos: [] };

function todoReducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return { todos: [...state.todos, action.payload] };
    case "DELETE_TODO":
      return {
        todos: state.todos.filter((index) => index !== action.payload)};
    case "CLEAR_ALL":
      return { todos: [] };
    default:
      return state;
  }
}

const TodoList = () => {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [text, setText] = useState("");

  const addTodo = () => {
    if (text.trim() === "") return;
    dispatch({ type: "ADD_TODO", payload: text });
    setText("");
  };

  return (
    <div style={{ width: "300px", margin: "40px auto" }}>
      <h2>Todo List</h2>

      <input type="text" placeholder="Enter todo" value={text} onChange={(e) => setText(e.target.value)}/>
      <button onClick={addTodo}>Add</button>

      <ul>
        {state.todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button  onClick={() => dispatch({ type: "DELETE_TODO", payload: index })}></button>
          </li>
        ))}
      </ul>

      {state.todos.length > 0 && (
        <button onClick={() => dispatch({ type: "CLEAR_ALL" })}>
          Clear All
        </button>
      )}
    </div>
  );
};

export default TodoList;
