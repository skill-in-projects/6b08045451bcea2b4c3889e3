// Pip the fox. outfit 0 = plain, 1 = red scarf, 2 = party hat (Pip levels up as stars grow).
export default function Pip({ outfit = 0, size = 150 }) {
  return (
    <div className="pip" style={{ width: size, height: size }}>
      <svg viewBox="0 -20 120 150" role="img" aria-label="Pip the fox">
        <polygon points="28,12 22,50 50,40" fill="#ff8a3d" />
        <polygon points="92,12 98,50 70,40" fill="#ff8a3d" />
        <ellipse cx="60" cy="68" rx="46" ry="40" fill="#ff8a3d" />
        <ellipse cx="60" cy="82" rx="26" ry="19" fill="#fff4e6" />
        <circle cx="44" cy="62" r="5.5" fill="#2d2a32" />
        <circle cx="76" cy="62" r="5.5" fill="#2d2a32" />
        <circle cx="46" cy="60" r="1.8" fill="#fff" />
        <circle cx="78" cy="60" r="1.8" fill="#fff" />
        <circle cx="60" cy="78" r="4.5" fill="#2d2a32" />
        <path d="M51 88 Q60 96 69 88" stroke="#2d2a32" strokeWidth="3" fill="none" strokeLinecap="round" />
        {outfit >= 1 && (
          <path d="M28 98 Q60 114 92 98 L94 110 Q60 126 26 110 Z" fill="#e63946" />
        )}
        {outfit >= 2 && (
          <>
            <polygon points="60,-16 42,24 78,24" fill="#7b2cbf" />
            <circle cx="60" cy="-16" r="6" fill="#ffd60a" />
          </>
        )}
      </svg>
    </div>
  )
}
