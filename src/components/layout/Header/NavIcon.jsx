import profilePhoto from '../../../assets/profile.jpg';

const icons = {
  home: (
    <>
      <path d="M4 11.2 12 4l8 7.2" />
      <path d="M6 10v9.2h12V10" />
      <path d="M10 19.2v-5h4v5" />
    </>
  ),
  projects: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.7" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.7" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.7" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.7" />
    </>
  ),
  skills: (
    <>
      <path d="M4 6h7M17 6h3" />
      <circle cx="14" cy="6" r="2.2" />
      <path d="M4 12h3M13 12h7" />
      <circle cx="10" cy="12" r="2.2" />
      <path d="M4 18h9M19 18h1" />
      <circle cx="16" cy="18" r="2.2" />
    </>
  ),
  contact: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4.5 7 7.5 5.5L19.5 7" />
    </>
  ),
};

export default function NavIcon({ name }) {
  // The About tab shows the profile photo instead of a glyph.
  if (name === 'about') {
    return <img className="nav-icon nav-icon--photo" src={profilePhoto} alt="" aria-hidden="true" />;
  }

  return (
    <svg
      className="nav-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}
