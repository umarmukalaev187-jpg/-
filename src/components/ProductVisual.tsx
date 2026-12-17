import { useState } from 'react';
import type { ProductPhoto, VisualType } from '../data/catalog';

interface ProductVisualProps {
  type: VisualType;
  color: string;
  sku: string;
  photo?: ProductPhoto;
}

export function ProductVisual({ type, color, sku, photo }: ProductVisualProps) {
  const [photoFailed, setPhotoFailed] = useState(false);

  if (photo && !photoFailed) {
    return (
      <div className="relative h-44 w-full overflow-hidden bg-white select-none">
        <img
          src={photo.src}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setPhotoFailed(true)}
          className="h-full w-full object-contain p-3 transition-transform duration-200 group-hover:scale-[1.03]"
        />
        <span className="absolute top-2 left-2 rounded bg-white/85 px-1.5 py-0.5 font-mono text-[11px] font-medium tracking-tight text-zinc-600 tabular-nums">
          {sku}
        </span>
        <a
          href={photo.link}
          target="_blank"
          rel="noopener noreferrer"
          title={'Фото: ' + photo.credit}
          className="absolute right-1 bottom-1 max-w-[85%] truncate rounded bg-black/45 px-1.5 py-0.5 text-[9px] leading-tight text-white/90 hover:bg-black/65"
        >
          Фото: {photo.credit}
        </a>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-[#F2F2EF] select-none">
      {/* Subtle architectural drafting grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(30, 32, 34, 0.14) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Quiet SKU watermark in corner */}
      <span className="absolute top-3 left-3 font-mono text-[11px] font-medium tracking-tight text-zinc-400 tabular-nums">
        {sku}
      </span>

      <svg
        viewBox="0 0 180 120"
        className="relative z-10 h-32 w-44 drop-shadow-[0_6px_10px_rgba(30,32,34,0.08)] transition-transform duration-200 group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        {/* Ground shadow */}
        <ellipse cx="90" cy="104" rx="52" ry="6" fill="rgba(30,32,34,0.08)" />

        {type === 'bag' && (
          <g>
            <rect x="46" y="24" width="88" height="76" rx="8" fill={color} stroke="#1E2022" strokeWidth="1.5" strokeOpacity="0.18" />
            <path d="M52 24 L46 34 M128 24 L134 34 M52 100 L46 90 M128 100 L134 90" stroke="#1E2022" strokeWidth="1.5" strokeOpacity="0.18" />
            <rect x="46" y="48" width="88" height="24" fill="#FFFFFF" fillOpacity="0.82" />
            <rect x="58" y="55" width="42" height="4" rx="1" fill="#1E2022" fillOpacity="0.7" />
            <rect x="58" y="63" width="26" height="3" rx="1" fill="#E85D04" />
            <rect x="108" y="54" width="14" height="12" rx="2" fill="#1E2022" fillOpacity="0.12" />
          </g>
        )}

        {type === 'block' && (
          <g>
            <polygon points="44,44 106,30 138,44 76,58" fill="#B5B9BE" />
            <polygon points="44,44 76,58 76,98 44,84" fill={color} />
            <polygon points="76,58 138,44 138,84 76,98" fill="#6F747A" />
            <polygon points="62,43 84,38 96,43 74,48" fill="#4A4E53" />
            <polygon points="94,36 112,32 124,37 106,41" fill="#4A4E53" />
          </g>
        )}

        {type === 'brick' && (
          <g>
            <polygon points="36,56 108,38 144,54 72,72" fill="#CE6A4B" />
            <polygon points="36,56 72,72 72,96 36,80" fill={color} />
            <polygon points="72,72 144,54 144,78 72,96" fill="#913E25" />
            <line x1="72" y1="72" x2="72" y2="96" stroke="#1E2022" strokeOpacity="0.12" />
          </g>
        )}

        {type === 'rebar' && (
          <g>
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(${i * 4}, ${i * 11})`}>
                <rect x="26" y="34" width="116" height="8" rx="4" fill={color} />
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((r) => (
                  <line
                    key={r}
                    x1={34 + r * 10}
                    y1="34"
                    x2={38 + r * 10}
                    y2="42"
                    stroke="#FFFFFF"
                    strokeOpacity="0.28"
                    strokeWidth="1.5"
                  />
                ))}
              </g>
            ))}
          </g>
        )}

        {type === 'wire' && (
          <g fill="none" stroke={color}>
            <ellipse cx="90" cy="60" rx="42" ry="30" strokeWidth="5" />
            <ellipse cx="90" cy="60" rx="34" ry="23" strokeWidth="4" strokeOpacity="0.75" />
            <ellipse cx="90" cy="60" rx="26" ry="17" strokeWidth="3.5" strokeOpacity="0.55" />
            <rect x="44" y="54" width="14" height="10" rx="2" fill="#E85D04" stroke="none" />
          </g>
        )}

        {type === 'metalSheet' && (
          <g>
            <path
              d="M32 34 L46 34 L50 26 L64 26 L68 34 L82 34 L86 26 L100 26 L104 34 L118 34 L122 26 L136 26 L140 34 L148 34 L148 92 L140 92 L136 84 L122 84 L118 92 L104 92 L100 84 L86 84 L82 92 L68 92 L64 84 L50 84 L46 92 L32 92 Z"
              fill={color}
              stroke="#1E2022"
              strokeOpacity="0.18"
            />
            {[50, 68, 86, 104, 122, 140].map((x) => (
              <line key={x} x1={x} y1="26" x2={x} y2="92" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="2" />
            ))}
          </g>
        )}

        {type === 'boardSheet' && (
          <g>
            <rect x="44" y="24" width="84" height="72" rx="2" fill={color} stroke="#1E2022" strokeOpacity="0.15" />
            <rect x="52" y="30" width="84" height="72" rx="2" fill={color} filter="brightness(1.06)" stroke="#1E2022" strokeOpacity="0.18" />
            <path d="M62 42 h18 M92 48 h24 M68 62 h28 M102 72 h18 M64 84 h22 M96 88 h20" stroke="#785A32" strokeOpacity="0.28" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {type === 'timber' && (
          <g>
            <polygon points="28,60 124,30 152,40 56,70" fill="#E3C496" />
            <polygon points="28,60 56,70 56,92 28,82" fill="#9E7642" />
            <polygon points="56,70 152,40 152,62 56,92" fill={color} />
            <ellipse cx="42" cy="76" rx="7" ry="4" fill="none" stroke="#6E4E26" strokeOpacity="0.35" strokeWidth="1.2" />
          </g>
        )}

        {type === 'drywall' && (
          <g>
            <rect x="42" y="22" width="86" height="74" rx="2" fill="#E8ECEF" stroke="#1E2022" strokeOpacity="0.18" />
            <rect x="50" y="28" width="86" height="74" rx="2" fill={color} stroke="#1E2022" strokeOpacity="0.2" />
            <line x1="50" y1="97" x2="136" y2="97" stroke="#FFFFFF" strokeWidth="3" strokeOpacity="0.85" />
            <rect x="64" y="46" width="38" height="4" rx="1" fill="#1E2022" fillOpacity="0.25" />
            <rect x="64" y="54" width="24" height="3" rx="1" fill="#1E2022" fillOpacity="0.15" />
          </g>
        )}

        {type === 'profile' && (
          <g>
            <polygon points="26,70 132,32 154,40 48,78" fill="#CFD5DB" />
            <polygon points="48,78 154,40 154,54 48,92" fill={color} />
            <polygon points="26,70 48,78 48,92 26,84" fill="#5D646B" />
            <polygon points="32,74 44,78 44,88 32,84" fill="#F2F2EF" />
          </g>
        )}

        {type === 'roll' && (
          <g>
            <path d="M46 42 L118 42 C130 42 136 52 136 66 C136 80 130 90 118 90 L46 90 Z" fill={color} stroke="#1E2022" strokeOpacity="0.18" />
            <ellipse cx="46" cy="66" rx="16" ry="24" fill={color} stroke="#1E2022" strokeOpacity="0.22" />
            <ellipse cx="46" cy="66" rx="10" ry="15" fill="none" stroke="#1E2022" strokeOpacity="0.28" strokeWidth="2" />
            <ellipse cx="46" cy="66" rx="4" ry="6" fill="#1E2022" fillOpacity="0.3" />
            <path d="M90 42 L106 42 L106 90 L90 90 Z" fill="#FFFFFF" fillOpacity="0.28" />
          </g>
        )}

        {type === 'foamBoard' && (
          <g>
            <polygon points="34,54 114,34 146,50 66,70" fill={color} stroke="#1E2022" strokeOpacity="0.15" />
            <polygon points="34,54 66,70 66,86 34,70" fill={color} filter="brightness(0.9)" />
            <polygon points="66,70 146,50 146,66 66,86" fill={color} filter="brightness(0.8)" />
            <polygon points="34,70 66,86 66,96 34,80" fill={color} filter="brightness(0.84)" stroke="#1E2022" strokeOpacity="0.1" />
            <polygon points="66,86 146,66 146,76 66,96" fill={color} filter="brightness(0.74)" />
          </g>
        )}

        {type === 'tile' && (
          <g>
            <rect x="44" y="26" width="66" height="66" rx="2" fill="#DCD8D2" stroke="#1E2022" strokeOpacity="0.16" />
            <rect x="66" y="34" width="66" height="66" rx="2" fill={color} stroke="#1E2022" strokeOpacity="0.2" />
            <path d="M74 48 L122 88" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="8" strokeLinecap="round" />
          </g>
        )}

        {type === 'plank' && (
          <g>
            <rect x="28" y="34" width="114" height="18" rx="1.5" fill={color} stroke="#1E2022" strokeOpacity="0.16" />
            <rect x="38" y="54" width="114" height="18" rx="1.5" fill={color} filter="brightness(1.08)" stroke="#1E2022" strokeOpacity="0.16" />
            <rect x="28" y="74" width="114" height="18" rx="1.5" fill={color} filter="brightness(0.94)" stroke="#1E2022" strokeOpacity="0.16" />
            <line x1="42" y1="43" x2="96" y2="43" stroke="#5A3E21" strokeOpacity="0.2" strokeWidth="1.5" />
            <line x1="60" y1="63" x2="128" y2="63" stroke="#5A3E21" strokeOpacity="0.2" strokeWidth="1.5" />
          </g>
        )}

        {type === 'wallpaper' && (
          <g>
            <rect x="52" y="24" width="32" height="74" rx="12" fill={color} stroke="#1E2022" strokeOpacity="0.18" />
            <ellipse cx="68" cy="28" rx="16" ry="6" fill="#FFFFFF" fillOpacity="0.6" stroke="#1E2022" strokeOpacity="0.18" />
            <ellipse cx="68" cy="28" rx="5" ry="2" fill="#1E2022" fillOpacity="0.25" />
            <rect x="92" y="32" width="32" height="66" rx="12" fill={color} filter="brightness(0.92)" stroke="#1E2022" strokeOpacity="0.18" />
            <ellipse cx="108" cy="36" rx="16" ry="6" fill="#FFFFFF" fillOpacity="0.55" stroke="#1E2022" strokeOpacity="0.18" />
            <ellipse cx="108" cy="36" rx="5" ry="2" fill="#1E2022" fillOpacity="0.25" />
          </g>
        )}

        {type === 'panel' && (
          <g>
            {[0, 1, 2].map((i) => (
              <rect
                key={i}
                x={46 + i * 30}
                y="24"
                width="26"
                height="74"
                rx="1.5"
                fill={color}
                stroke="#1E2022"
                strokeOpacity="0.18"
              />
            ))}
            <line x1="59" y1="24" x2="59" y2="98" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
            <line x1="89" y1="24" x2="89" y2="98" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
          </g>
        )}

        {type === 'mesh' && (
          <g>
            <rect x="48" y="26" width="84" height="70" rx="6" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="2" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <line key={`v-${i}`} x1={58 + i * 11} y1="26" x2={58 + i * 11} y2="96" stroke={color} strokeOpacity="0.6" strokeWidth="1.5" />
            ))}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line key={`h-${i}`} x1="48" y1={36 + i * 11} x2="132" y2={36 + i * 11} stroke={color} strokeOpacity="0.6" strokeWidth="1.5" />
            ))}
          </g>
        )}

        {type === 'bucket' && (
          <g>
            <polygon points="52,38 128,38 120,98 60,98" fill="#FFFFFF" stroke="#1E2022" strokeOpacity="0.2" strokeWidth="1.5" />
            <rect x="48" y="30" width="84" height="10" rx="3" fill={color} />
            <path d="M54 38 Q90 66 126 38" fill="none" stroke="#1E2022" strokeOpacity="0.3" strokeWidth="2" />
            <rect x="64" y="58" width="52" height="18" rx="2" fill={color} fillOpacity="0.16" />
            <rect x="70" y="64" width="28" height="3.5" rx="1" fill="#1E2022" fillOpacity="0.65" />
            <rect x="70" y="70" width="18" height="2.5" rx="1" fill={color} />
          </g>
        )}

        {type === 'can' && (
          <g>
            <rect x="58" y="30" width="64" height="68" rx="4" fill="#D4D8DC" stroke="#1E2022" strokeOpacity="0.22" strokeWidth="1.5" />
            <rect x="55" y="28" width="70" height="7" rx="2" fill="#9EA5AC" />
            <rect x="58" y="48" width="64" height="28" fill={color} />
            <rect x="68" y="57" width="34" height="4" rx="1" fill="#FFFFFF" fillOpacity="0.9" />
            <rect x="68" y="64" width="20" height="3" rx="1" fill="#FFFFFF" fillOpacity="0.55" />
          </g>
        )}

        {type === 'bottle' && (
          <g>
            <rect x="62" y="38" width="56" height="60" rx="8" fill="#FFFFFF" stroke="#1E2022" strokeOpacity="0.2" strokeWidth="1.5" />
            <rect x="72" y="24" width="20" height="14" rx="2" fill={color} />
            <path d="M98 38 L108 38 L108 56 L98 56 Z" fill="#F2F2EF" stroke="#1E2022" strokeOpacity="0.16" />
            <rect x="66" y="58" width="48" height="24" rx="2" fill={color} fillOpacity="0.88" />
            <rect x="72" y="65" width="24" height="3.5" rx="1" fill="#FFFFFF" />
          </g>
        )}

        {type === 'tube' && (
          <g>
            <polygon points="86,18 94,18 98,38 82,38" fill="#FFFFFF" stroke="#1E2022" strokeOpacity="0.25" />
            <rect x="76" y="38" width="28" height="62" rx="3" fill="#FFFFFF" stroke="#1E2022" strokeOpacity="0.22" strokeWidth="1.5" />
            <rect x="76" y="54" width="28" height="26" fill={color} />
            <rect x="74" y="96" width="32" height="4" rx="1" fill="#1E2022" fillOpacity="0.4" />
          </g>
        )}

        {type === 'spray' && (
          <g>
            <rect x="72" y="40" width="36" height="58" rx="4" fill="#FFFFFF" stroke="#1E2022" strokeOpacity="0.22" strokeWidth="1.5" />
            <rect x="76" y="22" width="28" height="18" rx="3" fill={color} />
            <path d="M104 28 L120 28 L120 76" fill="none" stroke="#1E2022" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="72" y="56" width="36" height="22" fill={color} fillOpacity="0.9" />
          </g>
        )}

        {type === 'fastener' && (
          <g fill={color}>
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(${54 + i * 22}, 28)`}>
                <rect x="0" y="0" width="14" height="5" rx="1" />
                <polygon points="4,5 10,5 8,66 7,72 6,66" />
                {[0, 1, 2, 3, 4, 5, 6].map((t) => (
                  <line key={t} x1="3" y1={16 + t * 7} x2="11" y2={19 + t * 7} stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" />
                ))}
              </g>
            ))}
          </g>
        )}

        {type === 'glove' && (
          <g>
            <path
              d="M66 96 L62 64 L54 52 C52 48 56 44 60 48 L66 56 L66 32 C66 28 73 28 73 32 L73 50 L78 26 C78 22 85 22 85 26 L85 50 L91 28 C91 24 98 24 98 28 L98 52 L104 38 C104 34 111 34 111 38 L108 72 L102 96 Z"
              fill={color}
              stroke="#1E2022"
              strokeOpacity="0.2"
              strokeWidth="1.5"
            />
            <rect x="65" y="88" width="38" height="8" rx="2" fill="#E85D04" />
          </g>
        )}

        {type === 'roller' && (
          <g>
            <rect x="52" y="26" width="76" height="24" rx="6" fill="#FFFFFF" stroke="#1E2022" strokeOpacity="0.2" strokeWidth="1.5" />
            <rect x="52" y="26" width="10" height="24" rx="2" fill={color} />
            <path d="M52 38 L42 38 L42 58 L90 58 L90 72" fill="none" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="83" y="70" width="14" height="28" rx="5" fill="#1E2022" />
          </g>
        )}

        {type === 'brush' && (
          <g>
            <rect x="66" y="24" width="48" height="28" rx="2" fill="#E6CFA8" stroke="#1E2022" strokeOpacity="0.18" />
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1={74 + i * 8} y1="24" x2={74 + i * 8} y2="46" stroke="#B59563" strokeWidth="1.2" />
            ))}
            <rect x="64" y="50" width="52" height="11" rx="1" fill="#A8B0B8" />
            <path d="M72 61 L108 61 L99 98 C98 100 82 100 81 98 Z" fill={color} />
          </g>
        )}

        {type === 'spatula' && (
          <g>
            <polygon points="40,28 140,28 112,64 68,64" fill="#CBD2D9" stroke="#1E2022" strokeOpacity="0.2" strokeWidth="1.5" />
            <rect x="68" y="58" width="44" height="8" rx="2" fill="#1E2022" />
            <rect x="81" y="66" width="18" height="32" rx="6" fill="#E85D04" />
          </g>
        )}

        {type === 'tape' && (
          <g>
            <rect x="44" y="34" width="56" height="54" rx="14" fill="#1E2022" />
            <rect x="52" y="42" width="40" height="38" rx="9" fill={color} />
            <circle cx="72" cy="61" r="9" fill="#1E2022" />
            <rect x="98" y="74" width="44" height="10" fill="#FACC15" stroke="#1E2022" strokeOpacity="0.25" />
            <rect x="140" y="70" width="4" height="18" fill="#1E2022" />
          </g>
        )}

        {type === 'level' && (
          <g>
            <rect x="24" y="48" width="132" height="24" rx="3" fill={color} />
            <rect x="24" y="48" width="10" height="24" rx="2" fill="#E85D04" />
            <rect x="146" y="48" width="10" height="24" rx="2" fill="#E85D04" />
            <rect x="78" y="52" width="24" height="16" rx="2" fill="#E85D04" />
            <rect x="82" y="56" width="16" height="8" rx="3" fill="#D9F99D" />
            <circle cx="90" cy="60" r="2.2" fill="#FFFFFF" />
            <rect x="48" y="54" width="16" height="12" rx="6" fill="#F2F2EF" />
            <rect x="116" y="54" width="16" height="12" rx="6" fill="#F2F2EF" />
          </g>
        )}

        {type === 'pail' && (
          <g>
            <polygon points="50,36 130,36 118,98 62,98" fill={color} />
            <rect x="46" y="32" width="88" height="7" rx="2" fill="#3F3F46" />
            <path d="M52 38 Q90 12 128 38" fill="none" stroke="#71717A" strokeWidth="2.5" />
            <line x1="72" y1="54" x2="82" y2="54" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" />
            <line x1="72" y1="66" x2="80" y2="66" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" />
            <line x1="72" y1="78" x2="78" y2="78" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" />
          </g>
        )}

        {type === 'cord' && (
          <g>
            <path d="M62 96 L74 74 M118 96 L106 74 M58 96 L122 96" stroke="#1E2022" strokeWidth="4" strokeLinecap="round" />
            <circle cx="90" cy="56" r="30" fill="#1E2022" />
            <circle cx="90" cy="56" r="24" fill={color} />
            <circle cx="90" cy="56" r="12" fill="#1E2022" />
            <circle cx="86" cy="53" r="2" fill="#FFFFFF" />
            <circle cx="94" cy="53" r="2" fill="#FFFFFF" />
            <circle cx="86" cy="60" r="2" fill="#FFFFFF" />
            <circle cx="94" cy="60" r="2" fill="#FFFFFF" />
          </g>
        )}

        {type === 'lock' && (
          <g>
            <rect x="64" y="24" width="52" height="74" rx="4" fill={color} />
            <rect x="58" y="30" width="6" height="62" rx="1" fill="#A1A1AA" />
            <rect x="86" y="42" width="38" height="9" rx="4.5" fill="#E4E4E7" stroke="#1E2022" strokeOpacity="0.2" />
            <circle cx="90" cy="74" r="6" fill="#E4E4E7" />
            <rect x="88" y="74" width="4" height="10" rx="1" fill="#E4E4E7" />
          </g>
        )}

        {type === 'hinge' && (
          <g>
            <rect x="48" y="26" width="36" height="70" rx="2" fill={color} />
            <rect x="96" y="26" width="36" height="70" rx="2" fill={color} />
            <rect x="84" y="22" width="12" height="78" rx="4" fill="#A8A29E" />
            {[38, 61, 84].map((y) => (
              <g key={y}>
                <circle cx="64" cy={y} r="3.5" fill="#F2F2EF" />
                <circle cx="116" cy={y} r="3.5" fill="#F2F2EF" />
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
