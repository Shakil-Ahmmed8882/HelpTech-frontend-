export type SiteConfig = typeof siteConfig;


export const siteConfig = {
  name: "HelpTech",
  description: "Your beautiful place to grow your tech knowledge.",
  navItems: [

    {
      label: "Pricing/Plan",
      href: "/pricing",
    }
  ],

  navMenuItems: [
  
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Pricing/Plan",
      href: "/pricing",
    },
    {
      label: "Write Post",
      href: "/write",
    },
    {
      label: "Contact",
      href: "/contact",
    },
  ],
};
