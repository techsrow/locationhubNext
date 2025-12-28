export const menu = [
  { name: "Home", href: "/" },
  { name: "Sets", href: "/sets-1" },
  { name: "Setups", href: "/setups" },
  {
    name: "Add On Services",
    children: [
      { name: "Photographers", href: "/services/photographers" },
      { name: "Cinematographers", href: "/services/cinematographers" },
      { name: "Overnight Accommodation", href: "/services/accommodation" },
      { name: "Restaurant", href: "/services/restaurant" },
      { name: "Props", href: "/services/props" },
      { name: "Makeup Artist", href: "/services/makeup" },
      {
        name: "Costumes",
        children: [
          { name: "Bride", href: "/add-on-services/costumes/bride" },
          { name: "Groom", href: "/add-on-services/costumes/groom" },
        ],
      },
    ],
  },
  { name: "Book Now", href: "/book-now" },
  { name: "FAQ", href: "/faq" },
  { name: "About Us", href: "/about-us" },
  { name: "Contact Us", href: "/contact-us" },
];
