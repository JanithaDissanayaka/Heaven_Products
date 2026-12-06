const corners = [
  "top-left",
  "top-right",
  "bottom-left",
  "bottom-right",
] as const;

export default function VintageCardCorners() {
  return (
    <span className="heritage-card-ornaments" aria-hidden="true">
      {corners.map((corner) => (
        <svg
          key={corner}
          className={`heritage-card-corner heritage-card-corner-${corner}`}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M26 1C26 1 17 4.5 17 14.5S26 30.5 26 30.5M1 26C1 26 4.5 17 14.5 17S30.5 26 30.5 26M13 2C13 2 6.5 4.75 4.75 11M2 13C2 13 4.75 6.5 11 4.75"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </span>
  );
}
