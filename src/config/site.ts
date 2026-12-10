export type SiteConfig = typeof siteConfig;


export const siteConfig = {
  name: "HelpTech",
  description: "Your beautiful place to grow your tech knowledge.",
  navItems: [
    { label: "Home", href: "/" },
    {
      label: "Pricing/Plan",
      href: "/pricing",
    },
    { label: "About Us", href: "/about" },
  ],
  navMenuItems: [
    { label: "Home", href: "/" },
    { label: "Pricing/Plan", href: "/pricing" },
    { label: "About Us", href: "/about" },
  ],
};
