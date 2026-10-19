import "./App.css";
import React, { useState } from "react";
import ToDoAdd from "./components/TodoAdd";
import ToDoList from "./components/TodoList";

function App() {
  const [todoList, setTodoList] = useState([]);
  const [isSelected, setIsSelected] = useState([]);

  const addToList = (todoValue) => {
    setTodoList((prevState) => [...prevState, todoValue]);
    setIsSelected((prevState) => [...prevState, false]);
  };

  const removeFromList = (e, todoId) => {
    e.stopPropagation();

    setTodoList((prevState) =>
      prevState.filter((item, index) => index !== todoId),
    );
    setIsSelected((prevState) =>
      prevState.filter((item, index) => index !== todoId),
    );
  };

  const handleClicked = (todoId) => {
    setIsSelected((prevState) => {
      prevState[todoId] = !prevState[todoId];
      return prevState;
    });
  };

  return (
    <>
      <ToDoAdd addToList={addToList} />
      <ToDoList
        todoList={todoList}
        isSelected={isSelected}
        handleClicked={handleClicked}
        removeFromList={removeFromList}
      />
    </>
  );
}

export default App;
