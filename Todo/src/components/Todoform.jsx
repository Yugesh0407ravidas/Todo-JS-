import React, { useEffect, useState } from "react";

const TodoForm = ({
  handleAddTodo,
  editingTodo,
  handleUpdate,
}) => {
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
    }
  }, [editingTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    if (editingTodo) {
      handleUpdate({
        ...editingTodo,
        title,
      });
    } else {
      handleAddTodo(title);
    }

    setTitle("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Todo..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button type="submit">
        {editingTodo ? "Update" : "Add"}
      </button>
    </form>
  );
};

export default TodoForm;
