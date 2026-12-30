import { type LawId } from '../../data';

export interface BookTheme {
  coverFrom: string;
  coverTo: string;
  spine: string;
  foil: string;
  textColor: string;
  darkTextColor: string;
  accentBar: string;
  darkAccentBar: string;
}

export const BOOK_THEMES: Record<LawId, BookTheme> = {
  limitation: {
    coverFrom: '#0F5C45',
    coverTo: '#0A3E2E',
    spine: '#072C20',
    foil: '#ECCE82',
    textColor: 'text-[#0B4F3A]',
    darkTextColor: 'dark:text-[#6EE0B8]',
    accentBar: 'bg-[#0B4F3A]',
    darkAccentBar: 'dark:bg-[#34A882]',
  },
  bar_council: {
    coverFrom: '#88631B',
    coverTo: '#5C4210',
    spine: '#3F2D0A',
    foil: '#F5E4B0',
    textColor: 'text-[#825D16]',
    darkTextColor: 'dark:text-[#E5BE6A]',
    accentBar: 'bg-[#88631B]',
    darkAccentBar: 'dark:bg-[#D4AB58]',
  },
  evidence: {
    coverFrom: '#1C5768',
    coverTo: '#123A46',
    spine: '#0B2730',
    foil: '#E6D39A',
    textColor: 'text-[#1A5060]',
    darkTextColor: 'dark:text-[#78C7DC]',
    accentBar: 'bg-[#1C5768]',
    darkAccentBar: 'dark:bg-[#5BB2C9]',
  },
  cpc: {
    coverFrom: '#294269',
    coverTo: '#1B2C47',
    spine: '#121E32',
    foil: '#E8D59E',
    textColor: 'text-[#253D61]',
    darkTextColor: 'dark:text-[#93B8E8]',
    accentBar: 'bg-[#294269]',
    darkAccentBar: 'dark:bg-[#6E9BD4]',
  },
  sra: {
    coverFrom: '#2B5B45',
    coverTo: '#1C3D2E',
    spine: '#12291E',
    foil: '#EBD088',
    textColor: 'text-[#27543F]',
    darkTextColor: 'dark:text-[#7FD1AA]',
    accentBar: 'bg-[#2B5B45]',
    darkAccentBar: 'dark:bg-[#52B58A]',
  },
  crpc: {
    coverFrom: '#612E42',
    coverTo: '#401D2B',
    spine: '#2C131D',
    foil: '#ECD08E',
    textColor: 'text-[#5A2B3E]',
    darkTextColor: 'dark:text-[#E29FB7]',
    accentBar: 'bg-[#612E42]',
    darkAccentBar: 'dark:bg-[#CC7C99]',
  },
  penal_code: {
    coverFrom: '#702A2A',
    coverTo: '#4B1B1B',
    spine: '#331212',
    foil: '#F0D082',
    textColor: 'text-[#682727]',
    darkTextColor: 'dark:text-[#EB9E9E]',
    accentBar: 'bg-[#702A2A]',
    darkAccentBar: 'dark:bg-[#D47A7A]',
  },
  constitution: {
    coverFrom: '#0D503F',
    coverTo: '#083529',
    spine: '#05241B',
    foil: '#F3D276',
    textColor: 'text-[#0B4A3A]',
    darkTextColor: 'dark:text-[#76DFC4]',
    accentBar: 'bg-[#0D503F]',
    darkAccentBar: 'dark:bg-[#49C2A3]',
  },
};

/**
 * Custom geometric legal emblem for each of the 8 Bangladesh Bar Council source books.
 */
