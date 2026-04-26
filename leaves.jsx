// Botanical leaf SVG decorations — used as backgrounds and ornaments
const LeafSpray = ({flip=false, size=180, opacity=0.55, color="#7da086"}) => (
  <svg width={size} height={size*0.7} viewBox="0 0 200 140" style={{transform: flip?'scaleX(-1)':'none', opacity}} fill="none">
    <g stroke={color} strokeWidth="1" strokeLinecap="round" fill="none">
      <path d="M10 80 Q60 60 110 50 Q150 45 190 40" />
      <path d="M30 75 Q40 55 50 50" /><path d="M50 70 Q58 52 70 48" /><path d="M75 62 Q82 48 92 46" />
      <path d="M100 55 Q108 42 118 42" /><path d="M125 50 Q135 38 145 40" /><path d="M155 46 Q163 36 175 38" />
    </g>
    <g fill={color} opacity="0.85">
      <ellipse cx="40" cy="56" rx="9" ry="3.5" transform="rotate(-30 40 56)"/>
      <ellipse cx="62" cy="50" rx="9" ry="3.5" transform="rotate(-25 62 50)"/>
      <ellipse cx="86" cy="46" rx="9" ry="3.5" transform="rotate(-20 86 46)"/>
      <ellipse cx="112" cy="42" rx="9" ry="3.5" transform="rotate(-15 112 42)"/>
      <ellipse cx="138" cy="40" rx="9" ry="3.5" transform="rotate(-10 138 40)"/>
      <ellipse cx="166" cy="38" rx="9" ry="3.5" transform="rotate(-5 166 38)"/>
    </g>
    <g fill={color} opacity="0.65">
      <ellipse cx="48" cy="68" rx="7" ry="3" transform="rotate(20 48 68)"/>
      <ellipse cx="72" cy="62" rx="7" ry="3" transform="rotate(15 72 62)"/>
      <ellipse cx="98" cy="58" rx="7" ry="3" transform="rotate(10 98 58)"/>
      <ellipse cx="124" cy="54" rx="7" ry="3" transform="rotate(5 124 54)"/>
    </g>
  </svg>
);

const LeafSprig = ({size=80, color="#7da086", opacity=0.85}) => (
  <svg width={size} height={size*0.55} viewBox="0 0 80 44" fill="none" style={{opacity}}>
    <path d="M5 22 Q30 18 75 14" stroke={color} strokeWidth="1" strokeLinecap="round"/>
    <g fill={color}>
      <ellipse cx="22" cy="20" rx="6" ry="2.5" transform="rotate(-20 22 20)"/>
      <ellipse cx="38" cy="17" rx="6" ry="2.5" transform="rotate(-15 38 17)"/>
      <ellipse cx="55" cy="15" rx="6" ry="2.5" transform="rotate(-10 55 15)"/>
      <ellipse cx="30" cy="26" rx="5" ry="2" transform="rotate(15 30 26)" opacity=".7"/>
      <ellipse cx="46" cy="22" rx="5" ry="2" transform="rotate(10 46 22)" opacity=".7"/>
    </g>
  </svg>
);

const SmallLeafIcon = ({size=18, color="currentColor"}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 3c-5 0-9 4-9 9 0 0 4-1 7-4 3 3 7 4 7 4 0-5-4-9-5-9z" opacity=".85"/>
    <path d="M12 3v18" stroke={color} strokeWidth="1" fill="none" opacity=".5"/>
  </svg>
);

// Logo - book with leaf
const BotanicaLogo = ({size=36, color="#234a31"}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <g stroke={color} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d="M6 14 Q14 11 24 14 Q34 11 42 14 V36 Q34 33 24 36 Q14 33 6 36 Z" fill="#fbf8ef"/>
      <path d="M24 14 V36"/>
    </g>
    <g transform="translate(20 4)">
      <path d="M4 0 Q-2 4 0 12 Q4 8 8 12 Q10 4 4 0z" fill={color} opacity="0.95"/>
      <path d="M4 0 V12" stroke="#fbf8ef" strokeWidth=".8"/>
    </g>
  </svg>
);

window.LeafSpray = LeafSpray;
window.LeafSprig = LeafSprig;
window.SmallLeafIcon = SmallLeafIcon;
window.BotanicaLogo = BotanicaLogo;
