// Les 3 abonnements. Tous ces chiffres sont des points de départ :
// ils seront modifiables depuis l'espace administrateur (phase 4) et ajustés
// après mesure des coûts réels d'IA (phase 2).

export type Currency = "XOF" | "USD" | "EUR";
export const currencies: Currency[] = ["XOF", "USD", "EUR"];

export type PlanId = "essentiel" | "pro" | "premium";

export type Plan = {
  id: PlanId;
  popular: boolean;
  price: Record<Currency, number>; // prix par mois
  credits: number; // crédits IA par mois
  shops: number; // boutiques connectées (mode A)
  products: number | null; // produits en mode B (null = illimité, usage raisonnable)
  storageGb: number;
  orders: number; // ordres au gérant IA par mois
  commission: number; // % sur les ventes du mode B, frais de paiement inclus
  reports: "weekly" | "daily" | "hourly";
  whatsapp: "none" | "daily" | "dailyAlerts";
};

export const plans: Plan[] = [
  {
    id: "essentiel",
    popular: false,
    price: { XOF: 3500, USD: 9, EUR: 8 },
    credits: 3,
    shops: 1,
    products: 10,
    storageGb: 1,
    orders: 30,
    commission: 10,
    reports: "weekly",
    whatsapp: "none",
  },
  {
    id: "pro",
    popular: true,
    price: { XOF: 7500, USD: 19, EUR: 17 },
    credits: 10,
    shops: 3,
    products: 50,
    storageGb: 10,
    orders: 150,
    commission: 7,
    reports: "daily",
    whatsapp: "daily",
  },
  {
    id: "premium",
    popular: false,
    price: { XOF: 19000, USD: 49, EUR: 45 },
    credits: 30,
    shops: 10,
    products: null,
    storageGb: 50,
    orders: 600,
    commission: 5,
    reports: "hourly",
    whatsapp: "dailyAlerts",
  },
];

export function formatPrice(amount: number, currency: Currency, lang: string): string {
  if (currency === "XOF") {
    return `${new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US").format(amount)} FCFA`.replace(
      /[  ]/g,
      " ",
    );
  }
  return new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace(/[  ]/g, " ");
}
