import './PlatformIcons.css';

const svgProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

const icons = {
  iOS: (
    <svg {...svgProps}>
      <rect x="7" y="2.5" width="10" height="19" rx="2.6" />
      <path d="M10.6 5.3h2.8" />
      <path d="M10.6 18.7h2.8" />
    </svg>
  ),
  iPadOS: (
    <svg {...svgProps}>
      <rect x="4.5" y="2.8" width="15" height="18.4" rx="2.4" />
      <path d="M10.6 18.4h2.8" />
    </svg>
  ),
  macOS: (
    <svg {...svgProps}>
      <rect x="4.5" y="5" width="15" height="10.5" rx="1.6" />
      <path d="M2.8 18.6h18.4" />
    </svg>
  ),
  Web: (
    <svg {...svgProps}>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M3.8 12h16.4" />
      <path d="M12 3.8c2.2 2.4 3.3 5.2 3.3 8.2s-1.1 5.8-3.3 8.2c-2.2-2.4-3.3-5.2-3.3-8.2s1.1-5.8 3.3-8.2z" />
    </svg>
  ),
};

export default function PlatformIcons({ platforms }) {
  return (
    <div className="platform-icons">
      {platforms.map((name) => (
        <span key={name} className="platform-icon" role="img" aria-label={name} title={name}>
          {icons[name]}
        </span>
      ))}
    </div>
  );
}
