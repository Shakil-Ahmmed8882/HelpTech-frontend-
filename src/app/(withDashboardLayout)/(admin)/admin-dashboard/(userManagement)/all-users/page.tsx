"use client";

import Image from "next/image";
import { AdminIcon } from "@/src/components/admin/AdminIcon";
import TableSkeleton from "@/src/components/skeleton/TableSkeleton";
import { useGetAllUsers } from "@/src/hooks/admin.analytics.hook";
import { useUser } from "@/src/context/user.provider";
import type { IUser } from "@/src/types";
import styles from "@/src/styles/admin-dashboard.module.css";
import ThreeDotMenu from "./_components/ThreeDotMenu";

const avatarHues = [
  [200, 265],
  [172, 215],
  [265, 320],
  [28, 345],
  [140, 200],
  [215, 280],
  [190, 240],
  [300, 220],
];

function UserAvatar({ user, index }: { user: IUser; index: number }) {
  const [firstHue, secondHue] = avatarHues[index % avatarHues.length];

  return (
    <span
      className={styles.userAvatar}
      style={{
        background: `linear-gradient(135deg,hsl(${firstHue} 72% 52%),hsl(${secondHue} 62% 40%))`,
      }}
    >
      {user.profilePhoto ? (
        <Image
          alt={user.username}
          className={styles.userAvatarImage}
          height={34}
          src={user.profilePhoto}
          unoptimized
          width={34}
        />
      ) : (
        <AdminIcon name="user" size={17} />
      )}
    </span>
  );
}

function UserStatusColumn({
  status,
  users,
  currentUserId,
}: {
  status: "ACTIVE" | "BLOCKED";
  users: IUser[];
  currentUserId?: string;
}) {
  const isBlocked = status === "BLOCKED";
  const visibleUsers = users.filter((user) => user.status === status);

  return (
    <section className={`${styles.userCard} border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]`}>
      <div className={styles.userCardHeader}>
        <span className={`${styles.statusPill} ${isBlocked ? styles.blockedPill : styles.activePill}`}>
          <i className={styles.statusDot} />
          {status}
        </span>
        <span className={styles.userCount}>{visibleUsers.length}</span>
      </div>
      <div className={styles.userRows}>
        {visibleUsers.map((user, index) => (
          <article className={styles.userRow} key={user._id}>
            <UserAvatar user={user} index={index} />
            <div className={styles.userIdentity}>
              <p className={styles.userName}>{user.username}</p>
              <p className={styles.userEmail}>{user.email}</p>
            </div>
            <ThreeDotMenu
              isOwn={!currentUserId || user._id === currentUserId}
              user={user}
              userId={user._id}
            />
          </article>
        ))}
      </div>
    </section>
  );
}

export default function AllUsers() {
  const { data, isLoading, isError, error, refetch } = useGetAllUsers();
  const { user: currentUser } = useUser();
  const users: IUser[] = data?.data ?? [];

  return (
    <div className={`${styles.page} bg-background text-foreground`}>
      <header className={styles.usersHeader}>
        <h2 className={styles.usersTitle}>All Users</h2>
        <p className={styles.usersSubtitle}>Manage everyone who can sign in to HelpTech.</p>
      </header>

      {isLoading ? (
        <TableSkeleton variant="admin-users" />
      ) : isError ? (
        <div className={`${styles.errorBox} bg-default-50 dark:bg-[#18181b]`} role="alert">
          <span>{error instanceof Error ? error.message : "Unable to load users."}</span>
          <button className={styles.retryButton} onClick={() => void refetch()} type="button">
            Retry
          </button>
        </div>
      ) : users.length === 0 ? (
        <div className={`${styles.userEmptyState} bg-default-50 dark:bg-[#18181b]`}>
          No users available
        </div>
      ) : (
        <div className={styles.userColumns}>
          <UserStatusColumn currentUserId={currentUser?._id} status="ACTIVE" users={users} />
          <UserStatusColumn currentUserId={currentUser?._id} status="BLOCKED" users={users} />
        </div>
      )}
    </div>
  );
}
