import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Reviews.css";

export interface ReviewsProps extends HTMLAttributes<HTMLDivElement> {
  /** Rating value */
  rating?: number;
  /** Review count */
  count?: number;
}

export const Reviews = forwardRef<HTMLDivElement, ReviewsProps>(function Reviews(
  { rating = 0, count = 0, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={`ds-reviews ${className || ""}`} data-testid="ds-reviews" {...rest}>
      <div className="ds-reviews__stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg key={star} width="16" height="16" viewBox="0 0 16 16" fill={star <= Math.round(rating) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1">
            <path d="M8 1l2.2 4.5 4.9.7-3.6 3.5.9 4.9L8 12.4l-4.4 2.3.9-4.9L.9 6.2l4.9-.7z"/>
          </svg>
        ))}
      </div>
      <span className="ds-reviews__rating">{rating.toFixed(2)}</span>
      <span className="ds-reviews__count">({count})</span>
    </div>
  );
});
