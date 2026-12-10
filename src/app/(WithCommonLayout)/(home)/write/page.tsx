"use client";

import Container from "@/src/components/UI/Container";

import PostForm, { WRITE_POST_SUBTITLE } from "./_component/PostForm";

const WritePage = ({ redirect }: { redirect?: string }) => {
  const pageContent = (
    <div className="mx-auto w-full max-w-[640px]">
      <header className="mb-4">
        <h1 className="text-[28px] font-extrabold leading-tight tracking-tight">Create post</h1>
        <p className="mt-2 text-sm leading-6 text-default-600">{WRITE_POST_SUBTITLE}</p>
      </header>
      <PostForm redirect={redirect} />
    </div>
  );

  if (redirect) {
    return <section className="px-4 py-6 sm:px-8">{pageContent}</section>;
  }

  return (
    <Container>
      <section className="mx-auto my-8 w-full max-w-[640px] rounded-[22px] border border-default-200 bg-default-50 p-4 shadow-sm dark:border-white/10 dark:bg-[#18181b] sm:p-6">
        {pageContent}
      </section>
    </Container>
  );
};

export default WritePage;

