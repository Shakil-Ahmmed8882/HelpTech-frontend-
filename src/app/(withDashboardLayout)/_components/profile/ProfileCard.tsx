"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IUser } from "@/src/types";
import FollowersAndPost from "@/src/app/(withDashboardLayout)/(user)/user-dashboard/profile/_components/FollowersAndPost";

export type ProfileUser = IUser & { isVerified?: boolean };
type StoredProfile = Partial<ProfileUser>;

function UserIcon() {
  return (
    <svg aria-hidden="true" className="h-12 w-12 text-white" fill="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.5 3.6-7 8-7s8 2.5 8 7H4Z" />
    </svg>
  );
}

function VerifiedIcon() {
  return (
    <svg aria-label="Verified" className="h-[18px] w-[18px] text-primaryColor" fill="currentColor" role="img" viewBox="0 0 24 24">
      <path d="m12 2.8 2.4 1.9 3-.2 1 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-1 2.8-3-.2L12 21l-2.4-1.9-3 .2-1-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7 1-2.8 3 .2L12 2.8Z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="#09090b" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

function PremiumStar() {
  return <svg aria-hidden="true" className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="m12 2.8 2.75 5.56 6.14.9-4.45 4.34 1.05 6.12L12 16.83l-5.49 2.89 1.05-6.12L3.1 9.26l6.15-.9L12 2.8Z" /></svg>;
}

function ProfileAvatar({ user, isPremium }: { user: ProfileUser; isPremium: boolean }) {
  const [hasImageError, setHasImageError] = useState(false);
  const profilePhoto = user.profilePhoto;

  useEffect(() => setHasImageError(false), [profilePhoto]);

  return (
    <div className={`relative grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-full border-[4px] bg-gradient-to-br from-primaryColor to-violet-600 ${isPremium ? "border-amber-400 ring-4 ring-amber-400/20" : "border-[#09090b]"}`}>
      {profilePhoto && !hasImageError ? (
        <Image alt={user.username} className="object-cover" fill sizes="96px" src={profilePhoto} unoptimized onError={() => setHasImageError(true)} />
      ) : (
        <UserIcon />
      )}
    </div>
  );
}

function EditIcon() {
  return <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="m4 16.8-.9 4.1 4.1-.9L20 7.2 16.8 4 4 16.8Z" /></svg>;
}

function LockIcon() {
  return <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1Zm2 0h6V7a3 3 0 0 0-6 0v3Z" /></svg>;
}

export default function ProfileCard({ user, storedProfile }: { user: ProfileUser; storedProfile?: StoredProfile }) {
  const bio = storedProfile?.bio ?? user.bio;
  const isPremium = Boolean(user.isPremiumUser);
  const isVerified = Boolean(storedProfile?.isVerified ?? user.isVerified);
  const profilePath = user.role === "admin" ? "/admin-dashboard" : "/user-dashboard";

  return (
    <aside className="grid min-w-0 gap-4 rounded-[22px] border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b] lg:justify-items-center lg:p-6">
      <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-[96px_minmax(0,1fr)] sm:items-start lg:grid-cols-1 lg:justify-items-center">
        <div className="mx-auto sm:mx-0 lg:mx-auto"><ProfileAvatar isPremium={isPremium} user={user} /></div>
        <div className="min-w-0 sm:pt-1 lg:w-full lg:text-center">
          <div className="flex flex-wrap items-center gap-2 lg:justify-center">
            <h1 className="max-w-full truncate text-xl font-bold">{user.username}</h1>
            {isVerified && <VerifiedIcon />}
            {isPremium && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 text-xs font-semibold text-amber-400">
                <PremiumStar /> Premium
              </span>
            )}
          </div>
          <p className="mt-1 text-[13px] text-default-500">@{user.username}</p>
          {bio?.trim() && <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-5 text-default-600">{bio}</p>}
          <div className="mt-4"><FollowersAndPost id={user._id} /></div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            <Link className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primaryColor px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primaryColor/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaryColor" href={`${profilePath}/edit-profile`}>
              <EditIcon /> Edit profile
            </Link>
            <Link className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-default-200 bg-transparent px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primaryColor/50 hover:text-primaryColor focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaryColor dark:border-white/10" href={`${profilePath}/change-password`}>
              <LockIcon /> Change password
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
