// Tri-Green three-circle logo mark
export default function Logo({ size = 42 }) {
  return (
    <svg
      className="logo-mark"
      width={size}
      height={size}
      viewBox="0 0 60 60"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="14" fill="none" stroke="var(--yellow)" strokeWidth="3" />
      <polygon points="42,12 50,12 54,22 50,32 42,32 38,22" fill="none" stroke="var(--teal)" strokeWidth="3" />
      <circle cx="42" cy="36" r="14" fill="none" stroke="var(--green)" strokeWidth="3" />
    </svg>
  );
}
