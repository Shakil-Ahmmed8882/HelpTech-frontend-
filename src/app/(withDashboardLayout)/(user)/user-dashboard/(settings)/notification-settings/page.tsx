"use client";

import NotificationPreferences from "./_components/NotificationPreferences";

export default function NotificationSettingsPage() {
  return (
    <main className="min-h-screen px-4 pb-8 pt-[26px] sm:px-8 lg:px-9">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="mb-[18px]">
          <h1 className="text-[28px] font-extrabold leading-tight tracking-[-.03em] text-foreground">Notification Preferences</h1>
          <p className="mt-2 max-w-[640px] text-sm text-default-400">Choose what you want to be notified about.</p>
        </div>
        <NotificationPreferences />
      </div>
    </main>
  );
}
