import { Star } from "lucide-react";

interface StarRowProps {
  rating: number;
  size?: "sm" | "md";
}

/** Affichage en lecture seule d'une note en étoiles */
export const StarRow = ({ rating, size = "sm" }: StarRowProps) => {
  const cls = size === "md" ? "w-5 h-5" : "w-3.5 h-3.5";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`${cls} ${
            s <= rating
              ? "fill-brunch-yellow text-brunch-yellow"
              : "fill-gray-100 text-gray-100"
          }`}
        />
      ))}
    </div>
  );
};
