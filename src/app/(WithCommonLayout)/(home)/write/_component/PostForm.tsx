"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Controller, Control, SubmitHandler, useForm } from "react-hook-form";
import { Button } from "@nextui-org/button";
import { Input } from "@nextui-org/input";
import { Select, SelectItem } from "@nextui-org/select";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import type { Jodit } from "jodit-react";
import { useUser } from "@/src/context/user.provider";
import { useCreatePost } from "@/src/hooks/post.hook";
import { uploadToImageBB } from "@/src/utils/uploadImage";
import { HTModal } from "@/src/components/modals/HTModal";
import styles from "../editor.module.css";
import PremiumToggleCard from "./PremiumToggleCard";
import CoverUpload from "./CoverUpload";
import FeedPreview from "./FeedPreview";

const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

type PostFormValues = {
  title: string;
  category: string;
  tags: string;
  isPremium: boolean;
  content: string;
  image?: File;
};

const defaultValues: PostFormValues = {
  title: "",
  category: "",
  tags: "",
  isPremium: false,
  content: "",
};

const categories = ["Technology", "Software", "Health", "Mindfulness", "Startups", "Productivity", "Entrepreneurship"];

function hasContentText(content: string) {
  return content
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim().length > 0;
}

function PostSelectField({
  control,
  name,
  label,
}: {
  control: Control<PostFormValues>;
  name: "category" | "tags";
  label: string;
}) {
  const message = name === "category" ? "Select a category" : "Select a tag";
  return (
    <Controller
      control={control}
      name={name}
      rules={{ required: message }}
      render={({ field, fieldState }) => (
        <Select
          classNames={{
            trigger: "h-[46px] rounded-xl bg-default-100 shadow-none data-[hover=true]:bg-default-100",
            value: "text-sm text-foreground",
            label: "text-xs font-semibold text-default-600",
          }}
          errorMessage={fieldState.error?.message}
          isInvalid={Boolean(fieldState.error)}
          label={label}
          labelPlacement="outside"
          name={field.name}
          onBlur={field.onBlur}
          onSelectionChange={(keys) => field.onChange(keys === "all" ? "" : Array.from(keys)[0] ?? "")}
          selectedKeys={field.value ? [field.value] : []}
          variant="flat"
        >
          {categories.map((category) => <SelectItem key={category}>{category}</SelectItem>)}
        </Select>
      )}
    />
  );
}

function CheckItem({ label, done, attempted }: { label: string; done: boolean; attempted: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs text-default-500">
      <span className={`grid h-[17px] w-[17px] place-items-center rounded-full text-[11px] font-bold ${done ? "bg-success/20 text-success" : attempted ? "bg-danger/20 text-danger" : "bg-default-200 text-default-500 dark:bg-white/10"}`}>
        {done ? "✓" : attempted ? "×" : "·"}
      </span>
      {label}
    </span>
  );
}

function SuccessScreen({
  title,
  category,
  previewUrl,
  onWriteAnother,
}: {
  title: string;
  category: string;
  previewUrl: string;
  onWriteAnother: () => void;
}) {
  return (
    <section className="mx-auto mt-2 flex max-w-[620px] flex-col items-center px-3 py-4 text-center sm:py-7">
      <span className="grid h-[88px] w-[88px] place-items-center rounded-full bg-primaryColor/10 text-primaryColor ring-[10px] ring-primaryColor/5">
        <svg aria-hidden="true" className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24"><path d="m12 2.8 2.75 5.56 6.14.9-4.45 4.34 1.05 6.12L12 16.83l-5.49 2.89 1.05-6.12L3.1 9.26l6.15-.9L12 2.8Z" /></svg>
      </span>
      <h2 className="mt-5 text-2xl font-extrabold tracking-tight sm:text-[26px]">Your post is live</h2>
      <p className="mt-2 text-sm leading-6 text-default-600">It is now visible in the news feed. You can edit or delete it from My Posts.</p>
      <div className="mt-5 flex w-full max-w-[520px] items-center gap-3 rounded-[18px] border border-default-200 bg-default-50 p-3 text-left dark:border-white/10 dark:bg-[#18181b]">
        <div className="relative h-[112px] w-[140px] shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-teal-800 to-sky-950">
          {previewUrl ? <Image alt="Post cover" className="object-cover" fill sizes="140px" src={previewUrl} unoptimized /> : <div className="grid h-full place-items-center text-4xl text-white/40">✦</div>}
        </div>
        <div className="min-w-0 flex-1">
          {category && <span className="inline-block rounded-full border border-primaryColor/40 px-2.5 py-0.5 text-[11px] text-primaryColor">{category}</span>}
          <p className="mt-2 line-clamp-2 text-sm font-bold">{title}</p>
        </div>
      </div>
      <div className="mt-5 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
        <Link className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primaryColor px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primaryColor/90" href="/user-dashboard/my-posts">View my posts</Link>
        <Button className="min-h-12 border border-default-200 bg-transparent px-6 text-sm font-semibold text-foreground dark:border-white/10" onPress={onWriteAnother} variant="bordered">Write another</Button>
      </div>
    </section>
  );
}

