import { getPasswordCriteria } from "./passwordRules";

const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];
const strengthColors = [
  "bg-[#3f3f46]",
  "bg-red-500",
  "bg-amber-400",
  "bg-lime-400",
  "bg-green-500",
];

export default function PasswordStrengthMeter({ password }: { password: string }) {
  const criteria = getPasswordCriteria(password);
  const score = Object.values(criteria).filter(Boolean).length;
  const label = strengthLabels[score];
  const activeColor = strengthColors[score];

  return (
    <div
      aria-label={label ? `${label} password strength` : "Password strength is empty"}
      className="flex min-w-0 items-center gap-3"
      role="meter"
      aria-valuemin={0}
      aria-valuemax={4}
      aria-valuenow={score}
      aria-valuetext={label || "Empty"}
    >
      <div className="flex min-w-0 flex-1 gap-1.5" aria-hidden="true">
        {[0, 1, 2, 3].map((bar) => (
          <span
            className={`h-1.5 min-w-0 flex-1 rounded-full ${bar < score ? activeColor : "bg-[#3f3f46]"}`}
            key={bar}
          />
        ))}
      </div>
      <span className="min-w-[28px] text-right text-xs text-default-500">{label}</span>
    </div>
  );
}
