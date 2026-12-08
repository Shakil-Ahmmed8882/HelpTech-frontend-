"use client";

import Container from "@/src/components/UI/Container";

import PostForm from "./_component/PostForm";

const WRITE_SUBTITLE =
  "Share a tip, tutorial or news item with the Help Tech community.";

const WritePage = ({ redirect }: { redirect?: string }) => {
  if (redirect) return <PostForm redirect={redirect} />;

  return (
    <Container>
      <section className="mx-auto my-8 max-w-3xl rounded-[22px] border border-default-200 bg-default-50 p-6 shadow-sm dark:border-white/10 dark:bg-[#18181b] sm:p-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Create Post
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-default-600">
          {WRITE_SUBTITLE}
        </p>
        <div className="mt-6">
          <PostForm />
        </div>
      </section>
    </Container>
  );
};

export default WritePage;

