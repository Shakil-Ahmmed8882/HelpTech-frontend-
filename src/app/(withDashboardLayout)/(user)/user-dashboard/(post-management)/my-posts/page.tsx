"use client";

import { useState } from "react";
import Link from "next/link";
import { useDeletePost, useGetAllOfMyPosts } from "@/src/hooks/post.hook";
import TableSkeleton from "@/src/components/skeleton/TableSkeleton";
import EditPost from "@/src/app/(withDashboardLayout)/_components/EditPost";
import { DeletePostModal } from "@/src/app/(withDashboardLayout)/_components/DeletePost";
import { IPost } from "@/src/types";
import MyPostsStats from "./_components/MyPostsStats";
import MyPostsTable from "./_components/MyPostsTable";

export default function MyPosts() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const { mutate: deletePost } = useDeletePost();
  const { data, isLoading, isError, refetch } = useGetAllOfMyPosts();
  const posts: IPost[] = data?.data ?? [];

  const handleDelete = (id: string) => {
    setSelectedId(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = (postId: string) => {
    deletePost(postId, { onSuccess: () => void refetch() });
  };

  const handleEdit = (id: string) => {
    setSelectedId(id);
    setIsEditing(true);
  };

  return (
    <main className="px-4 py-6 sm:px-8">
      <header className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-[28px] font-extrabold leading-tight tracking-tight">My Posts</h1>
          <p className="mt-2 max-w-[640px] text-sm leading-6 text-default-600">
            Manage the posts you have published: edit, delete and see how they perform.
          </p>
        </div>
        <Link className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primaryColor px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primaryColor/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaryColor sm:w-auto sm:shrink-0" href="/user-dashboard/create-post">
          <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z" /></svg>
          Create Post
        </Link>
      </header>

      {isLoading ? (
        <TableSkeleton variant="my-posts" />
      ) : isError ? (
        <div className="rounded-[18px] border border-danger/30 bg-default-50 p-6 dark:bg-[#18181b]">
          <p className="text-sm text-danger">Your posts could not be loaded.</p>
          <button className="mt-4 rounded-full bg-primaryColor px-5 py-2 text-sm font-semibold text-white" onClick={() => void refetch()} type="button">
            Retry
          </button>
        </div>
      ) : posts.length === 0 ? (
        <section className="mx-auto mt-9 grid max-w-[460px] justify-items-center gap-2.5 text-center">
          <div aria-hidden="true" className="relative grid h-[180px] w-full max-w-[320px] place-items-center overflow-hidden rounded-[24px] border border-default-200 bg-gradient-to-br from-[#12425f] via-[#1b2a3a] to-[#2b2057] dark:border-white/10">
            <svg className="h-36 w-36 text-white/60" fill="none" viewBox="0 0 160 160">
              <circle cx="80" cy="80" r="24" stroke="currentColor" strokeWidth="3" />
              <circle cx="80" cy="80" r="48" stroke="currentColor" strokeOpacity=".6" strokeWidth="2" />
              <circle cx="80" cy="80" r="70" stroke="currentColor" strokeOpacity=".3" strokeWidth="2" />
              <path d="M48 105 72 81l15 15 27-34" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
            </svg>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight">You have not written any posts yet</h2>
          <p className="text-sm leading-6 text-default-600">
            Share a tip, tutorial or news item with the Help Tech community. Your posts will appear here.
          </p>
          <Link className="mt-2 inline-flex items-center gap-2 rounded-xl bg-primaryColor px-6 py-3 font-semibold text-white transition-colors hover:bg-primaryColor/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaryColor" href="/user-dashboard/create-post">
            <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z" /></svg>
            Create your first post
          </Link>
        </section>
      ) : (
        <>
          <MyPostsStats posts={posts} />
          <MyPostsTable onDelete={handleDelete} onEdit={handleEdit} posts={posts} />
        </>
      )}

      {isEditing && <EditPost postId={selectedId} onClose={setIsEditing} />}
      {isDeleteModalOpen && (
        <DeletePostModal
          title="Delete this post?"
          variant="dashboard"
          postId={selectedId as string}
          isDeleteModalOpen={isDeleteModalOpen}
          setIsDeleteModalOpen={setIsDeleteModalOpen}
          onConfirmDelete={confirmDelete}
        />
      )}
    </main>
  );
}
