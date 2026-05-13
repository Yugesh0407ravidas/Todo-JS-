import React from "react";

const TodoRow = ({
  todo,
  handleDelete,
  handleEdit,
  handleToggleComplete,
}) => {
  return (
    <tr>
      <td>{todo.id}</td>

      <td>{todo.title}</td>

      <td>
        {todo.completed ? "Completed" : "Pending"}
      </td>

      <td className="actions">
        <button
          className="edit-btn"
          onClick={() => handleEdit(todo)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => handleDelete(todo.id)}
        >
          Delete
        </button>

        <button
          className="complete-btn"
          onClick={() =>
            handleToggleComplete(todo)
          }
        >
          {todo.completed
            ? "Undo"
            : "Is Completed"}
        </button>
      </td>
    </tr>
  );
};

export default React.memo(TodoRow);