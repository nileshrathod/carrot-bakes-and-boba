interface IconProps {
  className?: string;
}

/** Recognizable Google Maps pin icon */
export function GoogleMapsIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2C8.13 2 5 5.13 5 9c0 1.74.5 3.37 1.41 4.84.95 1.54 2.2 2.86 3.16 4.4.47.75.81 1.45 1.17 2.26.26.55.47 1.5 1.26 1.5s1-.95 1.25-1.5c.37-.81.7-1.51 1.17-2.26.96-1.53 2.21-2.85 3.16-4.4C18.5 12.37 19 10.74 19 9c0-3.87-3.13-7-7-7Z"
        fill="#EA4335"
      />
      <path
        d="M12 2C8.13 2 5 5.13 5 9c0 1.38.4 2.67 1.09 3.77L12 6.86V2Z"
        fill="#4285F4"
      />
      <path
        d="M12 2v4.86l5.91 5.91C18.6 11.67 19 10.38 19 9c0-3.87-3.13-7-7-7Z"
        fill="#34A853"
      />
      <path
        d="M6.09 12.77c.92 1.48 2.13 2.75 3.06 4.24.47.75.81 1.45 1.17 2.26.26.55.47 1.5 1.26 1.5.15 0 .28-.03.42-.08V12.5l-5.91.27Z"
        fill="#FBBC04"
      />
      <circle cx="12" cy="9" r="2.75" fill="#FFFFFF" />
    </svg>
  );
}

/** Recognizable Instagram camera mark */
export function InstagramIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2.75"
        y="2.75"
        width="18.5"
        height="18.5"
        rx="5.25"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle cx="12" cy="12" r="4.25" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
    </svg>
  );
}

/** Recognizable Facebook 'f' brand mark */
export function FacebookIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z"
        fill="currentColor"
      />
    </svg>
  );
}
