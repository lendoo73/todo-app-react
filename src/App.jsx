import {TaskForm} from "./components/TaskForm.jsx";
import {TaskControls} from "./components/TaskControls.jsx";
import {TaskList} from "./components/TaskList/TaskList.jsx";
import {useEffect, useState} from "react";
import styles from "./App.module.css";
import {getStoredTasks, updateLocalStorage} from "./utils/LocalStorageUtils.js";

export const App = () => {
    const [tasks, setTasks] = useState(getStoredTasks());
    const [showOnlyIncomplete, setShowOnlyIncomplete] = useState(false);

    useEffect(() => {
        updateLocalStorage(tasks);
    }, [tasks]);

    const sortTasks = () => {
        const sortedTasks = [...tasks].sort((a, b) => a.priority - b.priority);
        setTasks(sortedTasks);
    };

    const addTask = (newTask) => {
        const updatedTasks = [...tasks, newTask];
        setTasks(updatedTasks);
    };

    const toggleTaskDone = id => {
        const updatedTasks = tasks.map(task => task.id === id
            ? {...task, done: !task.done}
            : task
        );
        setTasks(updatedTasks);
    };

    const updateTask = ({taskId, editText, editPriority}) => {
        const updatedTasks = tasks.map(task => task.id === taskId
            ? {...task, text: editText, priority: editPriority}
            : task
        );
        setTasks(updatedTasks);
    };

    const removeTask = id => {
        const updatedTasks = tasks.filter(task => task.id !== id);
        setTasks(updatedTasks);
    };

    return (
        <div
            className={styles.appContainer}
        >
            <h2 style={{textAlign: 'center'}}>To-Do List</h2>
            <TaskForm addTask={addTask} />
            <TaskControls
                showOnlyIncomplete={showOnlyIncomplete}
                setShowOnlyIncomplete={setShowOnlyIncomplete}
                sortTasks={sortTasks}
            />
            <TaskList
                tasks={tasks}
                showOnlyIncomplete={showOnlyIncomplete}
                toggleTaskDone={toggleTaskDone}
                updateTask={updateTask}
                removeTask={removeTask}
            />
        </div>
    )
};
