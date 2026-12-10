export type ChatSender = "bot" | "me";

export interface ChatMessage {
  id: string;
  sender: ChatSender;
  text: string;
  time: string;
}

export interface ChatConversation {
  id: string;
  title: string;
  preview: string;
  time: string;
  tag?: "Open" | "Done";
  unreadCount: number;
  messages: ChatMessage[];
  isTyping?: boolean;
}

export const GREETING = "Hi! Ask me about posts, premium content or your account.";

export const chatSeed: ChatConversation[] = [
  {
    id: "premium-posts",
    title: "Premium posts",
    preview: "Create Post, then switch on Premium.",
    time: "10:42",
    tag: "Open",
    unreadCount: 2,
    messages: [
      { id: "premium-1", sender: "bot", text: GREETING, time: "10:40" },
      { id: "premium-2", sender: "me", text: "How do I make a post premium?", time: "10:41" },
      {
        id: "premium-3",
        sender: "bot",
        text: "In Create Post, switch on Premium before you publish. Premium posts are for paying users.",
        time: "10:41",
      },
      { id: "premium-4", sender: "me", text: "Can I still edit it afterwards?", time: "10:42" },
      { id: "premium-5", sender: "bot", text: "Yes. Open My Posts and choose Edit.", time: "10:42" },
    ],
  },
  {
    id: "payment-history",
    title: "Payment history",
    preview: "Where to find your receipts.",
    time: "MON",
    tag: "Done",
    unreadCount: 0,
    messages: [],
  },
  {
    id: "edit-profile",
    title: "Edit profile",
    preview: "Photo and bio live in Edit Profile.",
    time: "SUN",
    unreadCount: 0,
    messages: [],
  },
  {
    id: "following",
    title: "Following",
    preview: "People you follow appear here.",
    time: "AUG 4",
    unreadCount: 0,
    messages: [],
  },
];
