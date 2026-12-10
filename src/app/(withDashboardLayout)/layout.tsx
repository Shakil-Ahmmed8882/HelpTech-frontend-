import { ReactNode } from "react";
import DashboardShell from "./_components/DashboardShell";
import { ChatProvider } from "@/src/chat/ChatProvider";
import "@/src/chat/chat.css";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <ChatProvider>
      <DashboardShell>{children}</DashboardShell>
    </ChatProvider>
  );
};

export default layout;
