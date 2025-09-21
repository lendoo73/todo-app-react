import {TaskItem} from "./TaskItem.jsx";
import styles from "./TaskList.module.css";
import {useState} from "react";
import {EditTaskForm} from "./EditTaskForm.jsx";

export const TaskList = ({tasks, showOnlyIncomplete, toggleTaskDone, updateTask, removeTask}) => {
    const [editingTaskId, setEditingTaskId] = useState(null);
    
    return (
        <ul>
            {
                tasks
                    .filter(task => !showOnlyIncomplete || !task.done)
                    .map(task => (
                        <li
                            key={task.id}
                            className={styles.taskList}
                        >
                            {
                                editingTaskId === task.id
                                    ? (
                                        <EditTaskForm
                                            task={task}
                                            setEditingTaskId={setEditingTaskId}
                                            updateTask={updateTask}
                                        />
                                    )
                                    : (
                                        <TaskItem
                                            task={task}
                                            toggleTaskDone={toggleTaskDone}
                                            removeTask={removeTask}
                                            setEditingTaskId={setEditingTaskId}
                                        />
                                    )
                            }
                        </li>
                    ))
            }
        </ul>
    );
};