import Image from "next/image";
import student from "../../../assets-source/home/hero-student.png";
import announcement from "../../../assets-source/home/hero-announcement.png";

const LANGUAGES = [
  ["us", "Inglés"],
  ["cn", "Chino"],
  ["de", "Alemán"],
  ["fr", "Francés"],
  ["it", "Italiano"],
] as const;

const STAR = "M0 -10 2.25 -3.1 9.51 -3.1 3.64 1.18 5.88 8.09 0 3.82 -5.88 8.09 -3.64 1.18 -9.51 -3.1 -2.25 -3.1Z";

function Flag({ country }: { country: (typeof LANGUAGES)[number][0] }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      {country === "us" && (
        <>
          <rect width="100" height="100" fill="white" />
          {Array.from({ length: 7 }, (_, i) => (
            <rect key={i} y={i * 200 / 13} width="100" height={100 / 13} fill="#cb1231" />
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
          <rect width="100" height="100" fill="#e40011" />
          {[[30, 35, 1.65, 0], [50, 16, .56, 24], [60, 27, .56, 42],
            [60, 42, .56, 18], [50, 54, .56, 0]].map(([x, y, size, angle]) => (
            <path key={y} d={STAR} fill="#ffe400"
              transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`} />
          ))}
        </>
      )}
      {country === "de" && (
        <>
          <rect width="100" height="100" fill="#e10d18" />
          <rect width="100" height="33.33" fill="#111" />
          <rect y="66.67" width="100" height="33.33" fill="#ffce00" />
        </>
      )}
      {(country === "fr" || country === "it") && (
        <>
          <rect width="100" height="100" fill="white" />
          <rect width="33.33" height="100" fill={country === "it" ? "#009246" : "#002b92"} />
          <rect x="66.67" width="33.33" height="100" fill={country === "it" ? "#ce2b37" : "#ed0028"} />
        </>
      )}
    </svg>
  );
}

export function StudentArtwork() {
  return (
    <div className="hero-student">
      <Image src={student} alt="Estudiante con audífonos sostiene una tableta frente a su escritorio."
        sizes="(max-width: 639px) 210vw, (orientation: portrait) 163vw, 94vw"
        loading="eager" fetchPriority="high" />
    </div>
  );
}

export function AnnouncementArtwork() {
  return (
    <>
      <div className="hero-announcement">
        <div className="hero-speaker">
          <svg className="hero-halo" viewBox="0 0 400 380" aria-hidden="true">
            <defs>
              <linearGradient id="hero-halo-fill" x2="1" y2="1">
                <stop stopColor="#95daff" />
                <stop offset="1" stopColor="#e8c5ff" />
              </linearGradient>
            </defs>
            <path fill="url(#hero-halo-fill)" d="M74 107C59 17 159 -13 217 43S325 50 373 132 341 239 315 292 203 391 142 345 54 337 34 253 -2 156 49 137Q78 128 74 107Z" />
            <g className="hero-sparks" fill="none" stroke="#b832fb" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M42 89l-5 -13m16 8 9 -20m3 29 12 -7M79 115l-9 14h18Z" />
              <circle cx="95" cy="310" r="7" fill="#168cff" stroke="white" strokeWidth="1" />
            </g>
          </svg>
          <Image src={announcement} alt="Megáfono y calendario del 11 de enero de 2027"
            sizes="(max-width: 639px) 66vw, (orientation: portrait) 61vw, 41vw"
            loading="eager" fetchPriority="low" />
        </div>
      </div>
      <ul className="hero-languages" aria-label="Idiomas disponibles">
        {LANGUAGES.map(([country, name]) => (
          <li key={country}>
            <span className="hero-flag">
              <Flag country={country} />
            </span>
            {name}
          </li>
        ))}
      </ul>
    </>
  );
}
