export const ticketTypes = [
  {
    id: "classique",
    name: "Ticket Classique",
    price: 10000,
    theme: "green" as const,
    benefits: [
      "Brunch gourmand de mets locaux",
      "Un livre d'un auteur béninois offert",
      "Accès aux panels de réflexion",
      "Performances artistiques",
      "Animations culturelles et surprises",
    ],
  },
  {
    id: "duo",
    name: "Pack Duo",
    price: 18000,
    theme: "gold" as const,
    popular: true,
    benefits: [
      "2 Brunchs gourmands complets",
      "2 Livres d'auteurs béninois offerts",
      "Accès aux panels de réflexion",
      "Meilleur tarif couples/amis",
      "Performances artistiques",
      "Animations culturelles et surprises",
    ],
  },
  {
    id: "soutien",
    name: "Ticket Soutien",
    price: 25000,
    theme: "bordeaux" as const,
    benefits: [
      "Brunch complet & Livre offert",
      "Mentions spéciales",
      "Soutien aux actions sociales",
      "Cadeau surprise de l'organisation",
      "Performances artistiques",
      "Animations culturelles et surprises",
    ],
  },
];

export type Theme = "green" | "gold" | "bordeaux";

export const themes: Record<
  Theme,
  {
    main: string;
    accent: string;
    stub: string;
    priceLabel: string;
    checkColor: string;
    border: string;
    barColors: string[];
  }
> = {
  green: {
    main: "#f5faf7",
    accent: "#17A34A",
    stub: "#e8f4ed",
    priceLabel: "#17A34A",
    checkColor: "#17A34A",
    border: "#17A34A",
    barColors: [
      "#17A34A",
      "#5aa870",
      "#15803D",
      "#7fc496",
      "#17A34A",
      "#4d9165",
      "#17A34A",
      "#15803D",
      "#6ab585",
      "#17A34A",
      "#15803D",
      "#17A34A",
    ],
  },
  gold: {
    main: "#fdf8f0",
    accent: "#b8892a",
    stub: "#f5ead0",
    priceLabel: "#b8892a",
    checkColor: "#b8892a",
    border: "#b8892a",
    barColors: [
      "#b8892a",
      "#d4a84b",
      "#8c6520",
      "#e0c070",
      "#b8892a",
      "#c99835",
      "#b8892a",
      "#7a5518",
      "#cca84f",
      "#b8892a",
      "#a87825",
      "#b8892a",
    ],
  },
  bordeaux: {
    main: "#fdf5f5",
    accent: "#8c3a3a",
    stub: "#f2d8d8",
    priceLabel: "#8c3a3a",
    checkColor: "#8c3a3a",
    border: "#8c3a3a",
    barColors: [
      "#8c3a3a",
      "#a85050",
      "#6a2828",
      "#c47a7a",
      "#8c3a3a",
      "#9c4545",
      "#8c3a3a",
      "#5a2020",
      "#b86060",
      "#8c3a3a",
      "#7e3535",
      "#8c3a3a",
    ],
  },
};

export const cardBorderClass: Record<Theme, string> = {
  green: "border-[#17A34A]",
  gold: "border-[#b8892a]",
  bordeaux: "border-[#8c3a3a]",
};

export const barBgClass: Record<Theme, string> = {
  green: "bg-[#17A34A]",
  gold: "bg-[#b8892a]",
  bordeaux: "bg-[#8c3a3a]",
};

export const shortName: Record<string, string> = {
  classique: "Classique",
  duo: "Duo",
  soutien: "Soutien",
};

export function fmt(n: number) {
  return n.toLocaleString("fr-FR");
}
