import './TagList.css';

export default function TagList({ items, className = '' }) {
  return (
    <div className={`tag-list ${className}`.trim()}>
      {items.map((item) => (
        <span className="tag" key={item}>
          {item}
        </span>
      ))}
    </div>
  );
}
