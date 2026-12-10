"use client";

import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { chatSeed, GREETING, type ChatConversation, type ChatMessage } from "./seed";

interface ChatContextValue {
  conversations: ChatConversation[];
  activeId: string;
  activeConversation: ChatConversation | undefined;
  unreadCount: number;
  popupOpen: boolean;
  setPopupOpen: Dispatch<SetStateAction<boolean>>;
  send: (text: string) => void;
  openConversation: (id: string) => void;
  newConversation: () => void;
}

const ChatContext = createContext<ChatContextValue | undefined>(undefined);

const replyFor = (text: string) => {
  const normalized = text.toLowerCase();
  if (/premium|pay|price/.test(normalized)) {
    return "In Create Post, switch on Premium before you publish. Premium posts are for paying users.";
  }
  if (/edit|post/.test(normalized)) {
    return "Yes. Open My Posts and choose Edit.";
  }
  if (/follow/.test(normalized)) {
    return "People you follow appear here.";
  }
  return "I can help with posts, premium and your account. Try a suggestion below.";
};

const currentTime = () =>
  new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit" }).format(new Date());

export function ChatProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState<ChatConversation[]>(() =>
    chatSeed.map((conversation) => ({ ...conversation, messages: [...conversation.messages] })),
  );
  const [activeId, setActiveId] = useState(chatSeed[0]?.id ?? "");
  const [popupOpen, setPopupOpen] = useState(false);
  const activeIdRef = useRef(chatSeed[0]?.id ?? "");
  const messageCounter = useRef(0);
  const conversationCounter = useRef(0);
  const pendingCounts = useRef(new Map<string, number>());
  const pendingTimers = useRef(new Set<number>());

  useEffect(
    () => () => {
      pendingTimers.current.forEach((timer) => window.clearTimeout(timer));
      pendingTimers.current.clear();
    },
    [],
  );

  const openConversation = useCallback((id: string) => {
    activeIdRef.current = id;
    setActiveId(id);
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === id ? { ...conversation, unreadCount: 0 } : conversation,
      ),
    );
  }, []);

  const newConversation = useCallback(() => {
    conversationCounter.current += 1;
    const id = `new-chat-${Date.now()}-${conversationCounter.current}`;
    const greeting: ChatMessage = {
      id: `message-${++messageCounter.current}`,
      sender: "bot",
      text: GREETING,
      time: currentTime(),
    };
    const conversation: ChatConversation = {
      id,
      title: "New chat",
      preview: GREETING,
      time: "NOW",
      unreadCount: 0,
      messages: [greeting],
    };
    activeIdRef.current = id;
    setActiveId(id);
    setConversations((current) => [conversation, ...current]);
  }, []);

  const send = useCallback((text: string) => {
    const messageText = text.trim();
    const conversationId = activeIdRef.current;
    if (!messageText || !conversationId) return;

    const now = currentTime();
    const message: ChatMessage = {
      id: `message-${++messageCounter.current}`,
      sender: "me",
      text: messageText,
      time: now,
    };
    const reply: ChatMessage = {
      id: `message-${++messageCounter.current}`,
      sender: "bot",
      text: replyFor(messageText),
      time: now,
    };

    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              preview: messageText,
              time: now,
              isTyping: true,
              messages: [...conversation.messages, message],
            }
          : conversation,
      ),
    );

    pendingCounts.current.set(conversationId, (pendingCounts.current.get(conversationId) ?? 0) + 1);
    let timer = 0;
    timer = window.setTimeout(() => {
      const remaining = Math.max(0, (pendingCounts.current.get(conversationId) ?? 1) - 1);
      if (remaining === 0) pendingCounts.current.delete(conversationId);
      else pendingCounts.current.set(conversationId, remaining);
      pendingTimers.current.delete(timer);

      setConversations((current) =>
        current.map((conversation) =>
          conversation.id === conversationId
            ? {
                ...conversation,
                preview: reply.text,
                time: currentTime(),
                isTyping: remaining > 0,
                unreadCount:
                  activeIdRef.current === conversationId
                    ? conversation.unreadCount
                    : conversation.unreadCount + 1,
                messages: [...conversation.messages, reply],
              }
            : conversation,
        ),
      );
    }, 700);
    pendingTimers.current.add(timer);
  }, []);

  const activeConversation = conversations.find((conversation) => conversation.id === activeId);
  const unreadCount = conversations.reduce((total, conversation) => total + conversation.unreadCount, 0);
  const value = useMemo<ChatContextValue>(
    () => ({
      conversations,
      activeId,
      activeConversation,
      unreadCount,
      popupOpen,
      setPopupOpen,
      send,
      openConversation,
      newConversation,
    }),
    [
      activeConversation,
      activeId,
      conversations,
      newConversation,
      openConversation,
      popupOpen,
      send,
      unreadCount,
    ],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) throw new Error("useChat must be used inside ChatProvider");
  return context;
}
