"use client";

import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { Button } from "@nextui-org/button";
import { Input } from "@nextui-org/input";
import { Select, SelectItem } from "@nextui-org/select";
import type { Jodit } from "jodit-react";
import { useUser } from "@/src/context/user.provider";
import { useCreatePost } from "@/src/hooks/post.hook";
import { uploadToImageBB } from "@/src/utils/uploadImage";
import styles from "../editor.module.css";
import CoverUpload from "./CoverUpload";
import PremiumToggleCard from "./PremiumToggleCard";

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

export const WRITE_POST_SUBTITLE =
  "Share a tip, tutorial or news item with the Help Tech community.";

const categories = [
  "Technology",
  "Software",
  "Health",
  "Mindfulness",
  "Startups",
  "Productivity",
  "Entrepreneurship",
];
const tags = ["Tutorial", "Guide", "News", "Productivity", "Performance", "Software"];

function hasContentText(content: string) {
  return content
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim().length > 0;
}

function getPublishedPostHref(result: unknown) {
  if (!result || typeof result !== "object") return "/user-dashboard/my-posts";

  const response = result as Record<string, unknown>;
  const data = response.data && typeof response.data === "object"
    ? response.data as Record<string, unknown>
    : undefined;
  const post = data?.post && typeof data.post === "object"
    ? data.post as Record<string, unknown>
    : data ?? (response.post && typeof response.post === "object"
      ? response.post as Record<string, unknown>
      : response);
  const id = post._id ?? post.id;

  return typeof id === "string" && id.length > 0 ? `/post/${id}` : "/user-dashboard/my-posts";
}

function PostSelectField({
  control,
  name,
  label,
  disabled,
}: {
  control: ReturnType<typeof useForm<PostFormValues>>["control"];
  name: "category" | "tags";
  label: string;
  disabled: boolean;
}) {
  const isCategory = name === "category";
  const options = isCategory ? categories : tags;
  const placeholder = isCategory ? "Select a category" : "Select a tag";
  const message = isCategory ? "Select a category" : "Select a tag";
  const emptyMessage = isCategory ? "No categories available" : "No tags available";
  const fieldId = `post-${name}`;
  const errorId = `${fieldId}-error`;

  return (
    <Controller
      control={control}
      name={name}
      rules={{ required: message }}
      render={({ field, fieldState }) => (
        <div className="grid gap-2" id={`${fieldId}-field`}>
          <label className="text-[13px] font-semibold text-default-700" id={`${fieldId}-label`}>
            {label}
          </label>
          <Select
            aria-describedby={fieldState.error ? errorId : undefined}
            aria-invalid={Boolean(fieldState.error)}
            aria-labelledby={`${fieldId}-label`}
            classNames={{
              trigger: "h-[52px] min-h-[52px] rounded-xl bg-default-100 shadow-none data-[hover=true]:bg-default-100",
              value: "text-sm text-foreground",
              popoverContent: "rounded-xl",
            }}
            isDisabled={disabled || options.length === 0}
            isInvalid={Boolean(fieldState.error)}
            name={field.name}
            onBlur={field.onBlur}
            onSelectionChange={(keys) =>
              field.onChange(keys === "all" ? "" : Array.from(keys)[0] ?? "")
            }
            placeholder={options.length > 0 ? placeholder : emptyMessage}
            selectedKeys={field.value ? [field.value] : []}
            variant="flat"
          >
            {options.length > 0
              ? options.map((option) => <SelectItem key={option}>{option}</SelectItem>)
              : <SelectItem key="no-options" isDisabled>{emptyMessage}</SelectItem>}
          </Select>
          {fieldState.error?.message && (
            <p className="text-xs text-danger" id={errorId} role="alert">
              {fieldState.error.message}
            </p>
          )}
        </div>
      )}
    />
  );
}

