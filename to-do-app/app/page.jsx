"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [todoData, setTodoData] = useState({
    title: "",
    content: "",
    deadLine: ""
  });

  const [virtualDb, setVirtualDb] = useState([]);
  const [editId, setEditId] = useState(null);

  // Load all todos
  useEffect(() => {
    loadTodos();
  }, []);

  async function loadTodos() {
    const res = await fetch("/api/todos");
    const data = await res.json();
    setVirtualDb(data);
  }

  // CREATE
  async function sendContent(e) {
    e.preventDefault();

    await fetch("/api/todos", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(todoData)
    });

    setTodoData({ title: "", content: "", deadLine: "" });

    await loadTodos();
  }

  // UPDATE specific field of a todo
  async function editSave(id){

    const updatedTodo = virtualDb.find(todo => todo._id === id);
    console.log(virtualDb)

    await fetch(`/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedTodo)
    });

    setEditId(null);
    await loadTodos();

  }

  async function updateTodoField(id, field, value) {
    // Update local UI instantly (optimistic update)
    setVirtualDb(prev =>
      prev.map(todo =>
        todo._id === id ? { ...todo, [field]: value } : todo
      )
    );
  }

  // DELETE
  async function deleteObject(id) {
    await fetch(`/api/todos/${id}`, {
      method: "DELETE",
    });

    await loadTodos();
  }

  return (
    <main>
      <header>Todo Engine</header>

      <form onSubmit={sendContent}>
        <label>Title</label>
        <input
          type="text"
          value={todoData.title}
          onChange={e => setTodoData(prev => ({ ...prev, title: e.target.value }))}
          required
        />

        <label>Content</label>
        <input
          type="text"
          value={todoData.content}
          onChange={e => setTodoData(prev => ({ ...prev, content: e.target.value }))}
          required
        />

        <label>Deadline</label>
        <input
          type="datetime-local"
          value={todoData.deadLine}
          onChange={e => setTodoData(prev => ({ ...prev, deadLine: e.target.value }))}
          required
        />

        <button type="submit">Create</button>
      </form>

      <div>
        {virtualDb.map(todo => (
          <ul key={todo._id}>
            {editId !== todo._id ? (
              <>
                <li>Title: {todo.title}</li>
                <li>Content: {todo.content}</li>
                <li>Deadline: {todo.deadLine}</li>

                <button onClick={() => setEditId(todo._id)}>Edit</button>
                <button onClick={() => deleteObject(todo._id)}>Delete</button>
              </>
            ) : (
              <>
                <input
                  type="text"
                  value={todo.title}
                  onChange={(e) => updateTodoField(todo._id, "title", e.target.value)}
                />

                <input
                  type="text"
                  value={todo.content}
                  onChange={(e) =>
                    updateTodoField(todo._id, "content", e.target.value)
                  }
                />

                <input
                  type="datetime-local"
                  value={todo.deadLine}
                  onChange={(e) =>
                    updateTodoField(todo._id, "deadLine", e.target.value)
                  }
                />

                <button onClick={() => editSave(todo._id)}>Save</button>
              </>
            )}

            <hr />
          </ul>
        ))}
      </div>
    </main>
  );
}
