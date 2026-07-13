import SectionHeading from './SectionHeading';
import './TopMilkShakes.css';
import mochaShakeImage from '../assets/mocha-shake.jpg';
import lavenderShakeImage from '../assets/lavender-shake.jpg';
import caramelShakeImage from '../assets/caramel-shake.jpg';
import vanillaShakeImage from '../assets/vanilla-shake.jpg';

interface Shake {
  name: string;
  price: string;
  likes: number;
  image: string;
}

const SHAKES: Shake[] = [
  {
    name: 'Mocha Shake',
    price: '$20.00',
    likes: 30,
    image: mochaShakeImage,
  },
  {
    name: 'Lavender Shake',
    price: '$20.00',
    likes: 30,
    image: lavenderShakeImage,
  },
  {
    name: 'Caramel Shake',
    price: '$20.00',
    likes: 30,
    image: caramelShakeImage,
  },
  {
    name: 'Vanilla Shake',
    price: '$20.00',
    likes: 30,
    image: vanillaShakeImage,
  },
];

function ShakeCard({ name, price, likes, image }: Shake) {
  return (
    <article className="shake-card">
      <span className="shake-card__likes">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 21s-7.5-4.6-10-9.3C.5 8.4 2.3 5 5.7 5c1.9 0 3.4 1 4.3 2.4C10.9 6 12.4 5 14.3 5c3.4 0 5.2 3.4 3.7 6.7C19.5 16.4 12 21 12 21z"
            fill="currentColor"
          />
        </svg>
        {likes} likes
      </span>
      <div className="shake-card__image">
        <img src={image} alt={name} />
      </div>
      <h3>{name}</h3>
      <div className="shake-card__footer">
        <span className="shake-card__price">{price}</span>
        <button className="shake-card__buy">Buy Now</button>
      </div>
    </article>
  );
}

function TopMilkShakes() {
  return (
    <section className="top-shakes">
      <div className="container">
        <SectionHeading title="Top Milk Shakes" subtitle="Explore The Recent Most Bought Shakes This Week" />
      </div>
      <div className="top-shakes__scroller">
        <div className="top-shakes__track">
          {SHAKES.map((shake) => (
            <ShakeCard key={shake.name} {...shake} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TopMilkShakes;
