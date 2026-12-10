import { getPasswordCriteria } from "./passwordRules";
import PasswordStrengthMeter from "./PasswordStrengthMeter";

const checklistRows = [
  { key: "length", label: "6 or more characters" },
  { key: "number", label: "A number" },
  { key: "uppercase", label: "An uppercase letter" },
  { key: "symbol", label: "A symbol" },
] as const;

export default function PasswordChecklist({ password }: { password: string }) {
  const criteria = getPasswordCriteria(password);

  return (
    <aside className="grid content-start gap-[14px] rounded-[22px] border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b] sm:p-[26px]">
      <h2 className="text-base font-bold">Password strength</h2>
      <PasswordStrengthMeter password={password} />
      <ul aria-label="Password requirements" className="grid gap-2.5">
        {checklistRows.map(({ key, label }) => {
          const complete = criteria[key];
          return (
            <li
              className={`flex items-center gap-2.5 text-sm ${complete ? "text-default-700 dark:text-[#d4d4d8]" : "text-default-500"}`}
              key={key}
            >
              <span
                aria-label={complete ? "Complete" : "Not complete"}
                className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${complete ? "border-green-500 bg-green-500 text-[#09090b]" : "border-[#52525b]"}`}
                role="img"
              >
                {complete && (
                  <svg aria-hidden="true" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24">
                    <path d="m5 12 4.5 4.5L19 7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                  </svg>
                )}
              </span>
              {label}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
