import React, { useEffect } from "react";
import ToDoListItem from "./ToDoListItem";

function ToDoList(props) {
  return (
    <ul id="myUL">
      {props.toDoList.map((value, index) => (
        <ToDoListItem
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

export default ToDoList;