function ErrorBanner({ children, tone = "danger" }: { children: React.ReactNode; tone?: "danger" | "warning" }) {
  const colorClasses = tone === "danger"
    ? "border-danger/40 bg-danger/10 text-danger"
    : "border-warning/40 bg-warning/10 text-warning";

  return (
    <div
      aria-live="assertive"
      className={`rounded-xl border px-4 py-3 text-sm ${colorClasses}`}
      role="alert"
    >
      <div className="flex items-start gap-2.5">
        <svg aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" strokeWidth="1.8" />
          <path d="M12 8v4m0 4h.01" strokeLinecap="round" strokeWidth="1.8" />
        </svg>
        <p className="font-semibold leading-5">{children}</p>
      </div>
    </div>
  );
}

function GuestSignInCard({ returnTo }: { returnTo: string }) {
  const loginHref = `/login?${new URLSearchParams({ redirect: returnTo }).toString()}`;
  const registerHref = `/register?${new URLSearchParams({ redirect: returnTo }).toString()}`;

  return (
    <section className="mx-auto flex w-full max-w-[480px] flex-col items-center rounded-[22px] border border-default-200 bg-default-50 px-6 py-8 text-center shadow-sm dark:border-white/10 dark:bg-[#18181b] sm:px-9">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-primaryColor/10 text-primaryColor">
        <svg aria-hidden="true" className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect height="11" rx="2" strokeWidth="1.8" width="14" x="5" y="10" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" strokeLinecap="round" strokeWidth="1.8" />
        </svg>
      </span>
      <h1 className="mt-4 text-2xl font-extrabold tracking-tight">Sign in to write</h1>
      <p className="mt-2 text-sm leading-6 text-default-600">
        Create an account or sign in to publish tips and guides.
      </p>
      <div className="mt-6 grid w-full gap-2.5">
        <Link
          className="inline-flex h-[52px] items-center justify-center rounded-xl bg-[#239DDF] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#168dce] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#239DDF] focus-visible:ring-offset-2"
          href={loginHref}
        >
          Sign in
        </Link>
        <Link
          className="inline-flex h-[52px] items-center justify-center rounded-xl border border-default-200 bg-transparent px-5 text-sm font-semibold text-foreground transition-colors hover:bg-default-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          href={registerHref}
        >
          Create account
        </Link>
      </div>
    </section>
  );
}

function SuccessScreen({
  category,
  postHref,
  onWriteAnother,
  onViewPost,
}: {
  category: string;
  postHref: string;
  onWriteAnother: () => void;
  onViewPost?: () => void;
}) {
  return (
    <section className="mx-auto flex w-full max-w-[640px] flex-col items-center px-5 py-8 text-center sm:px-8 sm:py-10">
      <span className="grid h-[76px] w-[76px] place-items-center rounded-full bg-success text-white">
        <svg aria-hidden="true" className="h-9 w-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="m5 12.5 4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
        </svg>
      </span>
      <h2 className="mt-5 text-2xl font-extrabold tracking-tight">Post published</h2>
      <p className="mt-2 text-sm leading-6 text-default-600">
        {category ? `Your post is live in ${category}.` : "Your post is live."}
      </p>
      <div className="mt-7 grid w-full gap-2.5">
        <Link
          className="inline-flex h-[52px] items-center justify-center rounded-xl bg-[#239DDF] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#168dce] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#239DDF] focus-visible:ring-offset-2"
          href={postHref}
          onClick={onViewPost}
        >
          View post
        </Link>
        <Button
          className="h-[52px] rounded-xl border border-default-200 bg-transparent text-sm font-semibold text-foreground dark:border-white/10"
          onPress={onWriteAnother}
          variant="bordered"
        >
          Write another
        </Button>
      </div>
    </section>
  );
}

