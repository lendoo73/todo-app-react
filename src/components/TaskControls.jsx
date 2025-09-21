import {ArrowDownWideNarrow} from "lucide-react";
import styles from './TaskControls.module.css';

export const TaskControls = ({showOnlyIncomplete, setShowOnlyIncomplete, sortTasks}) => {
    
    
    return (
        <div className={styles.controlContainer}>
            <label className={styles.label}>
                <input
                    className={styles.input}
                    type="checkbox"
                    checked={showOnlyIncomplete}
                    onChange={() => setShowOnlyIncomplete(!showOnlyIncomplete)}
                />
                <span>Show only incomplete</span>
            </label>
            <button
                className={styles.button}
                onClick={sortTasks}
            >
                <ArrowDownWideNarrow />
            </button>
        </div>
    );
};