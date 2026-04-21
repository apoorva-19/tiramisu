import React from 'react';
import { Star } from 'lucide-react';

export default function RatingStars({ rating, onRatingChange, label, readOnly = false }) {
  return (
    <div className="flex flex-col gap-2">
      {label && <span className="text-xs uppercase tracking-widest text-tiramisu-coffee/70">{label}</span>}
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            disabled={readOnly}
            onClick={() => onRatingChange && onRatingChange(star)}
            className={`${readOnly ? 'cursor-default' : 'cursor-pointer'} transition-colors duration-200`}
          >
            <Star
              size={18}
              className={`${
                star <= rating 
                  ? 'fill-tiramisu-coffee text-tiramisu-coffee' 
                  : 'text-tiramisu-coffee/20'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
