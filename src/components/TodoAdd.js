import { useState } from "react";

function ToDoAdd() {
  const [toDoName, setToDoName] = useState("");

  const handleClick = () => {
    if (toDoName === "") {
      window.alert("You must write something!");
      return;
    }
    addToList(toDoName);
    setToDoName("");
  };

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
      <span className="addBtn" onClick={handleClick}>
        Add
      </span>
    </div>
  );
}

export default ToDoAdd;
