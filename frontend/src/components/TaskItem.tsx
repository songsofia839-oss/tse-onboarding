import { Dialog } from "@tritonse/tse-constellation";
import { useState } from "react";
import { Link } from "react-router-dom";
import { type Task, updateTask } from "src/api/tasks";
import { CheckButton, UserTag } from "src/components";
import styles from "src/components/TaskItem.module.css";

export type TaskItemProps = {
  task: Task;
};

export function TaskItem({ task: initialTask }: TaskItemProps) {
  const [task, setTask] = useState<Task>(initialTask);
  const [isLoading, setLoading] = useState<boolean>(false);
  const [errorModalMessage, setErrorModalMessage] = useState<string | null>(null);

  const handleToggleCheck = async () => {
    setLoading(true);

    try {
      const result = await updateTask({
        _id: task._id,
        title: task.title,
        description: task.description,
        isChecked: !task.isChecked,
        dateCreated: task.dateCreated,
        assignee: task.assignee?._id,
      });

      if (result.success) {
        setTask(result.data);
      } else {
        setErrorModalMessage(result.error);
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className={styles.item}>
      {
        <CheckButton
          checked={task.isChecked}
          onPress={() => {
            void handleToggleCheck();
          }}
          disabled={isLoading}
        />
      }
      <div
        className={
          task.isChecked //condition
            ? `${styles.textContainer} ${styles.checked}` //value if true
            : styles.textContainer //value if false
        }
      >
        <span className={styles.title}>
          <Link to={`/task/${task._id}`} className={styles.titleLink}>
            {task.title}
          </Link>
        </span>
        {task.description && <span>{task.description}</span>}
      </div>
      <UserTag user={task.assignee} className={styles.assignee} />
      <Dialog
        styleVersion="styled"
        variant="error"
        title="An error occurred"
        content={<p>{errorModalMessage}</p>}
        isOpen={errorModalMessage !== null}
        onClose={() => setErrorModalMessage(null)}
      />
    </div>
  );
}
