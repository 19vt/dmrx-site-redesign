export const services = [
  {
    name: "Generator modules",
    category: "Modules",
    description: "Food, drink and retail modules. Browse the rack and check what is ready.",
    path: "/food",
    icon: "zap",
  },
  {
    name: "Mail inboxes",
    category: "Tools",
    description: "Your own dmrx inbox. Keep your messages and verification codes in one place.",
    path: "/account",
    icon: "mail",
  },
  {
    name: "SMS numbers",
    category: "Tools",
    description: "UK numbers, right from your panel. Rent a number and receive your code.",
    path: "/account",
    icon: "phone",
  },
  {
    name: "Verification",
    category: "Tools",
    description: "Stay connected to the community with Discord verification.",
    path: "/account",
    icon: "shield",
  },
  {
    name: "Orderers",
    category: "Modules",
    description: "Deliveroo baskets and Greggs rewards, with postcode checks and saved receipts.",
    path: "/food",
    icon: "bag",
  },
  {
    name: "Referrals",
    category: "Community",
    description: "Your link. Your community. Manage referrals and rewards from your account.",
    path: "/account",
    icon: "gift",
  },
];
export function filterServices(query: string, category: string) {
  return services.filter(
    (service) =>
      (category === "All" || service.category === category) &&
      `${service.name} ${service.description}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
}
