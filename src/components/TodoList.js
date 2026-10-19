import React, { useEffect } from "react";
import TodoListItem from "./TodoListItem";

function TodoList(props) {
  return (
    <ul id="myUL">
      {props.todoList.map((value, index) => (
        <TodoListItem
          key={index}
          id={index}
          value={value}
          isSelected={props.isSelected[index]}
          handleClicked={props.handleClicked}
          removeFromList={props.removeFromList}
        />
      ))}
    </ul>
  );
}

export default TodoList;
