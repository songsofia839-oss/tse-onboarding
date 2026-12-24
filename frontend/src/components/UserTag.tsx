import styles from "src/components/UserTag.module.css";

import type { User } from "src/api/users";

export type UserTagProps = {
  user?: User | null;
  className?: string;
};

export function UserTag({ user, className }: UserTagProps) {
  if (!user) {
    return <span className={`${styles.userTag} ${className ?? ""}`}>Not assigned</span>;
  }

  return (
    <div className={`${styles.userTag} ${className ?? ""}`}>
      <img
        className={styles.profilePicture}
        src={user.profilePictureUrl || "/User_icon.svg"}
        alt=""
      />
      <span>{user.name}</span>
    </div>
  );
}
