export type LegalSection = {
  id: string;
  title: string;
  paragraphs: string[];
};

export type LegalDocument = {
  slug: "privacy-policy" | "terms";
  title: string;
  summary: string;
  lastUpdated: string;
  sections: LegalSection[];
};

export const legalDocuments: Record<LegalDocument["slug"], LegalDocument> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    summary:
      "A plain summary of the account, content, login and payment information used by HelpTech.",
    lastUpdated: "December 8, 2026",
    sections: [
      {
        id: "account-information",
        title: "Account information",
        paragraphs: [
          "A HelpTech account uses a username and email address. You can also add profile details such as a photo or bio.",
          "HelpTech uses these details to provide account, sign-in and profile features.",
        ],
      },
      {
        id: "posts-and-activity",
        title: "Posts and community activity",
        paragraphs: [
          "A post can include a title, written content, a cover image, a category and tags. HelpTech stores the post with its author so it can appear in the app's feed and profile views.",
          "HelpTech also stores comments and follow relationships to provide the comment and follow features.",
        ],
      },
      {
        id: "login-cookies",
        title: "Login cookies and activity",
        paragraphs: [
          "Login cookies keep your session signed in while you use HelpTech.",
          "Login activity records can include your account name and email, the action, IP address, device and the date or time of the event.",
        ],
      },
      {
        id: "premium-payments",
        title: "Premium payments",
        paragraphs: [
          "Premium checkout is handled through the payment gateway connected to HelpTech. HelpTech records the payment amount and transaction ID with the account.",
          "Premium status is used to control access to premium posts.",
        ],
      },
      {
        id: "how-information-is-used",
        title: "How this information is used",
        paragraphs: [
          "These account and activity records support sign-in, profiles, posts, comments, follows, premium access, payment history and login history in the HelpTech service.",
        ],
      },
      {
        id: "your-posting-choices",
        title: "Your posting choices",
        paragraphs: [
          "Posts and comments are created by members and may be shown in the parts of HelpTech where those features appear. Before you publish, consider what information you include.",
          "The date above identifies this version of the Privacy Policy.",
        ],
      },
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms of Service",
    summary:
      "The basic terms for using HelpTech to read and share technology help and interact with the community.",
    lastUpdated: "December 8, 2026",
    sections: [
      {
        id: "using-helptech",
        title: "Using HelpTech",
        paragraphs: [
          "HelpTech is a place to read and share technology tips, guides and product recommendations. The service includes posts, comments, votes and follows.",
          "These terms describe the current features available in HelpTech.",
        ],
      },
      {
        id: "accounts-and-sign-in",
        title: "Accounts and sign-in",
        paragraphs: [
          "Creating an account requires a username and email address. HelpTech uses login cookies to keep your session signed in and records login activity such as the action, IP address, device and date or time.",
          "Keep your sign-in details private and use your account for your own activity.",
        ],
      },
      {
        id: "posts-and-interactions",
        title: "Posts and interactions",
        paragraphs: [
          "Members can submit posts with written content, images, categories and tags, and can comment, vote and follow other members through the available features.",
          "You are responsible for the material you submit. Only share material you are allowed to share, and avoid including someone else's private information without permission.",
        ],
      },
      {
        id: "premium-access",
        title: "Premium access",
        paragraphs: [
          "Some posts are marked premium and are available to premium members. The current checkout amount for premium access is 500 BDT; review the amount shown at checkout before continuing.",
        ],
      },
      {
        id: "payments",
        title: "Payments",
        paragraphs: [
          "Premium checkout uses the payment gateway connected to HelpTech. HelpTech stores the payment amount and transaction ID with the account so the purchase can appear in payment history.",
          "Payment completion and processing take place through that gateway.",
        ],
      },
      {
        id: "responsible-use",
        title: "Use the service responsibly",
        paragraphs: [
          "Use HelpTech for its technology-help and community features. Do not use the service to break the law, interfere with the platform or misuse another member's account or content.",
        ],
      },
      {
        id: "terms-updates",
        title: "Updates to these terms",
        paragraphs: [
          "The date above identifies this version of the Terms of Service. Review this page when you need to check the current terms.",
        ],
      },
    ],
  },
};
