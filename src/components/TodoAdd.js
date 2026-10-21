import React, { useState, useEffect } from "react";

function ToDoAdd(props) {
  const [toDoName, setToDoName] = useState("");

  const handleChange = (e) => {
    setToDoName(e.target.value);
  };

  return (
    <div id="myDIV" className="header">
      <h2>My To Do List</h2>
      <input
        type="text"
        id="myInput"
        placeholder="Title..."
        value={toDoName}
        onChange={handleChange}
      />
      <span className="addBtn" onClick={() => props.addToList(toDoName)}>
        Add
      </span>
    </div>
  );
}

export default ToDoAdd;
