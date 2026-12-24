import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTask, type Task } from "src/api/tasks";
import { Page, TaskForm, UserTag } from "src/components";
import styles from "src/pages/TaskDetail.module.css";

export function TaskDetail() {
  const { id } = useParams<{ id: string }>();

  const [task, setTask] = useState<Task | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  useEffect(() => {
    const fetchTask = async () => {
      if (!id) {
        setError("Task ID is missing.");
        return;
      }

      const result = await getTask(id);

      if (result.success) {
        setTask(result.data);
      } else {
        setError(result.error);
      }
    };
    void fetchTask();
  }, [id]);

  if (error) {
    return <div>{error}</div>;
  }
  if (!task) {
    return <div>Loading task...</div>;
  }
  const formattedDate = task
    ? new Intl.DateTimeFormat("en-US", {
        dateStyle: "full",
        timeStyle: "short",
      }).format(task.dateCreated)
    : "";

  return (
    <Page>
      <p>
        <Link to="/">Back to home</Link>
      </p>
      {isEditing ? (
        <TaskForm
          mode="edit"
          task={task}
          onSubmit={(updatedTask) => {
            setTask(updatedTask);
            setIsEditing(false);
          }}
        />
      ) : (
        <>
          <div className={styles.titleRow}>
            <h2 className={styles.taskTitle}>{task.title}</h2>
            <button className={styles.editButton} type="button" onClick={() => setIsEditing(true)}>
              Edit task
            </button>
          </div>

          <p className={styles.description}>{task.description || "(no description)"}</p>

          <div className={styles.details}>
            <div className={styles.detailRow}>
              <span className={styles.label}>Assignee</span>
              <UserTag user={task.assignee} />
            </div>

            <div className={styles.detailRow}>
              <span className={styles.label}>Status</span>
              <span>{task.isChecked ? "Done" : "Not done"}</span>
            </div>

            <div className={styles.detailRow}>
              <span className={styles.label}>Date created</span>
              <span>{formattedDate}</span>
            </div>
          </div>
        </>
      )}
    </Page>
  );
}
