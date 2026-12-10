"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ChatIcon from "./ChatIcon";
import FixyIcon from "./FixyIcon";
import { useChat } from "./ChatProvider";

const quickLinks = [
  { label: "Create Post", path: "/user-dashboard/create-post" },
  { label: "Payment history", path: "/user-dashboard/payment-history" },
  { label: "Edit Profile", path: "/user-dashboard/edit-profile" },
];

const routeWithPrefetch = (router: ReturnType<typeof useRouter>, path: string) => ({
  onFocus: () => router.prefetch(path),
  onMouseEnter: () => router.prefetch(path),
  onClick: () => router.push(path),
});

export default function ChatPage() {
  const router = useRouter();
  const {
    conversations,
    activeId,
    activeConversation,
    openConversation,
    newConversation,
    send,
  } = useChat();
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [showInbox, setShowInbox] = useState(false);
  const [showContext, setShowContext] = useState(false);
  const messageListRef = useRef<HTMLDivElement>(null);

  const filteredConversations = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return conversations;
    return conversations.filter((conversation) =>
      `${conversation.title} ${conversation.preview}`.toLowerCase().includes(query),
    );
  }, [conversations, search]);

  useEffect(() => {
    const element = messageListRef.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [activeConversation?.id, activeConversation?.messages.length, activeConversation?.isTyping]);

  useEffect(() => {
    if (!showInbox && !showContext) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowInbox(false);
        setShowContext(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showContext, showInbox]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.trim()) return;
    send(draft);
    setDraft("");
  };

  const handleNewConversation = () => {
    newConversation();
    setShowInbox(false);
  };

  const handleOpenConversation = (id: string) => {
    openConversation(id);
    setShowInbox(false);
  };

  const userMessageCount = activeConversation?.messages.filter((message) => message.sender === "me").length ?? 0;
  const lastMessage = activeConversation?.messages.at(-1);
  const contextName = activeConversation?.id === "premium-posts"
    ? "Create Post"
    : activeConversation?.title ?? "Create Post";
  const showQuickLinks =
    userMessageCount === 0 ||
    (lastMessage?.sender === "bot" && lastMessage.text.includes("Try a suggestion below."));

  return (
    <section aria-label="Chat" className="chat-page">
      {showInbox || showContext ? (
        <button
          aria-label="Close chat panel"
          className="chat-mobile-backdrop"
          onClick={() => {
            setShowInbox(false);
            setShowContext(false);
          }}
          type="button"
        />
      ) : null}

      <aside aria-label="Conversations" className={`chat-inbox ${showInbox ? "is-mobile-open" : ""}`}>
        <div className="chat-inbox-heading">
          <h1>Chat</h1>
          <button aria-label="Start a new conversation" className="chat-icon-button" onClick={handleNewConversation} type="button">
            <ChatIcon name="plus" size={18} />
          </button>
        </div>
        <label className="chat-search">
          <ChatIcon name="search" size={15} />
          <input
            aria-label="Search conversations"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search conversations"
            type="search"
            value={search}
          />
        </label>
        <div className="chat-conversation-list">
          {filteredConversations.length > 0 ? (
            filteredConversations.map((conversation) => {
              const isActive = activeId === conversation.id;
              return (
                <button
                  aria-current={isActive ? "page" : undefined}
                  className={`chat-conversation ${isActive ? "is-active" : ""}`}
                  key={conversation.id}
                  onClick={() => handleOpenConversation(conversation.id)}
                  type="button"
                >
                  <FixyIcon className="chat-fixy-flat" size={40} />
                  <span className="chat-conversation-copy">
                    <span className="chat-conversation-title-row">
                      <strong>{conversation.title}</strong>
                      <time>{conversation.time}</time>
                    </span>
                    <span className="chat-conversation-preview">{conversation.preview}</span>
                    {conversation.tag ? (
                      <span className={`chat-tag chat-tag-${conversation.tag.toLowerCase()}`}>{conversation.tag}</span>
                    ) : null}
                  </span>
                  {!isActive && conversation.unreadCount > 0 ? <span aria-label="Unread" className="chat-unread-dot" /> : null}
                </button>
              );
            })
          ) : (
            <p className="chat-empty-inbox" role="status">
              {search.trim() ? "No conversations match your search." : "No conversations yet."}
            </p>
          )}
        </div>
      </aside>

      <section aria-label="Conversation thread" className="chat-thread">
        <header className="chat-thread-header">
          <button
            aria-label="Open conversations"
            className="chat-icon-button chat-mobile-inbox-button"
            onClick={() => setShowInbox(true)}
            type="button"
          >
            <ChatIcon name="inbox" size={17} />
          </button>
          <FixyIcon className="chat-fixy-flat" size={42} />
          <div className="chat-thread-heading">
            <strong>Fixy</strong>
            <span>HelpTech help · {contextName}</span>
          </div>
          <span className="chat-tag chat-tag-draft">Draft</span>
          <button
            aria-label="Toggle conversation context"
            className="chat-icon-button chat-context-toggle"
            onClick={() => setShowContext((current) => !current)}
            type="button"
          >
            <ChatIcon name="ellipsis" size={17} />
          </button>
        </header>

        <div aria-live="polite" className="chat-thread-messages" ref={messageListRef}>
          {activeConversation?.messages.map((message) => (
            <div className={`chat-message ${message.sender === "me" ? "is-me" : ""}`} key={message.id}>
              <span>{message.text}</span>
              <time>{message.time}</time>
            </div>
          ))}
          {activeConversation?.messages.length === 0 ? (
            <p className="chat-empty-thread">No messages yet. Ask Fixy a question to get started.</p>
          ) : null}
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
                <button key={link.path} {...routeWithPrefetch(router, link.path)} type="button">
                  {link.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <form className="chat-page-composer" onSubmit={submit}>
          <button aria-label="Attach a file" className="chat-icon-button chat-attach-button" type="button">
            <ChatIcon name="paperclip" size={17} />
          </button>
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
      </section>

      <aside
        aria-label="Conversation context"
        className={`chat-context ${showContext ? "is-mobile-open is-collapsed" : ""}`}
      >
        <div className="chat-context-heading-row">
          <div className="chat-context-label">Context</div>
          <button
            aria-label="Close context panel"
            className="chat-icon-button chat-context-close"
            onClick={() => setShowContext(false)}
            type="button"
          >
            <ChatIcon name="x" size={15} />
          </button>
        </div>
        <h2>Create Post</h2>
        <dl className="chat-context-details">
          <div><dt>Category</dt><dd>Technology</dd></div>
          <div><dt>Access</dt><dd>Premium</dd></div>
          <div><dt>Status</dt><dd>Draft</dd></div>
        </dl>
        <div className="chat-context-actions">
          <button {...routeWithPrefetch(router, "/user-dashboard/create-post")} type="button">Open Create Post</button>
          <button {...routeWithPrefetch(router, "/user-dashboard/payment-history")} type="button">Payment history</button>
        </div>
      </aside>
    </section>
  );
}
