"use client";

import { useState } from "react";
import { Button } from "@nextui-org/button";
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@nextui-org/modal";
import { useQueryClient } from "@tanstack/react-query";
import { AdminIcon } from "@/src/components/admin/AdminIcon";
import { useDeleteUser } from "@/src/hooks/admin.analytics.hook";
import { useUpdateUserInfo } from "@/src/hooks/auth.hook";
import type { IUser } from "@/src/types";
import styles from "@/src/styles/admin-dashboard.module.css";

interface UserActionsProps {
  userId: string;
  user: IUser;
  isOwn: boolean;
}

export default function ThreeDotMenu({ userId, user, isOwn }: UserActionsProps) {
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const queryClient = useQueryClient();
  const { mutate: deleteUser, isPending: isDeleting } = useDeleteUser();
  const { mutate: updateUser, isPending: isUpdating } = useUpdateUserInfo("User status updated.");

  const toggleStatus = () => {
    const status = user.status === "BLOCKED" ? "ACTIVE" : "BLOCKED";
    updateUser(
      { id: userId, userData: { status } },
      { onSuccess: () => void queryClient.invalidateQueries({ queryKey: ["ALL_USERS"] }) },
    );
  };

  const confirmDelete = () => {
    deleteUser(userId, {
      onSuccess: () => {
        setIsDeleteOpen(false);
        void queryClient.invalidateQueries({ queryKey: ["ALL_USERS"] });
      },
    });
  };

  return (
    <>
      <div className={styles.rowActions}>
        {!isOwn && (
          <>
            <button
              aria-label={`${user.status === "BLOCKED" ? "Activate" : "Block"} ${user.username}`}
              className={`${styles.actionButton} ${user.status === "BLOCKED" ? styles.actionPositive : ""}`}
              disabled={isUpdating}
              onClick={toggleStatus}
              title={user.status === "BLOCKED" ? "Activate user" : "Block user"}
              type="button"
            >
              <AdminIcon name={user.status === "BLOCKED" ? "check" : "block"} size={16} />
            </button>
            <button
              aria-label={`Delete ${user.username}`}
              className={`${styles.actionButton} ${styles.actionDanger}`}
              disabled={isDeleting}
              onClick={() => setIsDeleteOpen(true)}
              title="Delete user"
              type="button"
            >
              <AdminIcon name="trash" size={16} />
            </button>
          </>
        )}
      </div>

      {!isOwn && (
        <Modal
          classNames={{
            base: "border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]",
          }}
          isOpen={isDeleteOpen}
          onOpenChange={setIsDeleteOpen}
        >
          <ModalContent>
            <ModalHeader>Delete this user?</ModalHeader>
            <ModalBody>
              <p>This cannot be undone.</p>
            </ModalBody>
            <ModalFooter className={styles.userDeleteFooter}>
              <Button isDisabled={isDeleting} variant="bordered" onPress={() => setIsDeleteOpen(false)}>
                Cancel
              </Button>
              <Button color="danger" isLoading={isDeleting} onPress={confirmDelete}>
                Delete
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      )}
    </>
  );
}
