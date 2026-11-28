import './SectionHeading.css';

export default function SectionHeading({ eyebrow, title, description, stacked = false }) {
  return (
    <div className={`section-heading${stacked ? ' is-stacked' : ''}`}>
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
        {stacked && description && <p>{description}</p>}
      </div>
      {!stacked && description && <p>{description}</p>}
    </div>
  );
}