export default function CreatePost({ redirect }: { redirect?: string }) {
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const editorTheme = resolvedTheme === "light" ? "light" : "dark";
  const { user } = useUser();
  const { mutate: createPost, isPending: createPostPending, isSuccess, reset: resetMutation } = useCreatePost();
  const { control, register, handleSubmit, watch, setValue, setError, clearErrors, reset, formState: { errors, isDirty } } = useForm<PostFormValues>({
    defaultValues,
    mode: "onSubmit",
  });
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState<File>();
  const [imagePreview, setImagePreview] = useState("");
  const [imageUploadError, setImageUploadError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const title = watch("title") ?? "";
  const category = watch("category") ?? "";
  const isPremium = Boolean(watch("isPremium"));
  const contentIsReady = useMemo(() => hasContentText(content), [content]);
  const editorConfig = useMemo(() => ({
    height: 340,
    toolbarSticky: false,
    toolbarAdaptive: false,
    statusbar: false,
    placeholder: "Write your post...",
    buttons: ["bold", "italic", "image", "link"],
    theme: editorTheme === "dark" ? "dark" : "default",
  }), [editorTheme]);
  const labelEditor = useCallback((editor: Jodit) => {
    editor.editor.setAttribute("aria-label", "Content");
  }, []);
  const hasUnsavedChanges = isDirty || contentIsReady || Boolean(imageFile);

  useEffect(() => {
    if (isSuccess && redirect) router.push(redirect);
  }, [isSuccess, redirect, router]);

  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!hasUnsavedChanges || isSuccess) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasUnsavedChanges, isSuccess]);

  useEffect(() => {
    return () => {
      if (imagePreview.startsWith("blob:")) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  const handleImageChange = (file?: File) => {
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setImageUploadError("");
    clearErrors("image");
  };

  const onSubmit: SubmitHandler<PostFormValues> = async (values) => {
    if (!contentIsReady) {
      setError("content", { type: "required", message: "Content is required" });
    }
    if (!imageFile) {
      setImageUploadError("Image is required");
      setError("image", { type: "required", message: "Image is required" });
    }
    if (!contentIsReady || !imageFile) return;

    setImageUploadError("");
    setIsUploading(true);
    try {
      const imageUrl = await uploadToImageBB(imageFile);
      if (!imageUrl) {
        setImageUploadError("Image upload failed. Click here to retry.");
        setError("image", { type: "upload", message: "Image upload failed" });
        return;
      }
      clearErrors(["image", "content"]);
      const postData = {
        title: values.title.trim(),
        category: values.category,
        tags: [values.tags],
        isPremium: values.isPremium,
        author: user?._id || "",
        images: [imageUrl],
        content,
      };
      createPost(postData);
    } catch {
      setImageUploadError("Image upload failed. Click here to retry.");
      setError("image", { type: "upload", message: "Image upload failed" });
    } finally {
      setIsUploading(false);
    }
  };

  const onFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (isUploading || createPostPending) {
      event.preventDefault();
      return;
    }
    setHasAttemptedSubmit(true);
    if (!contentIsReady) setError("content", { type: "required", message: "Content is required" });
    if (!imageFile) {
      setImageUploadError("Image is required");
      setError("image", { type: "required", message: "Image is required" });
    }
    void handleSubmit(onSubmit)(event);
  };

  const handleWriteAnother = () => {
    reset(defaultValues);
    resetMutation();
    setContent("");
    setImageFile(undefined);
    setImagePreview("");
    setImageUploadError("");
    setHasAttemptedSubmit(false);
  };

  const formContent = isSuccess && !redirect ? (
    <SuccessScreen category={category} onWriteAnother={handleWriteAnother} previewUrl={imagePreview} title={title} />
  ) : (
    <form className="grid gap-4 pb-16 max-sm:pb-24 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:pb-0" onSubmit={onFormSubmit} noValidate>
      <aside className="order-1 grid content-start gap-3 lg:col-start-2 lg:row-start-1">
        <PremiumToggleCard
          isPremium={isPremium}
          onToggle={() => setValue("isPremium", !isPremium, { shouldDirty: true })}
        />
        <PostSelectField control={control} label="Category" name="category" />
        <PostSelectField control={control} label="Tags" name="tags" />
        <CoverUpload
          error={imageUploadError || (hasAttemptedSubmit ? errors.image?.message : undefined)}
          fileName={imageFile?.name}
          onFileChange={handleImageChange}
          previewUrl={imagePreview}
        />
        <div className="max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:z-40 max-sm:bg-background/95 max-sm:px-4 max-sm:pb-3 max-sm:pt-2 max-sm:backdrop-blur lg:static">
          <Button
            className="h-12 w-full rounded-xl bg-primaryColor text-sm font-semibold text-white shadow-lg shadow-black/20"
            isDisabled={createPostPending || isUploading}
            isLoading={createPostPending || isUploading}
            type="submit"
          >
            {isUploading ? "Uploading image" : createPostPending ? "Posting" : "Post"}
          </Button>
        </div>
      </aside>

      <div className="order-2 grid min-w-0 content-start gap-4 lg:col-start-1 lg:row-start-1">
        <div className="grid gap-1.5">
          <label className="text-xs font-semibold text-default-600" htmlFor="post-title">Title</label>
          <Input
            {...register("title", { validate: (value) => Boolean(value?.trim()) || "Title is required" })}
            aria-label="Title"
            classNames={{ inputWrapper: "h-[46px] rounded-xl bg-default-100 shadow-none data-[hover=true]:bg-default-100", input: "text-sm" }}
            errorMessage={errors.title?.message}
            id="post-title"
            isInvalid={Boolean(errors.title)}
            placeholder="Give your post a clear title"
            variant="flat"
          />
        </div>

        <div className={`min-h-[340px] overflow-hidden rounded-2xl border bg-default-50 dark:bg-[#18181b] ${hasAttemptedSubmit && errors.content ? "border-danger" : "border-default-200 dark:border-white/10"}`}>
          <label className="sr-only" htmlFor="post-content">Content</label>
          <div className={styles.themeHost} data-theme={editorTheme}>
            <JoditEditor
              className={styles.editor}
              config={editorConfig}
              editorRef={labelEditor}
              onChange={(nextContent: string) => {
                setContent(nextContent);
                setValue("content", nextContent, { shouldDirty: true });
                if (hasContentText(nextContent)) clearErrors("content");
              }}
              value={content}
            />
          </div>
          {hasAttemptedSubmit && errors.content?.message && <p className="px-4 pb-3 text-xs text-danger">{errors.content.message}</p>}
        </div>

        {hasAttemptedSubmit && (
          <div aria-label="Post requirements" className="flex flex-wrap gap-x-3 gap-y-2 px-1" role="status">
            <CheckItem attempted={hasAttemptedSubmit} done={Boolean(title.trim())} label="Title" />
            <CheckItem attempted={hasAttemptedSubmit} done={Boolean(category)} label="Category" />
            <CheckItem attempted={hasAttemptedSubmit} done={Boolean(watch("tags"))} label="Tag" />
            <CheckItem attempted={hasAttemptedSubmit} done={Boolean(imageFile)} label="Cover image" />
            <CheckItem attempted={hasAttemptedSubmit} done={contentIsReady} label="Content" />
          </div>
        )}
      </div>

      <div className="order-3 lg:col-start-2 lg:row-start-2">
        <FeedPreview category={category} previewUrl={imagePreview} title={title} user={user} />
      </div>
    </form>
  );

  const pageContent = (
    <section className="px-4 py-6 sm:px-8">
      <header className="mb-4">
        <h1 className="text-[28px] font-extrabold leading-tight tracking-tight">Create Post</h1>
        <p className="mt-2 text-sm leading-6 text-default-600">Share a tip, tutorial or news item with the Help Tech community.</p>
      </header>
      {formContent}
    </section>
  );

  return redirect ? pageContent : (
    <HTModal buttonClassName="bg-primaryColor !text-white" buttonText="Write post" modalSize="5xl">
      <div className="py-4">{pageContent}</div>
    </HTModal>
  );
}
