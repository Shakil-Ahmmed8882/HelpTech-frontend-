import Image from "next/image";
import { ChangeEvent, DragEvent } from "react";
import { Button } from "@nextui-org/button";

function UploadIcon() {
  return (
    <svg aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect height="16" rx="2.5" strokeWidth="1.7" width="18" x="3" y="4" />
      <circle cx="8.5" cy="9" r="1.4" strokeWidth="1.6" />
      <path d="m4 17 5-5 3 3 2-2 6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
    </svg>
  );
}

export default function CoverUpload({
  previewUrl,
  fileName,
  error,
  disabled,
  isUploading,
  uploadFailed,
  onFileChange,
  onRetry,
  onRemove,
}: {
  previewUrl: string;
  fileName?: string;
  error?: string;
  disabled: boolean;
  isUploading: boolean;
  uploadFailed: boolean;
  onFileChange: (file?: File) => void;
  onRetry: () => void;
  onRemove: () => void;
}) {
  const inputId = "post-cover-input";
  const errorId = "post-cover-error";
  const showPreview = Boolean(previewUrl) && !uploadFailed;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onFileChange(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (disabled) return;
    onFileChange(event.dataTransfer.files?.[0]);
  };

  return (
    <div className="grid gap-2" id="post-cover-field">
      <div className="flex items-center justify-between gap-3">
        <label className="text-[13px] font-semibold text-default-700" htmlFor={inputId}>
          Cover image
        </label>
        <span className="text-xs text-default-500">PNG or JPG, up to 5 MB</span>
      </div>

      <div
        className={`relative h-[150px] overflow-hidden rounded-xl border border-dashed transition-colors ${
          error
            ? "border-danger bg-danger/10"
            : "border-default-300 bg-default-50 hover:border-primaryColor/60 dark:border-white/20 dark:bg-[#18181b]"
        } ${disabled ? "cursor-not-allowed opacity-75" : ""}`}
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
      >
        {showPreview && (
          <Image alt="" className="object-cover" fill sizes="640px" src={previewUrl} unoptimized />
        )}
        {showPreview && <span aria-hidden="true" className="absolute inset-0 bg-black/55" />}

        <input
          accept="image/png,image/jpeg"
          aria-describedby={error ? errorId : undefined}
          aria-invalid={Boolean(error)}
          className="peer sr-only"
          disabled={disabled}
          id={inputId}
          onChange={handleChange}
          type="file"
        />
        <label
          className={`absolute inset-0 z-0 grid cursor-pointer place-content-center justify-items-center gap-2 px-4 text-center outline-none transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-inset peer-focus-visible:ring-primaryColor ${disabled ? "pointer-events-none" : ""}`}
          htmlFor={inputId}
        >
          {uploadFailed ? (
            <span className="grid justify-items-center gap-2 text-danger">
              <span className="inline-flex items-center gap-2 text-sm font-semibold" id={errorId} role="alert">
                <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" strokeWidth="1.8" />
                  <path d="M12 8v4m0 4h.01" strokeLinecap="round" strokeWidth="1.8" />
                </svg>
                Image upload failed
              </span>
            </span>
          ) : isUploading ? (
            <span className="grid justify-items-center gap-2 text-primaryColor">
              <span aria-hidden="true" className="h-6 w-6 animate-spin rounded-full border-2 border-current border-r-transparent" />
              <span className="text-sm font-semibold">Uploading image…</span>
            </span>
          ) : (
            <>
              <span className={`relative z-10 ${error ? "text-danger" : "text-primaryColor"}`}>
                <UploadIcon />
              </span>
              <span className={`relative z-10 text-sm font-semibold ${showPreview ? "text-white" : "text-foreground"}`}>
                {showPreview ? (fileName || "Change cover image") : "Add a cover image"}
              </span>
              <span className={`relative z-10 text-xs ${showPreview ? "text-white/80" : error ? "text-danger" : "text-default-500"}`}>
                {showPreview ? "Drag and drop, or click to replace" : "Drag and drop, or click to browse"}
              </span>
            </>
          )}
        </label>

        {uploadFailed && !disabled && (
          <Button
            className="absolute left-1/2 top-[calc(50%+25px)] z-10 h-9 -translate-x-1/2 rounded-lg bg-danger px-4 text-xs font-semibold text-white"
            onPress={onRetry}
          >
            Retry upload
          </Button>
        )}
        {showPreview && !disabled && (
          <button
            aria-label="Remove cover image"
            className="absolute right-2 top-2 z-10 rounded-lg bg-black/60 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            onClick={onRemove}
            type="button"
          >
            Remove
          </button>
        )}
      </div>
      {error && !uploadFailed && (
        <p className="text-xs text-danger" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
