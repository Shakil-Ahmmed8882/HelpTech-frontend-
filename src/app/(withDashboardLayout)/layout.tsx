import { ReactNode } from "react";
import DashboardShell from "./_components/DashboardShell";

const layout = ({ children }: { children: ReactNode }) => {
  return <DashboardShell>{children}</DashboardShell>;
};

export default layout;
