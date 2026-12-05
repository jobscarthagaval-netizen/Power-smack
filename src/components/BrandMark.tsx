interface BrandMarkProps {
  className?: string;
}

/**
 * Custom angular lightning-barbell emblem for Power Smack Fitness Studio.
 * Sharp industrial geometry — distinct from commercial gym brand silhouettes.
 */
export function BrandMark({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer beveled industrial shield */}
      <path
        d="M6 4H34L38 10V30L32 36H8L2 30V10L6 4Z"
        stroke="#292929"
        strokeWidth="1.5"
        fill="#141414"
      />
      {/* Angular strike bolt */}
      <path
        d="M23.5 6L12 21.5H19.5L16.5 34L28 18.5H20.5L23.5 6Z"
        fill="#E32636"
      />
      {/* Sharp structural steel edge */}
      <path
        d="M23.5 6L20.5 18.5H28L25.5 22"
        stroke="#F5F5F5"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}
