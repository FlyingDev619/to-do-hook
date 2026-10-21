import React, { useState } from "react";
import ToDoAdd from "./ToDoAdd";
import ToDoList from "./ToDoList";

function App() {
  const [toDoList, setToDoList] = useState([]);
  const [isSelected, setIsSelected] = useState([]);

  const addToList = (toDoValue) => {
    setToDoList((prev) => [...prev, toDoValue]);
    setIsSelected((prev) => [...prev, false]);
  };

  const removeFromList = (e, toDoId) => {
    e.stopPropagation();

    setToDoList((prev) => prev.filter((_, index) => index !== toDoId));
    setIsSelected((prev) => prev.filter((_, index) => index !== toDoId));
  };

  const handleClicked = (toDoId) => {
    setIsSelected((prev) =>
      prev.map((item, index) => (index === toDoId ? !item : item)),
    );
  };

  return (
    <>
      <ToDoAdd addToList={addToList} />
      <ToDoList
        toDoList={toDoList}
        isSelected={isSelected}
        handleClicked={handleClicked}
        removeFromList={removeFromList}
      />
    </>
  );
}

export default App;
