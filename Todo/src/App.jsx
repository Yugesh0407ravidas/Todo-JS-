import React, { useEffect, useState, useCallback, useMemo } from "react";
import TodoForm from "./components/Todoform.jsx";
import TodoTable from "./components/Todotable.jsx";

import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "./services/todoService";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);

  // FETCH TODOS
  const fetchTodos = useCallback(async () => {
    const data = await getTodos();
    setTodos(data);
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  // ADD TODO
  const handleAddTodo = useCallback(async (title) => {
    const newTodo = {
      title,
      completed: false,
    };

    const created = await createTodo(newTodo);

    setTodos((prev) => [created, ...prev]);
  }, []);

  // DELETE TODO
  const handleDelete = useCallback(async (id) => {
    await deleteTodo(id);

    setTodos((prev) =>
      prev.filter((todo) => todo.id !== id)
    );
  }, []);

  // EDIT TODO
  const handleEdit = useCallback((todo) => {
    setEditingTodo(todo);
  }, []);

  // UPDATE TODO
  const handleUpdate = useCallback(async (updatedTodo) => {
    const updated = await updateTodo(
      updatedTodo.id,
      updatedTodo
    );

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === updated.id ? updated : todo
      )
    );

    setEditingTodo(null);
  }, []);

  // TOGGLE COMPLETE
  const handleToggleComplete = useCallback(
    async (todo) => {
      const updatedTodo = {
        ...todo,
        completed: !todo.completed,
      };

      const updated = await updateTodo(
        todo.id,
        updatedTodo
      );

      setTodos((prev) =>
        prev.map((item) =>
          item.id === updated.id ? updated : item
        )
      );
    },
    []
  );

  // useMemo
  const completedCount = useMemo(() => {
    return todos.filter(
      (todo) => todo.completed
    ).length;
  }, [todos]);

  return (
    <div className="container">
      <h1>Todo App✌️</h1> 

      <TodoForm
        handleAddTodo={handleAddTodo}
        editingTodo={editingTodo}
        handleUpdate={handleUpdate}
      />

      <div className="stats">
        ✅ Completed Tasks: {completedCount}
      </div>

      <TodoTable
        todos={todos}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
        handleToggleComplete={handleToggleComplete}
      />
    </div>
  );
};

export default App;