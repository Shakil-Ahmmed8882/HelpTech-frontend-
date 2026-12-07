import { formatDistanceToNow } from "date-fns";
import Image from "next/image";
import { IPost } from "@/src/types";

function EditIcon() {
  return <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="m4 16.8-.9 4.1 4.1-.9L20 7.2 16.8 4 4 16.8ZM18.2 2.6l3.2 3.2-1.3 1.3-3.2-3.2 1.3-1.3Z" /></svg>;
}

function TrashIcon() {
  return <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 3h8l1 2h4v2H3V5h4l1-2Zm-2 6h12l-1 12H7L6 9Zm3 2v7h2v-7H9Zm4 0v7h2v-7h-2Z" /></svg>;
}

function StarIcon() {
  return <svg aria-hidden="true" className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24"><path d="m12 2.8 2.75 5.56 6.14.9-4.45 4.34 1.05 6.12L12 16.83l-5.49 2.89 1.05-6.12L3.1 9.26l6.15-.9L12 2.8Z" /></svg>;
}

function Thumbnail({ post }: { post: IPost }) {
  return (
    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[10px] border border-default-200 dark:border-white/10">
      {post.images?.[0] ? (
        <Image alt="" className="object-cover" fill sizes="44px" src={post.images[0]} unoptimized />
      ) : (
        <div aria-hidden="true" className="h-full w-full bg-gradient-to-br from-[#12425f] via-[#1b2a3a] to-[#2b2057]">
          <svg aria-hidden="true" className="h-full w-full p-1 text-white/60" fill="none" viewBox="0 0 44 44">
            <circle cx="22" cy="22" r="5" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="22" cy="22" r="11" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="22" cy="22" r="18" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
      )}
    </div>
  );
}

function Status({ isPremium }: { isPremium: boolean }) {
  return isPremium ? (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400"><StarIcon /> Premium</span>
  ) : (
    <span className="text-xs text-default-500">Free</span>
  );
}

function PostTitle({ post }: { post: IPost }) {
  const createdAt = new Date(post.createdAt);
  const date = Number.isNaN(createdAt.getTime()) ? "" : formatDistanceToNow(createdAt, { addSuffix: true });
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Thumbnail post={post} />
      <div className="min-w-0">
        <p className="line-clamp-1 text-sm font-semibold text-foreground">{post.title}</p>
        {date && <time className="mt-1 block text-xs text-default-500" dateTime={post.createdAt}>{date}</time>}
      </div>
    </div>
  );
}

function Actions({ post, onEdit, onDelete }: { post: IPost; onEdit: (id: string) => void; onDelete: (id: string) => void }) {
  return (
    <div className="flex items-center justify-end gap-2">
      <button aria-label={`Edit ${post.title}`} className="grid h-[34px] w-[34px] place-items-center rounded-[10px] border border-default-200 text-default-600 transition-colors hover:border-primaryColor/50 hover:text-primaryColor focus-visible:outline focus-visible:outline-2 focus-visible:outline-primaryColor dark:border-white/10" onClick={() => onEdit(post._id)} title="Edit" type="button">
        <EditIcon />
      </button>
      <button aria-label={`Delete ${post.title}`} className="grid h-[34px] w-[34px] place-items-center rounded-[10px] border border-danger/35 text-danger transition-colors hover:bg-danger/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-danger" onClick={() => onDelete(post._id)} title="Delete" type="button">
        <TrashIcon />
      </button>
    </div>
  );
}

export default function MyPostsTable({ posts, onEdit, onDelete }: { posts: IPost[]; onEdit: (id: string) => void; onDelete: (id: string) => void }) {
  return (
    <>
      <div aria-label="My posts" className="hidden overflow-hidden rounded-[18px] border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b] sm:block" role="table">
        <div className="grid grid-cols-[minmax(0,2.6fr)_minmax(100px,1.1fr)_minmax(90px,.9fr)_minmax(84px,.9fr)] items-center gap-3 border-b border-default-200 px-4 py-3 text-[11px] font-medium uppercase tracking-[.08em] text-default-500 dark:border-white/10 md:px-5 lg:grid-cols-[minmax(0,2.6fr)_minmax(100px,1.1fr)_minmax(90px,.9fr)_minmax(80px,.8fr)_minmax(65px,.8fr)_minmax(84px,.9fr)]" role="row">
          <span role="columnheader">Post</span>
          <span role="columnheader">Category</span>
          <span role="columnheader">Status</span>
          <span className="hidden lg:block" role="columnheader">Votes</span>
          <span className="hidden lg:block" role="columnheader">Views</span>
          <span className="text-right" role="columnheader">Actions</span>
        </div>
        {posts.map((post) => (
          <div className="grid grid-cols-[minmax(0,2.6fr)_minmax(100px,1.1fr)_minmax(90px,.9fr)_minmax(84px,.9fr)] items-center gap-3 border-b border-default-200 px-4 py-2.5 transition-colors last:border-b-0 hover:bg-primaryColor/[.04] dark:border-white/10 md:px-5 lg:grid-cols-[minmax(0,2.6fr)_minmax(100px,1.1fr)_minmax(90px,.9fr)_minmax(80px,.8fr)_minmax(65px,.8fr)_minmax(84px,.9fr)]" key={post._id} role="row">
            <div className="min-w-0" role="cell"><PostTitle post={post} /></div>
            <span className="w-fit max-w-full truncate rounded-full border border-primaryColor/40 px-2.5 py-1 text-[11px] text-primaryColor" role="cell">{post.category}</span>
            <span role="cell"><Status isPremium={post.isPremium} /></span>
            <span className="hidden text-xs text-default-500 lg:block" role="cell"><span className="text-foreground">{post.upvotes ?? 0}</span> / {post.downvotes ?? 0}</span>
            <span className="hidden text-xs text-default-500 lg:block" role="cell">{(post.views ?? 0).toLocaleString()}</span>
            <span role="cell"><Actions onDelete={onDelete} onEdit={onEdit} post={post} /></span>
          </div>
        ))}
      </div>

      <div aria-label="My posts" className="grid gap-3 sm:hidden">
        {posts.map((post) => (
          <article className="flex min-w-0 items-center gap-3 rounded-[16px] border border-default-200 bg-default-50 p-3 dark:border-white/10 dark:bg-[#18181b]" key={post._id}>
            <Thumbnail post={post} />
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-sm font-semibold">{post.title}</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="rounded-full border border-primaryColor/40 px-2 py-0.5 text-[10px] text-primaryColor">{post.category}</span>
                <Status isPremium={post.isPremium} />
              </div>
            </div>
            <Actions onDelete={onDelete} onEdit={onEdit} post={post} />
          </article>
        ))}
      </div>
    </>
  );
}
