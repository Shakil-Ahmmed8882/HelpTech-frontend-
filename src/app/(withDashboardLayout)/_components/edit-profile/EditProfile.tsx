"use client";

import HTForm from "@/src/components/form/HTForm";
import HTInput from "@/src/components/form/HTInput";
import { useUser } from "@/src/context/user.provider";
import { useUpdateUserInfo } from "@/src/hooks/auth.hook";
import { useGetDBStoredUser } from "@/src/hooks/user.hook";
import type { IUser } from "@/src/types";
import { uploadToImageBB } from "@/src/utils/uploadImage";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@nextui-org/button";
import { Skeleton } from "@nextui-org/skeleton";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { useFormContext } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { z } from "zod";
import EditProfileBrandPanel from "./EditProfileBrandPanel";

const editProfileSchema = z.object({
  username: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().email("Enter a valid email address"),
  bio: z.string().max(160, "Bio must be 160 characters or fewer"),
});

type EditProfileValues = z.infer<typeof editProfileSchema>;

function ProfileFormSkeleton() {
  return (
    <section
      aria-label="Loading profile form"
      className="grid min-h-[520px] content-start gap-5 rounded-3xl border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b] sm:p-7 lg:min-h-[700px] lg:p-[30px]"
      role="status"
    >
      <Skeleton className="h-8 w-40 rounded-lg" />
      <div className="grid gap-5">
        {["name", "email", "bio"].map((field) => (
          <div className="grid gap-2" key={field}>
            <Skeleton className="h-4 w-14 rounded" />
            <Skeleton className={field === "bio" ? "h-[92px] rounded-xl" : "h-[46px] rounded-xl"} />
          </div>
        ))}
      </div>
    </section>
  );
}

function UnsavedChangesGuard({
  hasPhotoChange,
  resetToken,
}: {
  hasPhotoChange: boolean;
  resetToken: number;
}) {
  const { formState, getValues, reset } = useFormContext<EditProfileValues>();
  const isDirty = formState.isDirty;

  useEffect(() => {
    if (resetToken > 0) reset(getValues());
  }, [getValues, reset, resetToken]);

  useEffect(() => {
    if (!isDirty && !hasPhotoChange) return;

    const confirmLeave = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", confirmLeave);
    return () => window.removeEventListener("beforeunload", confirmLeave);
  }, [hasPhotoChange, isDirty]);

  return null;
}

function BioField({ disabled }: { disabled: boolean }) {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext<EditProfileValues>();
  const bio = watch("bio", "");
  const bioError = errors.bio?.message as string | undefined;

  return (
    <div className="grid gap-1.5">
      <label className="text-xs font-semibold text-default-500" htmlFor="profile-bio">
        Bio
      </label>
      <textarea
        {...register("bio")}
        aria-describedby={bioError ? "profile-bio-error profile-bio-count" : "profile-bio-count"}
        aria-invalid={Boolean(bioError)}
        className={`min-h-[92px] w-full resize-y rounded-xl border bg-[#27272a] px-3.5 py-3 text-sm text-foreground outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-default-500 focus:border-primaryColor focus:ring-2 focus:ring-primaryColor/25 disabled:cursor-not-allowed disabled:opacity-60 ${bioError ? "border-danger" : "border-transparent"}`}
        disabled={disabled}
        id="profile-bio"
        maxLength={160}
        rows={3}
      />
      <div className="flex min-h-5 items-center justify-between gap-3">
        {bioError ? (
          <p className="text-xs text-danger" id="profile-bio-error">{bioError}</p>
        ) : (
          <span />
        )}
        <span className="ml-auto text-xs tabular-nums text-default-500" id="profile-bio-count">
          {bio.length}/160
        </span>
      </div>
    </div>
  );
}

