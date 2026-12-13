import { useId } from "react";

function Star({ fill }: { fill: number }) {
  const id = useId();
  const amount = Math.max(0, Math.min(1, fill));

  return (
    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" aria-hidden="true">
      <defs>
        <linearGradient id={id}>
          <stop offset={`${amount * 100}%`} stopColor="currentColor" />
          <stop offset={`${amount * 100}%`} stopColor="transparent" />
        </linearGradient>
      </defs>
      <path
        d="M10 1.8 12.4 7l5.6.5-4.2 3.6 1.3 5.4L10 13.8 4.9 16.5l1.3-5.4L2 7.5 7.6 7 10 1.8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path d="M10 1.8 12.4 7l5.6.5-4.2 3.6 1.3 5.4L10 13.8 4.9 16.5l1.3-5.4L2 7.5 7.6 7 10 1.8Z" fill={`url(#${id})`} />
    </svg>
  );
}

export function Rating({ rating, reviewCount }: { rating: number; reviewCount: number }) {
  return (
    <div className="flex items-center gap-2 text-ink" aria-label={`Rated ${rating.toFixed(1)} out of 5 from ${reviewCount} reviews`}>
      <span className="flex gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <Star key={index} fill={rating - index} />
        ))}
      </span>
      <span className="text-xs tracking-wide text-mute">
        {rating.toFixed(1)} · {reviewCount}
      </span>
    </div>
  );
}
