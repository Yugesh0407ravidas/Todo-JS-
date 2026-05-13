import React from "react";
import TodoRow from "./Todorow.jsx";

const TodoTable = ({
  todos,
  handleDelete,
  handleEdit,
  handleToggleComplete,
}) => {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {todos.map((todo) => (
            <TodoRow
              key={todo.id}
              todo={todo}
              handleDelete={handleDelete}
              handleEdit={handleEdit}
              handleToggleComplete={
                handleToggleComplete
              }
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TodoTable;