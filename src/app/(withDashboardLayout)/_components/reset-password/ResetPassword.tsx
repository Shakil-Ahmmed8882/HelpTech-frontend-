"use client";

import HTInput from "@/src/components/form/HTInput";
import { useUser } from "@/src/context/user.provider";
import { useResetPassword } from "@/src/hooks/auth.hook";
import { resetPasswordSchema } from "@/src/schemas/logoin.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@nextui-org/button";
import { Skeleton } from "@nextui-org/skeleton";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { z } from "zod";
import PasswordChecklist from "./PasswordChecklist";

const changePasswordFormSchema = resetPasswordSchema
  .extend({ confirmPassword: z.string() })
  .superRefine(({ newPassword, confirmPassword }, context) => {
    if (confirmPassword && confirmPassword.trim() !== newPassword) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["confirmPassword"],
        message: "Passwords do not match",
      });
    }
  });

type ChangePasswordValues = z.infer<typeof changePasswordFormSchema>;

const passwordInputClasses = {
  base: "w-full",
  input: "text-sm text-foreground placeholder:text-default-500",
  inputWrapper:
    "h-[46px] min-h-[46px] rounded-xl border border-transparent bg-[#27272a] shadow-none data-[hover=true]:bg-[#2f2f33] group-data-[focus=true]:border-primaryColor group-data-[focus=true]:ring-2 group-data-[focus=true]:ring-primaryColor/25 group-data-[invalid=true]:border-danger",
};

function VisibilityButton({
  isVisible,
  label,
  onToggle,
  disabled,
}: {
  isVisible: boolean;
  label: string;
  onToggle: () => void;
  disabled: boolean;
}) {
  return (
    <button
      aria-label={isVisible ? `Hide ${label}` : `Show ${label}`}
      className="rounded-md p-1 text-default-500 outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-primaryColor disabled:cursor-not-allowed disabled:opacity-60"
      disabled={disabled}
      onClick={onToggle}
      onMouseDown={(event) => event.preventDefault()}
      type="button"
    >
      <svg aria-hidden="true" className="h-[17px] w-[17px]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" className="fill-[#18181b]" />
        {isVisible && <path d="m4 4 16 16" fill="none" stroke="currentColor" strokeWidth="2" />}
      </svg>
    </button>
  );
}

function ChangePasswordSkeleton() {
  return (
    <main className="px-4 pb-6 pt-[26px] sm:px-8 lg:px-9">
      <header className="grid gap-2">
        <Skeleton className="h-8 w-56 rounded-lg" />
        <Skeleton className="h-4 w-72 rounded-md" />
      </header>
      <div className="grid gap-[18px] lg:grid-cols-[minmax(0,1fr)_340px]">
        <section aria-label="Loading change password form" className="grid content-start gap-4 rounded-[22px] border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b] sm:p-[26px]" role="status">
          <div className="grid gap-2">
            <Skeleton className="h-4 w-24 rounded" />
            <Skeleton className="h-[46px] rounded-xl" />
          </div>
          <div className="grid gap-2">
            <Skeleton className="h-4 w-40 rounded" />
            <Skeleton className="h-[46px] rounded-xl" />
          </div>
          <Skeleton className="ml-auto h-11 w-full rounded-xl sm:w-[104px]" />
        </section>
        <aside aria-label="Loading password checklist" className="grid content-start gap-4 rounded-[22px] border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b] sm:p-[26px]" role="status">
          <Skeleton className="h-5 w-40 rounded" />
          <Skeleton className="h-2 rounded-full" />
          {[0, 1, 2, 3].map((item) => <Skeleton className="h-5 w-48 rounded" key={item} />)}
        </aside>
      </div>
    </main>
  );
}

const ResetPasswordPage = () => {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const { mutateAsync: resetPassword, isPending } = useResetPassword("Password updated");
  const [isNewPasswordVisible, setNewPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [canRetry, setCanRetry] = useState(false);
  const methods = useForm<ChangePasswordValues>({
    defaultValues: { newPassword: "", confirmPassword: "" },
    mode: "onChange",
    resolver: zodResolver(changePasswordFormSchema),
  });
  const newPassword = methods.watch("newPassword", "");
  const confirmPassword = methods.watch("confirmPassword", "");
  const canSave = Boolean(
    user?._id &&
    methods.formState.isValid &&
    newPassword.length >= 6 &&
    confirmPassword.length > 0 &&
    newPassword === confirmPassword,
  );

  useEffect(() => {
    if (!isLoading && !user) router.replace("/login");
  }, [isLoading, router, user]);

  const handleResetPassword: SubmitHandler<ChangePasswordValues> = async ({ newPassword }) => {
    if (!user?._id) return;
    setCanRetry(false);

    try {
      await resetPassword({ userId: user._id, newPassword });
      methods.reset({ newPassword: "", confirmPassword: "" });
      setNewPasswordVisible(false);
      setConfirmPasswordVisible(false);
    } catch (error) {
      setCanRetry(
        (error as Error)?.message?.startsWith("Network error:") ?? false,
      );
    }
  };

  if (isLoading || !user) return <ChangePasswordSkeleton />;

  return (
    <main className="px-4 pb-6 pt-[26px] sm:px-8 lg:px-9">
      <header>
        <h1 className="text-[28px] font-extrabold leading-[1.15] tracking-tight">Change Password</h1>
        <p className="mt-2 text-sm text-default-500">Choose a new password for your account.</p>
      </header>

      <div className="grid gap-[18px] lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className="grid content-start gap-[14px] rounded-[22px] border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b] sm:p-[26px]">
          <FormProvider {...methods}>
            <form
              className="grid gap-[14px]"
              noValidate
              onSubmit={methods.handleSubmit(handleResetPassword)}
            >
              <div className="grid gap-1.5">
                <label className="text-xs font-semibold text-default-500" htmlFor="new-password">
                  New password
                </label>
                <HTInput
                  classNames={passwordInputClasses}
                  disabled={isPending}
                  endContent={
                    <VisibilityButton
                      isVisible={isNewPasswordVisible}
                      label="new password"
                      disabled={isPending}
                      onToggle={() => setNewPasswordVisible((visible) => !visible)}
                    />
                  }
                  id="new-password"
                  label=""
                  name="newPassword"
                  placeholder="Enter a new password"
                  type={isNewPasswordVisible ? "text" : "password"}
                />
              </div>

              <div className="grid gap-1.5">
                <label className="text-xs font-semibold text-default-500" htmlFor="confirm-password">
                  Confirm new password
                </label>
                <HTInput
                  classNames={passwordInputClasses}
                  disabled={isPending}
                  endContent={
                    <VisibilityButton
                      isVisible={isConfirmPasswordVisible}
                      label="confirm password"
                      disabled={isPending}
                      onToggle={() => setConfirmPasswordVisible((visible) => !visible)}
                    />
                  }
                  id="confirm-password"
                  label=""
                  name="confirmPassword"
                  placeholder="Enter the password again"
                  type={isConfirmPasswordVisible ? "text" : "password"}
                />
              </div>

              <div className="flex justify-end pt-1">
                <Button
                  className="h-[45px] min-h-[45px] w-full min-w-[104px] rounded-xl bg-primaryColor px-[34px] font-semibold text-white sm:w-auto"
                  isDisabled={!canSave || isPending}
                  isLoading={isPending}
                  type="submit"
                >
                  {canRetry ? "Retry" : "Save"}
                </Button>
              </div>
            </form>
          </FormProvider>
        </section>
        <PasswordChecklist password={newPassword} />
      </div>
    </main>
  );
};

export default ResetPasswordPage;