const EditProfile = () => {
  const { user, setUser, isLoading: isUserLoading } = useUser();
  const profileQuery = useGetDBStoredUser(user?._id);
  const queryClient = useQueryClient();
  const photoInputRef = useRef<HTMLInputElement>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [resetToken, setResetToken] = useState(0);
  const { mutateAsync: updateUserInfo, isPending } = useUpdateUserInfo("Profile updated");

  const storedUser = profileQuery.data?.data as Partial<IUser> | undefined;
  const currentPhoto = storedUser?.profilePhoto ?? user?.profilePhoto ?? "";
  const isLoading = isUserLoading || (Boolean(user?._id) && profileQuery.isLoading);
  const isSaving = isUploading || isPending;

  const onPhotoSelected = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    event.currentTarget.value = "";

    setUploadError("");
    setPhotoFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setPhotoPreview(reader.result);
    };
    reader.onerror = () => {
      setPhotoFile(null);
      setPhotoPreview(null);
      setUploadError("This photo could not be previewed. Your current photo is unchanged.");
    };
    reader.readAsDataURL(file);
  };

  const handleEditProfile: SubmitHandler<EditProfileValues> = async (data) => {
    if (!user) return;

    let profilePhoto = currentPhoto;
    setUploadError("");
    if (photoFile) {
      setIsUploading(true);
      try {
        profilePhoto = (await uploadToImageBB(photoFile)) ?? "";
      } finally {
        setIsUploading(false);
      }

      if (!profilePhoto) {
        setPhotoFile(null);
        setPhotoPreview(null);
        setUploadError("Photo upload failed. Your previous photo is unchanged.");
        return;
      }
    }

    const userData: EditProfileValues & { profilePhoto?: string } = {
      username: data.username.trim(),
      email: data.email.trim(),
      bio: data.bio,
      ...(profilePhoto ? { profilePhoto } : {}),
    };

    try {
      await updateUserInfo({ id: user._id, userData });
      setUser({
        ...user,
        username: userData.username,
        email: userData.email,
        bio: userData.bio,
        profilePhoto: profilePhoto || user.profilePhoto,
      });
      void queryClient.invalidateQueries({ queryKey: ["DB_USER", user._id] });
      setPhotoFile(null);
      setPhotoPreview(profilePhoto || null);
      setResetToken((token) => token + 1);
    } catch {
      // The mutation displays the server's message and leaves the form values intact.
    }
  };

  if (isLoading || !user) {
    return (
      <main className="px-4 py-6 sm:px-8">
        <div className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
          <EditProfileBrandPanel isLoading onChoosePhoto={() => undefined} />
          <ProfileFormSkeleton />
        </div>
      </main>
    );
  }

  return (
    <main className="px-4 py-6 sm:px-8">
      <div className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
        <EditProfileBrandPanel
          avatarUrl={photoPreview ?? currentPhoto}
          isDisabled={isSaving}
          isLoading={false}
          isPremium={Boolean(user.isPremiumUser)}
          onChoosePhoto={() => photoInputRef.current?.click()}
          uploadError={uploadError}
        />
        <input
          accept="image/jpeg,image/png,image/webp"
          aria-label="Choose a profile photo"
          className="sr-only"
          onChange={onPhotoSelected}
          ref={photoInputRef}
          type="file"
        />

        <section className="grid min-h-[520px] content-start gap-5 rounded-3xl border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b] sm:p-7 lg:min-h-[700px] lg:gap-[14px] lg:p-[30px]">
          <h1 className="text-2xl font-extrabold tracking-tight">Edit profile</h1>
          <HTForm
            defaultValues={{
              username: user.username ?? "",
              email: user.email ?? "",
              bio: storedUser?.bio ?? user.bio ?? "",
            }}
            noValidate
            onSubmit={handleEditProfile}
            resolver={zodResolver(editProfileSchema)}
          >
            <UnsavedChangesGuard hasPhotoChange={Boolean(photoFile)} resetToken={resetToken} />
            <div className="grid gap-5">
              <div className="grid gap-1.5">
                <label className="text-xs font-semibold text-default-500" htmlFor="profile-name">
                  Name
                </label>
                <HTInput
                  classNames={{
                    base: "w-full",
                    input: "text-sm text-foreground placeholder:text-default-500",
                    inputWrapper: "h-[46px] min-h-[46px] rounded-xl border border-transparent bg-[#27272a] shadow-none data-[hover=true]:bg-[#2f2f33] group-data-[focus=true]:border-primaryColor group-data-[focus=true]:ring-2 group-data-[focus=true]:ring-primaryColor/25",
                  }}
                  disabled={isSaving}
                  id="profile-name"
                  label=""
                  name="username"
                  placeholder="Your name"
                />
              </div>
              <div className="grid gap-1.5">
                <label className="text-xs font-semibold text-default-500" htmlFor="profile-email">
                  Email
                </label>
                <HTInput
                  classNames={{
                    base: "w-full",
                    input: "text-sm text-foreground placeholder:text-default-500",
                    inputWrapper: "h-[46px] min-h-[46px] rounded-xl border border-transparent bg-[#27272a] shadow-none data-[hover=true]:bg-[#2f2f33] group-data-[focus=true]:border-primaryColor group-data-[focus=true]:ring-2 group-data-[focus=true]:ring-primaryColor/25",
                  }}
                  disabled={isSaving}
                  id="profile-email"
                  label=""
                  name="email"
                  placeholder="you@example.com"
                  type="email"
                />
              </div>
              <BioField disabled={isSaving} />
            </div>
            <div className="sticky bottom-0 -mx-5 mt-1 flex justify-end bg-default-50/95 px-5 py-4 dark:bg-[#18181b]/95 sm:static sm:mx-0 sm:bg-transparent sm:px-0 sm:py-0">
              <Button
                className="w-full rounded-xl bg-primaryColor px-[34px] font-semibold text-white sm:ml-auto sm:w-auto"
                isDisabled={isSaving}
                isLoading={isSaving}
                type="submit"
              >
                Save
              </Button>
            </div>
          </HTForm>
        </section>
      </div>
    </main>
  );
};

export default EditProfile;
