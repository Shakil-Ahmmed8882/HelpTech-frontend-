
"use client";

import PrivacySettings from "./_components/PrivacySettings";

export default function PrivacySettingsPage() {
  return (
    <main className="min-h-screen px-4 pb-8 pt-[26px] sm:px-8 lg:px-9">
      <div className="mb-[18px] flex items-end justify-between gap-6 max-sm:block">
        <div>
          <h1 className="text-[28px] font-extrabold leading-tight tracking-[-.03em] text-foreground max-sm:text-[26px]">Privacy Settings</h1>
          <p className="mt-2 max-w-[640px] text-sm text-default-400">Choose what other members can see on your profile.</p>
        </div>
        <p className="inline-flex shrink-0 items-center gap-2 pb-1 text-xs text-default-500 max-sm:mt-3">
          <svg aria-hidden="true" className="h-[17px] w-[17px] text-primaryColor" fill="none" viewBox="0 0 24 24"><path d="M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8"/><path d="m9 12 2 2 4-4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8"/></svg>
          Your choices are private by default
        </p>
      </div>
      <PrivacySettings />
    </main>
  );
}
