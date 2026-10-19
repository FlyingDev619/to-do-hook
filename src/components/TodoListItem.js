import React, { useState, useEffect } from "react";

function TodoListItem(props) {
  const [isSelected, setIsSelected] = useState(false);

  const handleClicked = () => {
    setIsSelected((prevState) => !prevState);
    props.handleClicked(props.id);
  };

  return (
    <li className={isSelected ? "checked" : ""} onClick={handleClicked}>
      {props.value}
      <span
        className="close"
        onClick={(e) => props.removeFromList(e, props.id)}
      >
        ×
      </span>
    </li>
  );
}

export default TodoListItem;
