import React, { useState, useEffect } from "react";

function TodoAdd(props) {
  const [todoName, setTodoName] = useState("");

  const handleChange = (e) => {
    setTodoName(e.target.value);
  };

  return (
    <div id="myDIV" className="header">
      <h2>My To Do List</h2>
      <input
        type="text"
        id="myInput"
        placeholder="Title..."
        value={todoName}
        onChange={handleChange}
      />
      <span className="addBtn" onClick={() => props.addToList(todoName)}>
        Add
      </span>
    </div>
  );
}

export default TodoAdd;
