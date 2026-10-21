import React, { useState, useEffect } from "react";

function ToDoListItem(props) {
  const [isSelected, setIsSelected] = useState(false);

  const handleClicked = () => {
    setIsSelected((prev) => !prev);
    props.handleClicked(props.id);
  };

  useEffect(() => {
    setIsSelected(props.isSelected);
  }, [props.isSelected]);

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

export default ToDoListItem;
