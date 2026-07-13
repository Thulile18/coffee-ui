import './Hero.css';
import heroImage from '../assets/hero-coffee.jpg';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__wave" aria-hidden="true">
        <svg viewBox="0 0 1180 90" preserveAspectRatio="none">
          <path d="M0,0 C 300,90 880,90 1180,0 L1180,90 L0,90 Z" fill="var(--color-bg-peach)" />
        </svg>
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">Freshly Roasted</p>
          <h1 className="hero__title">Coffee</h1>
          <button className="hero__cta">Shop now</button>
        </div>

        <div className="hero__image">
          <img src={heroImage} alt="Freshly roasted coffee beans scattered around a cup of espresso" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