function LawEmblemSvg({ lawId, color }: { lawId: LawId; color: string }) {
  switch (lawId) {
    case 'limitation':
      // Precision hourglass inside a subtle arc (time & statutory limit)
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <path d="M8.5 5.5h11M8.5 22.5h11" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          <path
            d="M10 5.5c0 4.2 4 6.2 4 8.5s-4 4.3-4 8.5M18 5.5c0 4.2-4 6.2-4 8.5s4 4.3 4 8.5"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M11.6 19.8h4.8L14 16.9l-2.4 2.9Z" fill={color} fillOpacity="0.85" />
          <circle cx="14" cy="10.2" r="1.2" fill={color} />
          <path
            d="M5.2 14a8.8 8.8 0 0 1 2.2-5.8M22.8 14a8.8 8.8 0 0 1-2.2 5.8"
            stroke={color}
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
        </svg>
      );

    case 'bar_council':
      // Advocate's crest medallion with formal lawyer bands
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M14 4.2 21.6 7v6.6c0 4.7-3.2 8.2-7.6 10.2-4.4-2-7.6-5.5-7.6-10.2V7L14 4.2Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 9.2h5l-.6 2.3H12.1l-.6-2.3Z"
            fill={color}
            fillOpacity="0.9"
          />
          <path
            d="M13 11.5v6.8l-1.8 1.5V12M15 11.5v6.8l1.8 1.5V12"
            stroke={color}
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="7.2" r="0.9" fill={color} />
        </svg>
      );

    case 'evidence':
      // Geometric eye of scrutiny framed by a diamond proof seal
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M4.5 14s3.8-5.5 9.5-5.5S23.5 14 23.5 14s-3.8 5.5-9.5 5.5S4.5 14 4.5 14Z"
            stroke={color}
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="14" r="3.1" stroke={color} strokeWidth="1.45" />
          <circle cx="14" cy="14" r="1.25" fill={color} />
          <path
            d="M14 4.6v2M14 21.4v2"
            stroke={color}
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeOpacity="0.7"
          />
        </svg>
      );

    case 'cpc':
      // Neoclassical civil courthouse facade with clean fluted columns
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M5.5 10.8 14 5.2l8.5 5.6H5.5Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M7.8 13.4v6.6M11.9 13.4v6.6M16.1 13.4v6.6M20.2 13.4v6.6" stroke={color} strokeWidth="1.45" strokeLinecap="round" />
          <path d="M5.2 21.8h17.6M6.5 19.9h15" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="14" cy="8.7" r="0.9" fill={color} />
        </svg>
      );

    case 'sra':
      // Equity shield with geometric balanced relief mark
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M14 4.5 21.2 8v6c0 4.5-3 7.8-7.2 9.5-4.2-1.7-7.2-5-7.2-9.5V8L14 4.5Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M10.4 14.3 12.9 16.8l4.9-5.2"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.6 9.8h8.8"
            stroke={color}
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeOpacity="0.55"
          />
        </svg>
      );

    case 'crpc':
      // Angled gavel striking a crisp acoustic block with subtle impact arc
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="m10.8 7.2 6.8 6.8M8.7 9.3l6.8 6.8M11.8 6.2 7.7 10.3M18.6 13l-4.1 4.1"
            stroke={color}
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <path d="m14.8 13.8 6.5 6.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5.5 22h10.2M6.8 19.7h7.6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <path
            d="M17.8 6.4a4.2 4.2 0 0 1 2.2 2.2"
            stroke={color}
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeOpacity="0.65"
          />
        </svg>
      );

    case 'penal_code':
      // Classic substantive scales of justice balanced on a refined pillar
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <path d="M14 5.2v16.8M9.5 22.2h9" stroke={color} strokeWidth="1.55" strokeLinecap="round" />
          <path d="M6.8 9.2h14.4" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <path
            d="M7.5 9.2 5.2 14.5h4.6L7.5 9.2ZM20.5 9.2l-2.3 5.3h4.6l-2.3-5.3Z"
            stroke={color}
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M5.1 14.5a2.4 2.4 0 0 0 4.8 0M18.1 14.5a2.4 2.4 0 0 0 4.8 0"
            fill={color}
            fillOpacity="0.88"
          />
          <circle cx="14" cy="9.2" r="1.4" fill={color} />
        </svg>
      );

    case 'constitution':
      // Sovereign charter emblem: open supreme book beneath a radiating crest arc
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M14 11.2c-1.8-1.4-4.7-1.6-7.6-.8v9.8c2.9-.8 5.8-.6 7.6.8 1.8-1.4 4.7-1.6 7.6-.8v-9.8c-2.9-.8-5.8-.6-7.6.8Z"
            stroke={color}
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <path d="M14 11.2v9.8" stroke={color} strokeWidth="1.3" />
          <circle cx="14" cy="6.6" r="1.7" fill={color} />
          <path
            d="M9.4 7.6 7.8 6.4M18.6 7.6l1.6-1.2M11 5.2l-.9-1.6M17 5.2l.9-1.6"
            stroke={color}
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeOpacity="0.8"
          />
        </svg>
      );
  }
}

