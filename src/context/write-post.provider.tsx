"use client";

import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from "react";
import { Modal, ModalBody, ModalContent, ModalHeader } from "@nextui-org/modal";
import { Button } from "@nextui-org/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PostForm, { WRITE_POST_SUBTITLE } from "@/src/app/(WithCommonLayout)/(home)/write/_component/PostForm";
import { useUser } from "@/src/context/user.provider";

type WritePostContextValue = { openWrite: () => void };
type ModalMode = "write" | "signin" | null;

const WritePostContext = createContext<WritePostContextValue | undefined>(undefined);

export function WritePostProvider({ children }: { children: ReactNode }) {
  const { user } = useUser();
  const router = useRouter();
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [returnTo, setReturnTo] = useState("/");
  const [formIsDirty, setFormIsDirty] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);

  const openWrite = useCallback(() => {
    const currentPath =
      typeof window === "undefined" ? "/" : `${window.location.pathname}${window.location.search}`;
    setReturnTo(currentPath);
    setFormIsDirty(false);
    setConfirmDiscard(false);
    setModalMode(user ? "write" : "signin");
  }, [user]);

  const closeModal = useCallback(() => {
    setConfirmDiscard(false);
    setFormIsDirty(false);
    setModalMode(null);
  }, []);

  const handleRequestClose = useCallback(() => {
    if (modalMode === "write" && formIsDirty) {
      setConfirmDiscard(true);
      return;
    }
    closeModal();
  }, [closeModal, formIsDirty, modalMode]);

  const handlePublishSuccess = useCallback(() => {
    router.refresh();
  }, [router]);

  const value = useMemo(() => ({ openWrite }), [openWrite]);
  const loginHref = `/login?${new URLSearchParams({ redirect: returnTo }).toString()}`;
  const registerHref = `/register?${new URLSearchParams({ redirect: returnTo }).toString()}`;

  return (
    <WritePostContext.Provider value={value}>
      {children}
      <Modal
        backdrop="blur"
        className={modalMode === "write"
          ? "h-[min(92dvh,900px)] max-h-[calc(100dvh-1rem)] w-[calc(100vw-1rem)] max-w-[760px]"
          : "max-w-[480px]"}
        isDismissable={!confirmDiscard}
        isKeyboardDismissDisabled={false}
        isOpen={modalMode !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) handleRequestClose();
        }}
        scrollBehavior="inside"
        size={modalMode === "write" ? "5xl" : "sm"}
      >
        <ModalContent className="flex max-h-full flex-col overflow-hidden">
          {modalMode === "write" ? (
            <>
              <ModalHeader className="shrink-0 border-b border-default-200 px-5 py-4 dark:border-white/10 sm:px-7">
                <div className="flex flex-col gap-1">
                  <span className="text-xl font-bold">Create post</span>
                  <span className="text-sm font-normal text-default-500">{WRITE_POST_SUBTITLE}</span>
                </div>
              </ModalHeader>
              <ModalBody className="min-h-0 flex-1 overflow-hidden p-0">
                <PostForm
                  isModal
                  onClose={closeModal}
                  onDirtyChange={setFormIsDirty}
                  onSuccess={handlePublishSuccess}
                />
              </ModalBody>
            </>
          ) : modalMode === "signin" ? (
            <section className="flex flex-col items-center px-6 py-8 text-center sm:px-9">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-primaryColor/10 text-primaryColor">
                <svg aria-hidden="true" className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect height="11" rx="2" strokeWidth="1.8" width="14" x="5" y="10" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" strokeLinecap="round" strokeWidth="1.8" />
                </svg>
              </span>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight">Sign in to write</h2>
              <p className="mt-2 text-sm leading-6 text-default-600">
                Create an account or sign in to publish tips and guides.
              </p>
              <div className="mt-6 grid w-full gap-2.5">
                <Link
                  className="inline-flex h-[52px] items-center justify-center rounded-xl bg-[#239DDF] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#168dce] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#239DDF] focus-visible:ring-offset-2"
                  href={loginHref}
                  onClick={closeModal}
                >
                  Sign in
                </Link>
                <Link
                  className="inline-flex h-[52px] items-center justify-center rounded-xl border border-default-200 bg-transparent px-5 text-sm font-semibold text-foreground transition-colors hover:bg-default-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  href={registerHref}
                  onClick={closeModal}
                >
                  Create account
                </Link>
              </div>
            </section>
          ) : null}
        </ModalContent>
      </Modal>

      <Modal
        aria-labelledby="discard-draft-title"
        backdrop="blur"
        className="max-w-[420px]"
        isDismissable={false}
        isKeyboardDismissDisabled
        isOpen={confirmDiscard}
        onOpenChange={(isOpen) => {
          if (!isOpen) setConfirmDiscard(false);
        }}
        size="sm"
      >
        <ModalContent>
          <ModalHeader className="pb-1 text-lg font-bold" id="discard-draft-title">
            Discard this draft?
          </ModalHeader>
          <ModalBody className="pb-6">
            <p className="text-sm leading-6 text-default-600">
              Your unsaved post will be lost if you discard it.
            </p>
            <div className="mt-2 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                className="h-11 rounded-xl border border-default-200 bg-transparent px-5 text-sm font-semibold"
                onPress={() => setConfirmDiscard(false)}
                variant="bordered"
              >
                Keep editing
              </Button>
              <Button
                className="h-11 rounded-xl bg-danger px-5 text-sm font-semibold text-white"
                onPress={closeModal}
              >
                Discard
              </Button>
            </div>
          </ModalBody>
        </ModalContent>
      </Modal>
    </WritePostContext.Provider>
  );
}

export function useWritePost() {
  const context = useContext(WritePostContext);
  if (!context) {
    throw new Error("useWritePost must be used within WritePostProvider");
  }
  return context;
}
