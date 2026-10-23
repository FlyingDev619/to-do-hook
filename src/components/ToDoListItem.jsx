import { useState, useEffect } from "react";

function ToDoListItem(props) {
  const [isSelected, setIsSelected] = useState(false);

  const handleClick = () => {
    setIsSelected((prev) => !prev);
    props.handleClick(props.id);
  };

  useEffect(() => {
    setIsSelected(props.isSelected);
  }, [props.isSelected]);

  return (
    <li className={isSelected ? "checked" : ""} onClick={handleClick}>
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
