import { format, isValid, parseISO } from "date-fns";
import { ILoginHistory } from "@/src/types/history.type";

export const formatActivityDate = (value: string) => {
  const date = parseISO(value);
  return isValid(date) ? format(date, "EEE, d MMM yyyy, h:mm a") : "—";
};

export const firstIpAddress = (ip: string) => ip.split(",")[0]?.trim() || "—";

export const mostRecentActivity = (records: ILoginHistory[]) =>
  records.reduce<ILoginHistory | null>((latest, record) => {
    if (!latest) return record;
    return Date.parse(record.createdAt) > Date.parse(latest.createdAt) ? record : latest;
  }, null);
