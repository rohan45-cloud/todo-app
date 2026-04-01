import React, { useState } from "react";

function App() {
    const [task, setTask] = useState("");
    const [todos, setTodos] = useState([]);

    const addTodo = () => {
        if (task === "") return;
        setTodos([...todos, task]);
        setTask("");
    };

    const deleteTodo = (index) => {
        const newTodos = todos.filter((_, i) => i !== index);
        setTodos(newTodos);
    };

    return (
        <div style={{ textAlign: "center" }}>
            <h1>Todo App</h1>

            <input
                type="text"
                placeholder="Enter task"
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />

            <button onClick={addTodo}>Add</button>

            <ul>
                {todos.map((t, index) => (
                    <li key={index}>
                        {t}
                        <button onClick={() => deleteTodo(index)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;