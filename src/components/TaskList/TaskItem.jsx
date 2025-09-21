import {Trash, Pencil} from "lucide-react";
import styles from "./TaskList.module.css";

export const TaskItem = ({task, toggleTaskDone, removeTask, setEditingTaskId}) => {
    
    
    return (
        <>
            <div className={styles.taskItem}>
                <input
                    onChange={() => toggleTaskDone(task.id)}
                    className={styles.inputCheck}
                    type="checkbox"
                    checked={task.done}
                />
                <span className={task.done ? styles.textDone : ""}>{task.text}</span>
                <span className={styles.priority}>{task.priority}</span>
            </div>
            <div className={styles.editContainer}>
                <button
                    onClick={() => setEditingTaskId(task.id)}
                    className={`${styles.taskButton} ${styles.editButton}`}
                ><Pencil size={16} /></button>
                <button
                    onClick={() => removeTask(task.id)}
                    disabled={!task.done}
                    className={`
                        ${styles.taskButton} 
                        ${styles.deleteButton}
                        ${task.done ? styles.deleteButtonTaskDone : styles.deleteButtonTaskNotDone}
                    `}
                ><Trash size={16} /></button>
            </div>
        </>
    );
};