"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Skeleton } from "@nextui-org/skeleton";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { AdminIcon } from "@/src/components/admin/AdminIcon";
import { DeletePostModal } from "@/src/app/(withDashboardLayout)/_components/DeletePost";
import { useDeletePost, useGetAllPosts } from "@/src/hooks/post.hook";
import type { IPost } from "@/src/types";
import type { PostsResponse } from "@/src/types/post.type";
import styles from "@/src/styles/admin-dashboard.module.css";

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

const artVariants = [
  '<g stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none"><path d="M20 90h60l20-30h70M40 130h90l25 25h60"/></g><circle cx="100" cy="60" r="8" fill="#fff" fill-opacity=".8"/>',
  '<g fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path d="M110 50L60 90l50 40M190 50l50 40-50 40"/></g>',
  '<g fill="#fff" fill-opacity=".25"><rect x="50" y="110" width="40" height="50" rx="6"/><rect x="105" y="80" width="40" height="80" rx="6"/><rect x="160" y="50" width="40" height="110" rx="6"/><rect x="215" y="25" width="40" height="135" rx="6"/></g>',
  '<g fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4"><circle cx="150" cy="90" r="22"/><circle cx="150" cy="90" r="48"/><circle cx="150" cy="90" r="76"/></g><circle cx="150" cy="90" r="9" fill="#fff"/>',
];

function Artwork({ variant, hueIndex }: { variant: number; hueIndex: number }) {
  const [firstHue, secondHue] = avatarHues[hueIndex % avatarHues.length];

  return (
    <div
      aria-hidden="true"
      className={styles.postArtwork}
      style={{ background: `linear-gradient(135deg,hsl(${firstHue} 70% 30%),hsl(${secondHue} 60% 22%))` }}
    >
      <svg className={styles.postArtworkSvg} viewBox="0 0 300 180" preserveAspectRatio="xMidYMid slice">
        <g dangerouslySetInnerHTML={{ __html: artVariants[variant % artVariants.length] }} />
      </svg>
    </div>
  );
}

function PostArtwork({ post, variant }: { post: IPost; variant: number }) {
  if (!post.images?.[0]) return <Artwork variant={variant} hueIndex={variant} />;

  return (
    <Image
      alt={post.title}
      className="h-full w-full object-cover"
      fill
      src={post.images[0]}
      unoptimized
    />
  );
}

function PostsLoadingSkeleton() {
  return (
    <div className={styles.postsGrid} role="status" aria-label="Loading posts">
      <div className={`${styles.postList} border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]`}>
        <div className={styles.postsLoadingList}>
          {Array.from({ length: 7 }, (_, index) => (
            <div className={styles.postsLoadingRow} key={index}>
              <Skeleton className="h-11 w-[62px] shrink-0 rounded-[10px]" />
              <div className="min-w-0 flex-1">
                <Skeleton className="mb-2 h-3 w-3/5 rounded-md" />
                <Skeleton className="h-2 w-1/3 rounded-md" />
              </div>
              <Skeleton className="h-5 w-20 shrink-0 rounded-full" />
            </div>
          ))}
        </div>
      </div>
      <section className={`${styles.previewPanel} border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]`}>
        <Skeleton className="h-[180px] w-full rounded-xl" />
        <Skeleton className="mt-3 h-5 w-full rounded-full" />
        <Skeleton className="mt-4 h-4 w-4/5 rounded-md" />
        <Skeleton className="mt-2 h-4 w-3/5 rounded-md" />
        <Skeleton className="mt-4 h-8 w-2/5 rounded-full" />
        <Skeleton className="mt-4 h-8 w-full rounded-md" />
        <Skeleton className="mt-4 h-10 w-[112px] rounded-xl" />
      </section>
    </div>
  );
}

function getExcerpt(content: string | undefined) {
  return content?.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim() ?? "";
}

