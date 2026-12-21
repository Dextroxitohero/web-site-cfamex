export const LANGUAGES = [
  ["us", "Inglés"],
  ["cn", "Chino"],
  ["de", "Alemán"],
  ["fr", "Francés"],
  ["it", "Italiano"],
] as const;

const STAR = "M0 -10 2.25 -3.1 9.51 -3.1 3.64 1.18 5.88 8.09 0 3.82 -5.88 8.09 -3.64 1.18 -9.51 -3.1 -2.25 -3.1Z";

export function LanguageFlag({ country, rectangular = false }: {
  country: (typeof LANGUAGES)[number][0];
  rectangular?: boolean;
}) {
  const width = rectangular ? 150 : 100;
  return (
    <svg viewBox={`0 0 ${width} 100`} aria-hidden="true">
      {country === "us" && (
        <>
          <rect width={width} height="100" fill="white" />
          {Array.from({ length: 7 }, (_, i) => (
            <rect key={i} y={i * 200 / 13} width={width} height={100 / 13} fill="#cb1231" />
          ))}
          <rect width="55" height="54" fill="#102d78" />
          {Array.from({ length: 9 }, (_, row) =>
            Array.from({ length: 6 - row % 2 }, (_, col) => (
              <path key={col} d={STAR} fill="white"
                transform={`translate(${5 + col * 9 + (row % 2) * 4.5} ${3 + row * 6}) scale(.29)`} />
            ))
          )}
        </>
      )}
      {country === "cn" && (
        <>
          <rect width={width} height="100" fill="#e40011" />
          <g transform={rectangular ? "translate(-5 -10)" : undefined}>
          {[[30, 35, 1.65, 0], [50, 16, .56, 24], [60, 27, .56, 42],
            [60, 42, .56, 18], [50, 54, .56, 0]].map(([x, y, size, angle]) => (
            <path key={y} d={STAR} fill="#ffe400"
              transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`} />
          ))}
          </g>
        </>
      )}
      {country === "de" && (
        <>
          <rect width={width} height="100" fill="#e10d18" />
          <rect width={width} height="33.33" fill="#111" />
          <rect y="66.67" width={width} height="33.33" fill="#ffce00" />
        </>
      )}
      {(country === "fr" || country === "it") && (
        <>
          <rect width={width} height="100" fill="white" />
          <rect width={width / 3} height="100" fill={country === "it" ? "#009246" : "#002b92"} />
          <rect x={2 * width / 3} width={width / 3} height="100" fill={country === "it" ? "#ce2b37" : "#ed0028"} />
        </>
      )}
    </svg>
  );
}
