import { Button } from "@nextui-org/button";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
} from "@nextui-org/modal";
import { useState } from "react";

interface DeletePostProps {
  title: string;
  postId: string;
  variant?: "default" | "dashboard";
  isDeleteModalOpen: boolean; // Control open state from parent
  setIsDeleteModalOpen: (isOpen: boolean) => void; // Function to toggle modal state
  onConfirmDelete: (postId: string) => void; // Callback for confirming deletion
}

export const DeletePostModal = ({
  title,
  postId,
  variant = "default",
  isDeleteModalOpen,
  setIsDeleteModalOpen,
  onConfirmDelete,
}: DeletePostProps) => {
  return (
    <Modal
      isOpen={isDeleteModalOpen}
      onOpenChange={setIsDeleteModalOpen}
      className="transition-transform duration-300 ease-in-out transform-gpu"
    >
      <ModalContent className={variant === "dashboard" ? "border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]" : undefined}>
        <>
          {variant === "dashboard" && (
            <span className="mx-auto mt-6 grid h-14 w-14 place-items-center rounded-full bg-danger/10 text-danger" aria-hidden="true">
              <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 3h8l1 2h4v2H3V5h4l1-2Zm-2 6h12l-1 12H7L6 9Zm3 2v7h2v-7H9Zm4 0v7h2v-7h-2Z" />
              </svg>
            </span>
          )}
          <ModalHeader className={`text-lg font-bold ${variant === "dashboard" ? "justify-center pb-1 text-xl" : ""}`}>
            {title}
          </ModalHeader>
          <ModalBody className={variant === "dashboard" ? "text-center text-default-600" : undefined}>
            <p>{variant === "dashboard" ? "This will remove the post from the news feed. This action cannot be undone." : "Are you sure you want to delete this post? This action cannot be undone."}</p>
          </ModalBody>
          <div className={`flex gap-3 p-4 ${variant === "dashboard" ? "pt-5" : "justify-end gap-4"}`}>
            <Button className={variant === "dashboard" ? "flex-1 border border-default-200 bg-transparent text-foreground dark:border-white/10" : undefined} variant={variant === "dashboard" ? "bordered" : "solid"} onPress={() => setIsDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button
              className={variant === "dashboard" ? "flex-1 bg-danger text-white" : undefined}
              color={variant === "dashboard" ? "danger" : "primary"}
              onPress={() => {
                onConfirmDelete(postId);
                setIsDeleteModalOpen(false);
              }}
            >
              {variant === "dashboard" ? "Delete" : "Confirm"}
            </Button>
          </div>
        </>
      </ModalContent>
    </Modal>
  );
};
