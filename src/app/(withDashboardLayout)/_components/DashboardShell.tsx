"use client";

import { ReactNode, useState } from "react";
import SidebarWrapper from "./sidebar/SidebarWrapper";
import DashboardNavbar from "./navbar/DashboardNavbar";
import ChatPopup from "@/src/chat/ChatPopup";

export default function DashboardShell({ children }: { children: ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {isSidebarOpen && (
        <button
          aria-label="Close dashboard menu"
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
          type="button"
        />
      )}
      <SidebarWrapper
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="min-h-screen lg:ml-[260px]">
        <DashboardNavbar onMenuClick={() => setIsSidebarOpen(true)}>
          {children}
        </DashboardNavbar>
      </div>
      <ChatPopup />
    </div>
  );
}
