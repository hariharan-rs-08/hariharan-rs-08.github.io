import Button from '../../common/Button/Button';
import { mailto, profile } from '../../../data/profile';
import './Contact.css';

export default function Contact() {
  return (
    <section className="section-wrap contact-section">
      <div className="eyebrow">HAVE A PROJECT IN MIND?</div>
      <h2>
        Let's build something
        <br />
        <span className="gradient-text">meaningful.</span>
      </h2>
      <Button href={mailto} icon="↗">
        Get in touch
      </Button>
      <p className="contact-details">
        <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
        <a href={mailto}>{profile.email}</a>
      </p>
    </section>
  );
}
