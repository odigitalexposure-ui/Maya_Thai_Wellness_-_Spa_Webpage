export default function LotusLogo({ className = 'w-10 h-10', color = '#C8A96A' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Center Lotus Petal */}
      <path
        d="M32 8C27.5 17 26.5 26.5 32 37C37.5 26.5 36.5 17 32 8Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Inner Left & Right Petals */}
      <path
        d="M32 37C23.5 31 19 22 21 13.5C26 17.5 29.5 25.5 32 37Z"
        stroke={color}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M32 37C40.5 31 45 22 43 13.5C38 17.5 34.5 25.5 32 37Z"
        stroke={color}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Outer Left & Right Petals */}
      <path
        d="M32 38C20 35.5 12 28.5 11 20C17.5 22 24.5 28.5 32 38Z"
        stroke={color}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M32 38C44 35.5 52 28.5 53 20C46.5 22 39.5 28.5 32 38Z"
        stroke={color}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Delicate Base Arcs */}
      <path
        d="M16 43C22.5 40.5 27.5 39.5 32 39.5C36.5 39.5 41.5 40.5 48 43"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M22 48.5C26 47 29 46.5 32 46.5C35 46.5 38 47 42 48.5"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.75"
      />
      {/* Crown Dot */}
      <circle cx="32" cy="5.5" r="1.4" fill={color} />
    </svg>
  );
}
