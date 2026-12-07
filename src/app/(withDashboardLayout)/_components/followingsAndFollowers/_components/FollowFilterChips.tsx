export type FollowFilter = "all" | "following" | "not-following" | "follows-you";

const filters: { label: string; value: FollowFilter }[] = [
  { label: "All", value: "all" },
  { label: "Following", value: "following" },
  { label: "Not following", value: "not-following" },
  { label: "Follows you", value: "follows-you" },
];

export default function FollowFilterChips({
  activeFilter,
  onChange,
}: {
  activeFilter: FollowFilter;
  onChange: (filter: FollowFilter) => void;
}) {
  return (
    <div aria-label="Filter people" className="flex flex-wrap gap-2" role="group">
      {filters.map(({ label, value }) => (
        <button
          aria-pressed={activeFilter === value}
          className={`rounded-full border px-4 py-[7px] text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor ${
            activeFilter === value
              ? "border-primaryColor bg-primaryColor text-white dark:border-white dark:bg-white dark:text-black"
              : "border-default-200 text-default-500 hover:border-default-300 hover:text-foreground dark:border-white/10 dark:hover:border-white/25"
          }`}
          key={value}
          onClick={() => onChange(value)}
          type="button"
        >
          {label}
        </button>
      ))}
    </div>
  );
}
