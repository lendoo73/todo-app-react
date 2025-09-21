import {Plus} from "lucide-react";
import styles from './TaskForm.module.css';
import {useState} from "react";

export const TaskForm = ({addTask}) => {
    const [newTask, setNewTask] = useState("");
    const [newPriority, setNewPriority] = useState(1);

    const handleSubmit = () => {
        if (newTask.trim()) {
            addTask({
                id: Date.now(),
                text: newTask,
                priority: newPriority,
                done: false
            });

            setNewTask("");
            setNewPriority(1);
        }
    };
    
    return (
        <div>
            <div className={styles.container}>
                <input
                    className={`${styles.input} ${styles.inputText}`}
                    type="text"
                    placeholder="Enter new task..."
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                />
                <input
                    className={`${styles.input} ${styles.inputNumber}`}
                    type="number"
                    value={newPriority}
                    onChange={(e) => setNewPriority(Number(e.target.value))}
                    min="1"
                />
            </div>
            <button
                onClick={handleSubmit}
                className={styles.buttonPlus}
            >
                <Plus size={20} />
            </button>
        </div>
    );
};