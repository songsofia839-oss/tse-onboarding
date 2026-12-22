import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTask, type Task } from "src/api/tasks";
import { Page } from "src/components";
import styles from "src/pages/TaskDetail.module.css";

export function TaskDetail() {
  const { id } = useParams<{ id: string }>();

  const [task, setTask] = useState<Task | null>(null);
  const [error, setError] = useState<string | null>(null);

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
      <div className={styles.titleRow}>
        <h2 className={styles.taskTitle}>{task.title}</h2>
        <Link to={`/task/${id}/edit`} className={styles.editButton}>
          {" "}
          Edit task{" "}
        </Link>
      </div>
      <p className={styles.description}>{task.description || "(no description)"}</p>
      <div className={styles.details}>
        <div className={styles.detailRow}>
          <span className={styles.label}>Assignee</span>

          <div className={styles.assignee}>
            {task.assignee?.profilePictureUrl ? (
              <img src={task.assignee.profilePictureUrl} alt="" className={styles.avatar} />
            ) : (
              <div className={styles.avatarPlaceholder}>
                {task.assignee?.name?.charAt(0).toUpperCase() ?? "?"}
              </div>
            )}

            <span>{task.assignee?.name ?? "Not Assigned"}</span>
          </div>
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
    </Page>
  );
}
