import Button from '../../common/Button/Button';
import { mailto } from '../../../data/profile';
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
    </section>
  );
}
