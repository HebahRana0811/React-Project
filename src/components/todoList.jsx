import React, { useState } from 'react';
import './todoList.css'

const TodoList = () => {
    const [task, setTasks] = useState([
        { id: 1, text: 'Complete assignment', completed: false },
        { id: 2, text: 'Going to gym', completed: false },
    ]);

    const [newTask, setNewTask] = useState("");

    function handleChange(event) {
        setNewTask(event.target.value);
    }

    function handleAdd() {
        if (newTask.trim() === "") return;

        const newTaskObj = {
            id: Date.now(),
            text: newTask,
            completed: false
        };

        setTasks([...task, newTaskObj]);
        setNewTask("");
    }

    function handleDelete(taskId) {
        const newTasks = task.filter(t => t.id !== taskId);
        setTasks(newTasks);
    }

    function handleCheck(itemId) {
        setTasks(
            task.map(t =>
                t.id === itemId
                    ? { ...t, completed: !t.completed }
                    : t
            )
        );
    }

    return (
        <div className='div'>
            <h1>To-Do List</h1>

            <div className="input-row">
                <input
                    type="text"
                    placeholder="Add Text here..."
                    onChange={handleChange}
                    value={newTask}
                    className="input-field"
                />
                <button onClick={handleAdd} className="add-btn">Add Task</button>
            </div>


            <ul>
                {task.map(t => (
                    <li key={t.id}>
                        <input
                            type="checkbox"
                            checked={t.completed}
                            onChange={() => handleCheck(t.id)}
                        />

                        <span style={{
                            textDecoration: t.completed ? "line-through" : "none"
                        }}>
                            {t.text}
                        </span>

                        <button onClick={() => handleDelete(t.id)}>
                            delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TodoList;
