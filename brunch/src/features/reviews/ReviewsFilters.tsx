import { ChevronDown } from "lucide-react";
import { EDITION_FILTERS, RATING_OPTIONS } from "./reviews.config";

type SortBy = "newest" | "highest";

interface ReviewsFiltersProps {
  selectedEdition: string;
  selectedRating:  string;
  sortBy:          SortBy;
  count:           number;
  onEditionChange: (v: string)  => void;
  onRatingChange:  (v: string)  => void;
  onSortChange:    (v: SortBy) => void;
}

/** Barre de filtres : chips édition + sélecteur note + toggle tri */
export const ReviewsFilters = ({
  selectedEdition, selectedRating, sortBy, count,
  onEditionChange, onRatingChange, onSortChange,
}: ReviewsFiltersProps) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

    {/* Chips d'édition */}
    <div className="flex flex-wrap gap-2">
      {EDITION_FILTERS.map(({ label, value }) => (
        <button
          key={value}
          onClick={() => onEditionChange(value)}
          className={`px-4 py-1.5 rounded-full text-[12px] font-semibold transition-all duration-200 border ${
            selectedEdition === value
              ? "bg-brunch-dark text-white border-brunch-dark"
              : "bg-white text-brunch-muted border-brunch-warm hover:border-brunch-dark hover:text-brunch-dark"
          }`}
        >
          {label}
        </button>
      ))}
    </div>

    {/* Droite : note + tri + compteur */}
    <div className="flex items-center gap-3 flex-wrap">
      {/* Select note */}
      <div className="relative">
        <select
          value={selectedRating}
          onChange={(e) => onRatingChange(e.target.value)}
          className="appearance-none bg-white border border-brunch-warm text-[12px] font-medium text-brunch-dark pl-4 pr-8 py-1.5 rounded-full focus:outline-none focus:border-brunch-dark cursor-pointer transition-colors duration-200"
        >
          {RATING_OPTIONS.map(({ label, value }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <ChevronDown className="w-3.5 h-3.5 text-brunch-muted absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>

      {/* Toggle tri */}
      <div className="flex items-center gap-0.5 bg-white border border-brunch-warm rounded-full p-0.5">
        {(["newest", "highest"] as const).map((s) => (
          <button
            key={s}
            onClick={() => onSortChange(s)}
            className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-all duration-200 ${
              sortBy === s ? "bg-brunch-dark text-white shadow-sm" : "text-brunch-muted hover:text-brunch-dark"
            }`}
          >
            {s === "newest" ? "Récents" : "Mieux notés"}
          </button>
        ))}
      </div>

      <span className="text-[11px] text-brunch-muted font-medium">{count} avis</span>
    </div>

  </div>
);
