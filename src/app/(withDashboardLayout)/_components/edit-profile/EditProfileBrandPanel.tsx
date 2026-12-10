import Image from "next/image";
import { Skeleton } from "@nextui-org/skeleton";

function Avatar({
  avatarUrl,
  isPremium,
}: {
  avatarUrl?: string;
  isPremium: boolean;
}) {
  return (
    <div
      aria-label="Current profile photo"
      className={`grid h-[72px] w-[72px] shrink-0 place-items-center overflow-hidden rounded-full border-4 border-[#09090b] bg-gradient-to-br from-primaryColor to-violet-600 text-white sm:h-[84px] sm:w-[84px] lg:h-[120px] lg:w-[120px] ${
        isPremium
          ? "shadow-[0_0_0_4px_#fbbf24,0_0_0_8px_rgba(251,191,36,.2)]"
          : ""
      }`}
      role="img"
    >
      {avatarUrl ? (
        <Image
          alt=""
          className="h-full w-full object-cover"
          height={120}
          src={avatarUrl}
          unoptimized
          width={120}
        />
      ) : (
        <svg aria-hidden="true" className="h-9 w-9 lg:h-[60px] lg:w-[60px]" fill="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.5 3.6-7 8-7s8 2.5 8 7z" />
        </svg>
      )}
    </div>
  );
}

export default function EditProfileBrandPanel({
  avatarUrl,
  isPremium = false,
  isLoading,
  isDisabled = false,
  onChoosePhoto,
  uploadError,
}: {
  avatarUrl?: string;
  isPremium?: boolean;
  isLoading: boolean;
  isDisabled?: boolean;
  onChoosePhoto: () => void;
  uploadError?: string;
}) {
  return (
    <aside className="flex items-center justify-center gap-5 border-0 bg-transparent p-0 sm:justify-start sm:rounded-3xl sm:border sm:border-white/10 sm:bg-[linear-gradient(160deg,#12425f,#1b2a3a_50%,#2b2057)] sm:p-5 lg:min-h-[700px] lg:w-80 lg:flex-col lg:items-center lg:justify-start lg:gap-3 lg:px-[26px] lg:pt-9 lg:text-center">
      <div className="flex shrink-0 flex-col items-center gap-3">
        {isLoading ? (
          <Skeleton className="h-[72px] w-[72px] rounded-full sm:h-[84px] sm:w-[84px] lg:h-[120px] lg:w-[120px]" />
        ) : (
          <Avatar avatarUrl={avatarUrl} isPremium={isPremium} />
        )}
        {isLoading ? (
          <Skeleton className="h-[32px] w-[128px] rounded-full" />
        ) : (
          <button
            className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-white/15 px-3.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-[#1b2a3a] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isDisabled}
            onClick={onChoosePhoto}
            type="button"
          >
            <svg aria-hidden="true" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24">
              <path d="M3 7h4l2-3h6l2 3h4v13H3z" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" />
              <circle cx="12" cy="13" r="3.5" stroke="currentColor" strokeWidth="2" />
            </svg>
            Change photo
          </button>
        )}
        {uploadError && (
          <p className="max-w-[240px] text-center text-xs font-medium text-red-300" role="alert">
            {uploadError}
          </p>
        )}
      </div>

      <div className="hidden min-w-0 sm:block lg:mt-1">
        {isLoading ? (
          <div aria-hidden="true" className="grid justify-items-center gap-3">
            <Skeleton className="h-6 w-36 rounded-md" />
            <Skeleton className="h-10 w-full max-w-[240px] rounded-md" />
          </div>
        ) : (
          <>
            <h2 className="text-xl font-bold text-white">Make it yours</h2>
            <p className="mt-2 max-w-[250px] text-[13px] leading-[1.45] text-white/80">
              Your name, photo and bio appear on your profile and on every post you write.
            </p>
          </>
        )}
      </div>
    </aside>
  );
}
