import { Link } from 'react-router';
import './Button.css';

export default function Button({ href, to, variant = 'primary', icon, children, ...rest }) {
  const className = `button button-${variant} glass-capsule`;
  const content = (
    <>
      {children}
      {icon && <span>{icon}</span>}
    </>
  );

  if (to) {
    return (
      <Link className={className} to={to} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <a className={className} href={href} {...rest}>
      {content}
    </a>
  );
}