export default function CreatePost({
  redirect,
  onSuccess,
  onClose,
  onDirtyChange,
  isModal = false,
}: {
  redirect?: string;
  onSuccess?: () => void;
  onClose?: () => void;
  onDirtyChange?: (isDirty: boolean) => void;
  isModal?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme } = useTheme();
  const editorTheme = resolvedTheme === "light" ? "light" : "dark";
  const { user, isLoading: isUserLoading } = useUser();
  const {
    mutateAsync: createPost,
    isPending: createPostPending,
    isSuccess,
    isError,
    reset: resetMutation,
  } = useCreatePost();
  const {
    control,
    register,
    trigger,
    getValues,
    setValue,
    setError,
    clearErrors,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm<PostFormValues>({
    defaultValues,
    mode: "onSubmit",
    reValidateMode: "onChange",
  });
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState<File>();
  const [imagePreview, setImagePreview] = useState("");
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [imageUploadError, setImageUploadError] = useState("");
  const [coverValidationError, setCoverValidationError] = useState("");
  const [uploadFailed, setUploadFailed] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [focusFirstInvalid, setFocusFirstInvalid] = useState(false);
  const [publishedPostHref, setPublishedPostHref] = useState("/user-dashboard/my-posts");
  const editorRef = useRef<Jodit | null>(null);
  const isBusy = createPostPending || isUploading;
  const title = watch("title") ?? "";
  const category = watch("category") ?? "";
  const tag = watch("tags") ?? "";
  const isPremium = Boolean(watch("isPremium"));
  const contentIsReady = useMemo(() => hasContentText(content), [content]);
  const hasUnsavedChanges = isDirty || contentIsReady || Boolean(imageFile);
  const titleHasError = Boolean(errors.title);
  const contentHasError = Boolean(errors.content) || (hasAttemptedSubmit && !contentIsReady);
  const categoryHasError = Boolean(errors.category);
  const tagHasError = Boolean(errors.tags);
  const coverError = coverValidationError || imageUploadError || (hasAttemptedSubmit ? errors.image?.message : "");
  const invalidCount = [
    !title.trim(),
    !contentIsReady,
    !imageFile || Boolean(coverValidationError),
    !category,
    !tag,
  ].filter(Boolean).length;
  const editorConfig = useMemo(() => ({
    height: 230,
    minHeight: 190,
    toolbarSticky: false,
    toolbarAdaptive: false,
    statusbar: false,
    readonly: isBusy,
    placeholder: "Write your post…",
    buttons: ["bold", "italic"],
    theme: editorTheme === "dark" ? "dark" : "default",
  }), [editorTheme, isBusy]);
  const labelEditor = useCallback((editor: Jodit) => {
    editorRef.current = editor;
    editor.editor.setAttribute("aria-label", "Content");
    editor.editor.setAttribute("id", "post-content");
    editor.editor.setAttribute("aria-invalid", String(contentHasError));
    if (contentHasError) editor.editor.setAttribute("aria-describedby", "post-content-error");
    else editor.editor.removeAttribute("aria-describedby");
  }, [contentHasError]);

  useEffect(() => {
    if (!isSuccess) return;
    if (redirect) router.push(redirect);
    else onSuccess?.();
  }, [isSuccess, onSuccess, redirect, router]);

  useEffect(() => {
    onDirtyChange?.(hasUnsavedChanges && !isSuccess);
  }, [hasUnsavedChanges, isSuccess, onDirtyChange]);

  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!hasUnsavedChanges || isSuccess) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasUnsavedChanges, isSuccess]);

  // Free the blob URL only when it is replaced or the form unmounts. Revoking it right after it
  // is created (as before) breaks the <img> that is still showing it.
  useEffect(() => {
    return () => {
      if (imagePreview.startsWith("blob:")) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  useEffect(() => {
    const editor = editorRef.current?.editor;
    if (!editor) return;
    const invalid = contentHasError;
    editor.setAttribute("aria-invalid", String(invalid));
    if (invalid) editor.setAttribute("aria-describedby", "post-content-error");
    else editor.removeAttribute("aria-describedby");
  }, [contentHasError]);

  useEffect(() => {
    if (!focusFirstInvalid) return;

    const firstInvalidField = errors.title
      ? "title"
      : contentHasError
        ? "content"
        : coverError
          ? "cover"
          : errors.category
            ? "category"
            : errors.tags
              ? "tags"
              : null;
    setFocusFirstInvalid(false);
    if (!firstInvalidField) return;

    window.requestAnimationFrame(() => {
      const field = document.getElementById(`post-${firstInvalidField}-field`);
      field?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "center",
      });
      if (firstInvalidField === "content") {
        if (editorRef.current) editorRef.current.editor.focus();
        else field?.focus();
      } else if (firstInvalidField === "title") {
        document.getElementById("post-title")?.focus();
      } else if (firstInvalidField === "cover") {
        document.getElementById("post-cover-input")?.focus();
      } else {
        const trigger = field?.querySelector<HTMLElement>("[data-slot='trigger'], button");
        trigger?.focus();
      }
    });
  }, [contentHasError, coverError, errors.category, errors.tags, errors.title, focusFirstInvalid]);

  const handleImageChange = (file?: File) => {
    if (!file) return;

    const isSupportedType = file.type === "image/png" || file.type === "image/jpeg";
    const isWithinSizeLimit = file.size <= 5 * 1024 * 1024;
    if (!isSupportedType || !isWithinSizeLimit) {
      setImageFile(undefined);
      setImagePreview("");
      setUploadedImageUrl("");
      setUploadFailed(false);
      setImageUploadError("");
      setCoverValidationError("Use a PNG or JPG up to 5 MB");
      setError("image", { type: "validate", message: "Use a PNG or JPG up to 5 MB" });
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setUploadedImageUrl("");
    setImageUploadError("");
    setCoverValidationError("");
    setUploadFailed(false);
    clearErrors("image");
  };

  const uploadCover = async () => {
    if (!imageFile) return null;

    setIsUploading(true);
    setUploadFailed(false);
    setImageUploadError("");
    try {
      const imageUrl = await uploadToImageBB(imageFile);
      if (!imageUrl) throw new Error("Image upload failed");
      setUploadedImageUrl(imageUrl);
      clearErrors("image");
      return imageUrl;
    } catch {
      setUploadFailed(true);
      setImageUploadError("Image upload failed");
      setError("image", { type: "upload", message: "Image upload failed" });
      return null;
    } finally {
      setIsUploading(false);
    }
  };

  const removeImage = () => {
    setImageFile(undefined);
    setImagePreview("");
    setUploadedImageUrl("");
    setImageUploadError("");
    setCoverValidationError("");
    setUploadFailed(false);
    clearErrors("image");
  };

  const onSubmit: SubmitHandler<PostFormValues> = async (values) => {
    if (!user || !contentIsReady || !imageFile) return;

    const imageUrl = uploadedImageUrl || await uploadCover();
    if (!imageUrl) return;

    const postData = {
      title: values.title.trim(),
      category: values.category,
      tags: [values.tags],
      isPremium: values.isPremium,
      author: user._id || "",
      images: [imageUrl],
      content,
    };

    try {
      const result = await createPost(postData);
      setPublishedPostHref(getPublishedPostHref(result));
    } catch {
      // The mutation error state drives the retry banner and button label.
    }
  };

  const onFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user || isBusy || uploadFailed) return;

    setHasAttemptedSubmit(true);
    setFocusFirstInvalid(false);
    const registeredFieldsAreValid = await trigger(["title", "category", "tags"], { shouldFocus: false });
    if (!contentIsReady) {
      setError("content", { type: "required", message: "Content is required" });
    } else {
      clearErrors("content");
    }
    if (!imageFile && !coverValidationError) {
      setError("image", { type: "required", message: "Image is required" });
    } else if (imageFile) {
      clearErrors("image");
    }

    if (!registeredFieldsAreValid || !contentIsReady || !imageFile || coverValidationError) {
      setFocusFirstInvalid(true);
      return;
    }

    const values = getValues();
    await onSubmit(values, event);
  };

  const handleWriteAnother = () => {
    reset(defaultValues);
    resetMutation();
    setContent("");
    setImageFile(undefined);
    setImagePreview("");
    setUploadedImageUrl("");
    setImageUploadError("");
    setCoverValidationError("");
    setUploadFailed(false);
    setHasAttemptedSubmit(false);
    setFocusFirstInvalid(false);
    setPublishedPostHref("/user-dashboard/my-posts");
  };

  if (isUserLoading) {
    return (
      <div className="grid min-h-[220px] place-items-center text-sm text-default-500" role="status">
        Checking your account…
      </div>
    );
  }

  if (!user) {
    return <GuestSignInCard returnTo={pathname || "/write"} />;
  }

  const formContent = isSuccess && !redirect ? (
    <SuccessScreen
      category={category}
      onViewPost={onClose}
      onWriteAnother={handleWriteAnother}
      postHref={publishedPostHref}
    />
  ) : (
    <form
      aria-busy={isBusy}
      className={`flex w-full flex-col ${isModal ? "min-h-0 flex-1" : "mx-auto max-w-[640px]"}`}
      noValidate
      onSubmit={onFormSubmit}
    >
      <div className={`grid gap-5 ${isModal ? "min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5 pt-2 sm:px-7" : "pb-6"}`}>
        {isError && !createPostPending && (
          <ErrorBanner tone="warning">
            We could not publish your post. Your draft is safe.
          </ErrorBanner>
        )}
        {hasAttemptedSubmit && invalidCount > 0 && !uploadFailed && !isError && (
          <ErrorBanner>
            Fix {invalidCount} {invalidCount === 1 ? "thing" : "things"} to publish
          </ErrorBanner>
        )}

        <div className="grid gap-2" id="post-title-field">
          <label className="text-[13px] font-semibold text-default-700" htmlFor="post-title">
            Title
          </label>
          <Input
            {...register("title", { validate: (value) => Boolean(value?.trim()) || "Title is required" })}
            aria-describedby={titleHasError ? "post-title-error" : undefined}
            aria-invalid={titleHasError}
            classNames={{
              inputWrapper: "h-[52px] min-h-[52px] rounded-xl bg-default-100 shadow-none data-[hover=true]:bg-default-100",
              input: "text-sm",
            }}
            id="post-title"
            isDisabled={isBusy}
            isInvalid={titleHasError}
            placeholder="Give your post a clear title"
            variant="flat"
          />
          {titleHasError && errors.title?.message && (
            <p className="text-xs text-danger" id="post-title-error" role="alert">
              {errors.title.message}
            </p>
          )}
        </div>

        <div className="grid gap-2" id="post-content-field" tabIndex={-1}>
          <label className="text-[13px] font-semibold text-default-700" htmlFor="post-content">
            Content
          </label>
          <div className={`min-h-[242px] overflow-hidden rounded-xl border bg-default-50 dark:bg-[#18181b] ${contentHasError ? "border-danger" : "border-default-200 dark:border-white/10"}`}>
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
          </div>
          {contentHasError && (
            <p className="text-xs text-danger" id="post-content-error" role="alert">
              {errors.content?.message || "Content is required"}
            </p>
          )}
        </div>

        <CoverUpload
          disabled={isBusy}
          error={coverError}
          fileName={imageFile?.name}
          isUploading={isUploading}
          onFileChange={handleImageChange}
          onRemove={removeImage}
          onRetry={() => void uploadCover()}
          previewUrl={imagePreview}
          uploadFailed={uploadFailed}
        />

        <PostSelectField control={control} disabled={isBusy} label="Category" name="category" />
        <PostSelectField control={control} disabled={isBusy} label="Tags" name="tags" />

        <PremiumToggleCard
          disabled={isBusy}
          isPremium={isPremium}
          onToggle={() => setValue("isPremium", !isPremium, { shouldDirty: true })}
        />
      </div>

      <div className={`z-20 border-t border-default-200 bg-background/95 px-5 pt-3 backdrop-blur dark:border-white/10 sm:px-7 ${isModal ? "shrink-0 pb-4" : "sticky bottom-0 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"}`}>
        <Button
          className="h-[52px] w-full rounded-xl bg-[#239DDF] text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#168dce]"
          isDisabled={isBusy || uploadFailed}
          isLoading={isBusy}
          type="submit"
        >
          {isBusy ? "Posting…" : isError ? "Try again" : "Post"}
        </Button>
        <p className="mt-2 text-center text-xs leading-5 text-default-500">
          {uploadFailed
            ? "Retry the cover upload to publish."
            : isError
              ? "Your changes are kept while this window is open."
              : "Add a title, content and cover image to publish."}
        </p>
      </div>
    </form>
  );

  return <div className={isModal ? "flex min-h-0 flex-1 flex-col" : "w-full"}>{formContent}</div>;
}