export default function AllPosts() {
  const { data, isLoading, isError, error, refetch } = useGetAllPosts("all");
  const posts: IPost[] = data?.data ?? [];
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const queryClient = useQueryClient();
  const { mutate: deletePost } = useDeletePost();
  const selectedPost = posts.find((post) => post._id === selectedId) ?? posts[0];

  const handleDelete = (postId: string) => {
    const postIndex = posts.findIndex((post) => post._id === postId);
    const nextPost = posts[postIndex + 1] ?? posts[postIndex - 1];

    deletePost(postId, {
      onSuccess: () => {
        toast.success("Post deleted successfully.");
        setSelectedId(nextPost?._id ?? null);
        queryClient.setQueryData<PostsResponse | undefined>(["GET_ALL_POSTS", "all"], (current: PostsResponse | undefined) =>
          current ? { ...current, data: current.data.filter((post) => post._id !== postId) } : current,
        );
        void queryClient.invalidateQueries({ queryKey: ["GET_ALL_POSTS", "all"] });
      },
      onError: (mutationError) => toast.error(mutationError.message),
    });
  };

  const handleRowKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown") nextIndex = Math.min(index + 1, posts.length - 1);
    if (event.key === "ArrowUp") nextIndex = Math.max(index - 1, 0);
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelectedId(posts[index]._id);
      return;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      setSelectedId(posts[nextIndex]._id);
    }
  };

  return (
    <div className={`${styles.page} bg-background text-foreground`}>
      <header className={styles.postsHeader}>
        <h2 className={styles.postsTitle}>All Posts</h2>
        <p className={styles.postsSubtitle}>Every post on HelpTech. Remove the ones that don&apos;t belong.</p>
      </header>

      {isLoading ? (
        <PostsLoadingSkeleton />
      ) : isError ? (
        <div className={`${styles.errorBox} bg-default-50 dark:bg-[#18181b]`} role="alert">
          <span>{error instanceof Error ? error.message : "Unable to load posts."}</span>
          <button className={styles.retryButton} onClick={() => void refetch()} type="button">
            Retry
          </button>
        </div>
      ) : posts.length === 0 ? (
        <section className={`${styles.postsEmptyState} bg-default-50 dark:bg-[#18181b]`}>
          <span className={styles.postsEmptyIcon}>
            <AdminIcon name="doc" size={24} />
          </span>
          <p>No posts yet.</p>
        </section>
      ) : (
        <div className={styles.postsGrid}>
          <section className={`${styles.postList} border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]`}>
            <div className={styles.postListRows} role="listbox" aria-label="All posts">
              {posts.map((post, index) => (
                <button
                  aria-selected={selectedPost?._id === post._id}
                  className={`${styles.postListRow} ${selectedPost?._id === post._id ? styles.postListRowSelected : ""}`}
                  key={post._id}
                  onClick={() => {
                    setSelectedId(post._id);
                    setIsPreviewOpen(true);
                  }}
                  onKeyDown={(event) => handleRowKeyDown(event, index)}
                  role="option"
                  type="button"
                >
                  <span className={styles.postThumb}>
                    <PostArtwork post={post} variant={(index + 3) % 4} />
                  </span>
                  <span className={styles.postRowText}>
                    <span className={styles.postRowTitle}>{post.title}</span>
                  </span>
                  <span className={styles.postCategory}>{post.category}</span>
                </button>
              ))}
            </div>
          </section>

          {selectedPost && (
            <div
              className={`${styles.previewOverlay} ${isPreviewOpen ? styles.previewOverlayOpen : ""}`}
              onClick={(event) => {
                if (event.target === event.currentTarget) setIsPreviewOpen(false);
              }}
            >
              <section className={`${styles.previewPanel} border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]`} aria-label="Selected post preview">
                <div className="mb-3 flex items-center">
                  <button
                    aria-label="Close post preview"
                    className={styles.mobileCloseButton}
                    onClick={() => setIsPreviewOpen(false)}
                    type="button"
                  >
                    <AdminIcon name="plus" size={18} className="rotate-45" />
                  </button>
                </div>
                <div className={styles.previewCover}>
                  <PostArtwork post={selectedPost} variant={2} />
                </div>
                <span className={`${styles.postCategory} ${styles.previewCategory}`}>{selectedPost.category}</span>
                <h3 className={styles.previewTitle}>{selectedPost.title}</h3>
                {selectedPost.author && (
                  <div className={styles.previewAuthor}>
                    <span className={styles.previewAuthorAvatar}>
                      {selectedPost.author.profilePhoto ? (
                        <Image
                          alt={selectedPost.author.username}
                          className={styles.previewAuthorImage}
                          height={32}
                          src={selectedPost.author.profilePhoto}
                          unoptimized
                          width={32}
                        />
                      ) : (
                        <AdminIcon name="user" size={16} />
                      )}
                    </span>
                    <span className="truncate">{selectedPost.author.username}</span>
                  </div>
                )}
                {getExcerpt(selectedPost.content) && (
                  <p className={styles.previewExcerpt}>{getExcerpt(selectedPost.content)}</p>
                )}
                <div className={styles.previewActions}>
                  <Link className={`${styles.previewAction} ${styles.previewOpenButton}`} href={`/post/${selectedPost._id}`}>
                    Open post
                  </Link>
                  <button
                    className={`${styles.previewAction} ${styles.previewDeleteButton}`}
                    onClick={() => setIsDeleteModalOpen(true)}
                    type="button"
                  >
                    <AdminIcon name="trash" size={14} />
                    Delete
                  </button>
                </div>
              </section>
              <DeletePostModal
                isDeleteModalOpen={isDeleteModalOpen}
                onConfirmDelete={handleDelete}
                postId={selectedPost._id}
                setIsDeleteModalOpen={setIsDeleteModalOpen}
                title="Delete this post?"
                variant="dashboard"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
