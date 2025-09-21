import {Check} from "lucide-react";
import styles from './EditTaskForm.module.css';
import {useState} from "react";

export const EditTaskForm = ({task, setEditingTaskId, updateTask}) => {
    const [editText, setEditText] = useState(task.text);
    const [editPriority, setEditPriority] = useState(task.priority);

    const saveEdit = () => {
        if (editText.trim()) {
            updateTask({taskId: task.id, editText, editPriority});
            setEditingTaskId(null);
        }
    };
    
    return (
        <>
            <input
                onChange={(e) => setEditText(e.target.value)}
                className={styles.input}
                type="text"
                value={editText}
            />
            <input
                onChange={(e) => setEditPriority(Number(e.target.value))}
                className={`${styles.input} ${styles.inputNumber}`}
                type="number"
                value={editPriority}
                min="1"
            />
            <button
                onClick={saveEdit}
                className={styles.button}
                value={task.value}
            ><Check size={16} /></button>
        </>
    );
};