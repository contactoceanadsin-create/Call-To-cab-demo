interface BrandLogoProps {
  size?: 'sm' | 'md';
  showHeadlights?: boolean;
}

export function BrandLogo({ size = 'md', showHeadlights = true }: BrandLogoProps) {
  const dimension = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';
  return (
    <svg
      className={`${dimension} shrink-0`}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#0076FB" />
      <path
        d="M20 7C14.477 7 10 11.477 10 17C10 24.2 20 33 20 33C20 33 30 24.2 30 17C30 11.477 25.523 7 20 7Z"
        fill="#FFFFFF"
      />
      <path
        d="M14.5 17.5L16.2 14H23.8L25.5 17.5V20.5H24V19.5H16V20.5H14.5V17.5ZM16.8 15.2L16 17H24L23.2 15.2H16.8Z"
        fill="#0F172A"
      />
      {showHeadlights && (
        <>
          <circle cx="16.5" cy="18.2" r="0.9" fill="#0076FB" />
          <circle cx="23.5" cy="18.2" r="0.9" fill="#0076FB" />
        </>
      )}
    </svg>
  );
}
