import Image from "next/image";
import { ChangeEvent } from "react";

function UploadIcon() {
  return (
    <svg aria-hidden="true" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M12 16V6m0 0-4 4m4-4 4 4M5 19h14" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
    </svg>
  );
}

export default function CoverUpload({
  previewUrl,
  fileName,
  error,
  onFileChange,
}: {
  previewUrl: string;
  fileName?: string;
  error?: string;
  onFileChange: (file?: File) => void;
}) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onFileChange(event.target.files?.[0]);
    event.target.value = "";
  };

  return (
    <div className="grid gap-1.5">
      <span className="text-xs font-semibold text-default-600">Cover image</span>
      <label className={`group relative grid min-h-[100px] cursor-pointer place-content-center justify-items-center gap-1 overflow-hidden rounded-2xl border border-dashed px-4 py-3 text-center transition-colors ${error ? "border-danger" : "border-default-300 hover:border-primaryColor/60 dark:border-white/20"}`}>
        {previewUrl && (
          <Image alt="" className="object-cover" fill sizes="320px" src={previewUrl} unoptimized />
        )}
        {previewUrl && <span aria-hidden="true" className="absolute inset-0 bg-black/55" />}
        <span className={`relative z-10 ${error ? "text-danger" : "text-primaryColor"}`}><UploadIcon /></span>
        <span className="relative z-10 text-[13px] font-semibold text-foreground">
          {previewUrl ? (fileName || "Change cover image") : "Upload cover image"}
        </span>
        <span className={`relative z-10 text-xs ${error ? "text-danger" : "text-default-500"}`}>
          {error || (previewUrl ? "Click to replace · PNG or JPG" : "PNG or JPG")}
        </span>
        <input accept="image/png,image/jpeg" className="sr-only" multiple onChange={handleChange} type="file" />
      </label>
    </div>
  );
}
