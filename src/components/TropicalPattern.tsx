export default function TropicalPattern() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05]"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="tropical-leaves"
          x="0"
          y="0"
          width="120"
          height="120"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M30 90 Q10 60 25 30 Q40 10 55 35 Q45 55 30 90Z"
            fill="#04342C"
          />
          <path
            d="M75 95 Q55 65 70 35 Q85 15 95 40 Q90 65 75 95Z"
            fill="#04342C"
          />
          <path
            d="M60 25 Q50 5 70 8 Q85 15 75 30 Q65 35 60 25Z"
            fill="#04342C"
          />
          <ellipse cx="95" cy="75" rx="8" ry="14" fill="#04342C" />
          <path
            d="M10 50 Q5 35 15 25 Q25 20 20 40 Q12 48 10 50Z"
            fill="#04342C"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#tropical-leaves)" />
    </svg>
  )
}
