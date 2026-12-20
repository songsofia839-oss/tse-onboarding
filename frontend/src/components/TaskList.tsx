import { useEffect, useState } from "react";
import { getAllTasks, type Task } from "src/api/tasks";
import { TaskItem } from "src/components/TaskItem";
import styles from "src/components/TaskList.module.css";
import { Dialog } from "@tritonse/tse-constellation";

export interface TaskListProps {
  title: string;
}

export function TaskList({ title }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [errorModalMessage, setErrorModalMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchTasks = async () => {
        const result = await getAllTasks();

        if (result.success) {
        setTasks(result.data);
        } else {
        setErrorModalMessage(result.error);
        }
    };
    fetchTasks();
  }, []);

  return (
    <div className = {styles.container}>
      <h2 className = {styles.listTitle}>{title}</h2>
      <div className = {styles.itemContainer}>
        {tasks.length === 0 ? (
          <span>No tasks yet. Add one above to get started.</span>
        ) : tasks.map((task) => (
          <TaskItem key = {task._id} task={task} />
        ))}
      </div>
      <Dialog
        styleVersion="styled"
        variant="error"
        title="An error occurred"
        content={<p className = {styles.errorModalText}>{errorModalMessage}</p>}
        isOpen={errorModalMessage !== null}
        onClose={() => setErrorModalMessage(null)}
        />
    </div>
  );
}