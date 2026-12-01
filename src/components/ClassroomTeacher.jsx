const SKIN = '#f2c29b';
const HAIR = '#5a3b22';
const JACKET = '#4a5d7a';
const TROUSERS = '#33384a';
const TIE = '#c8102e';
const POINTER = '#8a5a2b';
const INK = '#2b2b2b';

/**
 * The teacher drawn full-body in SVG, in a jacket and tie with glasses, pointing at the board on
 * the left of the picture with a stick. Decorative: the board carries the text.
 */
export default function ClassroomTeacher() {
  return (
    <svg className="figure figure--teacher" viewBox="0 0 60 100" focusable="false">
      <line x1="35" y1="58" x2="35" y2="92" stroke={TROUSERS} strokeWidth="7" />
      <line x1="45" y1="58" x2="45" y2="92" stroke={TROUSERS} strokeWidth="7" />
      <ellipse cx="34" cy="95" rx="5.5" ry="3" fill={INK} />
      <ellipse cx="46" cy="95" rx="5.5" ry="3" fill={INK} />

      <rect x="29" y="30" width="22" height="32" rx="6" fill={JACKET} />
      <path d="M35 30 L40 41 L45 30 Z" fill="#ffffff" />
      <path d="M39 32 L41 32 L42 46 L40 49 L38 46 Z" fill={TIE} />

      <line x1="50" y1="34" x2="54" y2="56" stroke={JACKET} strokeWidth="6" />
      <circle cx="54" cy="59" r="3" fill={SKIN} />
      <line x1="31" y1="35" x2="18" y2="24" stroke={JACKET} strokeWidth="6" />
      <line x1="16" y1="22" x2="1" y2="6" stroke={POINTER} strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="22" r="3" fill={SKIN} />

      <circle cx="40" cy="17" r="10" fill={SKIN} />
      <path d="M30 16 Q30 5 40 5 Q50 5 50 16 Q46 9 40 10 Q34 9 30 16 Z" fill={HAIR} />
      <g fill="none" stroke={INK} strokeWidth="1">
        <circle cx="36" cy="18" r="2.8" />
        <circle cx="44" cy="18" r="2.8" />
        <line x1="38.8" y1="18" x2="41.2" y2="18" />
      </g>
      <circle cx="36" cy="18" r="1.1" fill={INK} />
      <circle cx="44" cy="18" r="1.1" fill={INK} />
      <path d="M36.5 23 Q40 26 43.5 23" fill="none" stroke={INK} strokeWidth="1.3" />
    </svg>
  );
}
