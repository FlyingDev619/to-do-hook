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
          handleClick={props.handleClick}
          removeFromList={props.removeFromList}
        />
      ))}
    </ul>
  );
}

export default ToDoList;
