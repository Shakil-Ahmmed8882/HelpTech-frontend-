"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import ChatIcon from "./ChatIcon";
import FixyIcon from "./FixyIcon";
import { useChat } from "./ChatProvider";

const FULL_CHAT_PATH = "/user-dashboard/chat";
const quickLinks = [
  { label: "Create a post", path: "/user-dashboard/create-post" },
  { label: "Payment history", path: "/user-dashboard/payment-history" },
  { label: "Edit profile", path: "/user-dashboard/edit-profile" },
];

export default function ChatPopup() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    activeConversation,
    activeId,
    unreadCount,
    popupOpen,
    setPopupOpen,
    openConversation,
    send,
  } = useChat();
  const [draft, setDraft] = useState("");
  const messageListRef = useRef<HTMLDivElement>(null);
  const hidden = pathname === FULL_CHAT_PATH || pathname.startsWith("/admin-dashboard");

  useEffect(() => {
    if (!popupOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPopupOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [popupOpen, setPopupOpen]);

  useEffect(() => {
    const element = messageListRef.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [activeConversation?.messages.length, activeConversation?.isTyping, popupOpen]);

  if (hidden) return null;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.trim()) return;
    send(draft);
    setDraft("");
  };

  const userMessageCount = activeConversation?.messages.filter((message) => message.sender === "me").length ?? 0;
  const lastMessage = activeConversation?.messages.at(-1);
  const contextName = activeConversation?.id === "premium-posts"
    ? "Create Post"
    : activeConversation?.title ?? "Create Post";
  const showQuickLinks =
    userMessageCount === 0 ||
    (lastMessage?.sender === "bot" && lastMessage.text.includes("Try a suggestion below."));

  const openFullChat = () => {
    setPopupOpen(false);
    router.push(FULL_CHAT_PATH);
  };

  const openQuickLink = (path: string) => {
    setPopupOpen(false);
    router.push(path);
  };

  const togglePopup = () => {
    if (!popupOpen) openConversation(activeId);
    setPopupOpen((current) => !current);
  };

  return (
    <>
      {popupOpen ? (
        <section aria-label="Fixy chat" aria-modal="false" className="chat-popup-panel" role="region">
          <header className="chat-popup-header">
            <FixyIcon className="chat-fixy-flat" size={42} />
            <div className="chat-popup-heading">
              <strong>Fixy</strong>
              <span>HelpTech help · {contextName}</span>
            </div>
            <button
              aria-label="Open full chat"
              className="chat-icon-button chat-popup-full-link"
              onClick={openFullChat}
              onFocus={() => router.prefetch(FULL_CHAT_PATH)}
              onMouseEnter={() => router.prefetch(FULL_CHAT_PATH)}
              type="button"
            >
              <ChatIcon name="arrow" size={15} />
            </button>
            <button
              aria-label="Close Fixy chat"
              className="chat-icon-button chat-popup-close"
              onClick={() => setPopupOpen(false)}
              type="button"
            >
              <ChatIcon name="x" size={16} />
            </button>
          </header>
          <div aria-live="polite" className="chat-popup-messages" ref={messageListRef}>
            {activeConversation?.messages.map((message) => (
              <div className={`chat-message ${message.sender === "me" ? "is-me" : ""}`} key={message.id}>
                <span>{message.text}</span>
                <time>{message.time}</time>
              </div>
            ))}
            {activeConversation?.isTyping ? (
              <div aria-label="Fixy is typing" className="chat-typing" role="status">
                <span />
                <span />
                <span />
              </div>
            ) : null}
            {showQuickLinks ? (
              <div aria-label="Quick links" className="chat-quick-links">
                {quickLinks.map((link) => (
                  <button
                    key={link.path}
                    onClick={() => openQuickLink(link.path)}
                    onFocus={() => router.prefetch(link.path)}
                    onMouseEnter={() => router.prefetch(link.path)}
                    type="button"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="chat-popup-composer-wrap">
            <div className="chat-context-chip">
              <span>Context</span>
              <strong>Create Post</strong>
              <b>Draft</b>
            </div>
            <form className="chat-popup-composer" onSubmit={submit}>
              <input
                aria-label="Ask Fixy a question"
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Ask about a post..."
                value={draft}
              />
              <button aria-label="Send message" className="chat-send-button" disabled={!draft.trim()} type="submit">
                <ChatIcon name="send" size={16} />
              </button>
            </form>
          </div>
        </section>
      ) : null}
      <button
        aria-label={popupOpen ? "Close Fixy chat" : `Open Fixy chat${unreadCount ? `, ${unreadCount} unread messages` : ""}`}
        className="chat-launcher"
        onClick={togglePopup}
        type="button"
      >
        <FixyIcon badge={popupOpen ? undefined : unreadCount} open={popupOpen} size={56} />
      </button>
    </>
  );
}