interface LawBookIconProps {
  lawId: LawId;
  size?: 'sm' | 'md';
}

/**
 * Compact sculpted hardcover legal volume with stitched spine, layered page edge,
 * delicate foil frame, and bespoke vector emblem.
 */
export function LawBookIcon({ lawId, size = 'sm' }: LawBookIconProps) {
  const theme = BOOK_THEMES[lawId];
  const isMd = size === 'md';

  return (
    <div
      className={`relative shrink-0 select-none ${
        isMd ? 'h-[58px] w-[48px]' : 'h-[44px] w-[36px] sm:h-[48px] sm:w-[40px]'
      }`}
      aria-hidden="true"
    >
      {/* Subtle stacked parchment page edge peeking on the right & bottom */}
      <div
        className={`absolute inset-y-[2px] right-0 rounded-r-[5px] bg-[#ECE7D9] dark:bg-[#2F352E] ${
          isMd ? 'w-[6px]' : 'w-[5px]'
        }`}
      />
      <div
        className="absolute inset-x-[4px] bottom-0 h-[3px] rounded-b-[4px] bg-[#E2DCCB] dark:bg-[#262C25]"
      />

      {/* Main hardcover volume */}
      <div
        className={`relative flex h-[calc(100%-2px)] w-[calc(100%-3px)] items-center justify-center overflow-hidden rounded-l-[4px] rounded-r-[8px] shadow-[0_3px_8px_rgba(12,24,20,0.18)] ${
          isMd ? 'pl-[7px] pr-[3px]' : 'pl-[6px] pr-[2px]'
        }`}
        style={{
          background: `linear-gradient(145deg, ${theme.coverFrom} 0%, ${theme.coverTo} 100%)`,
        }}
      >
        {/* Bound leather spine band */}
        <div
          className={`absolute inset-y-0 left-0 ${isMd ? 'w-[7px]' : 'w-[6px]'}`}
          style={{ backgroundColor: theme.spine }}
        />
        {/* Stitched hinge groove */}
        <div
          className={`absolute inset-y-0 w-px opacity-30 ${isMd ? 'left-[7px]' : 'left-[6px]'}`}
          style={{ backgroundColor: theme.foil }}
        />
        {/* Subtle horizontal spine bands */}
        <div
          className="absolute left-0 top-[22%] h-px w-[6px] opacity-35"
          style={{ backgroundColor: theme.foil }}
        />
        <div
          className="absolute bottom-[22%] left-0 h-px w-[6px] opacity-35"
          style={{ backgroundColor: theme.foil }}
        />

        {/* Delicate gold-foil inner border frame */}
        <div
          className={`pointer-events-none absolute rounded-[3px] border opacity-35 ${
            isMd ? 'inset-y-[5px] left-[11px] right-[4px]' : 'inset-y-[4px] left-[9px] right-[3px]'
          }`}
          style={{ borderColor: theme.foil }}
        />

        {/* Bespoke Legal Emblem */}
        <div className={isMd ? 'h-7 w-7' : 'h-6 w-6'}>
          <LawEmblemSvg lawId={lawId} color={theme.foil} />
        </div>
      </div>
    </div>
  );
}
