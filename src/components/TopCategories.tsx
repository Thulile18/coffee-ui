import SectionHeading from './SectionHeading';
import './TopCategories.css';
import mochaImage from '../assets/coffee-mocha.jpg';
import americanoImage from '../assets/expresso -americano.jpg';
import cappuccinoImage from '../assets/cappuccino.jpg';

interface Category {
  name: string;
  image: string;
}

const CATEGORIES: Category[] = [
  {
    name: 'Coffee Mocha',
    image: mochaImage,
  },
  {
    name: 'Expresso Americano',
    image: americanoImage,
  },
  {
    name: 'Cappuccino',
    image: cappuccinoImage,
  },
];

function CategoryCard({ name, image }: Category) {
  return (
    <article className="category-card">
      <img src={image} alt={name} />
      <div className="category-card__overlay">
        <h3>{name}</h3>
        <button className="category-card__cta">View More</button>
      </div>
    </article>
  );
}

function TopCategories() {
  return (
    <section className="top-categories" id="menu">
      <div className="container">
        <SectionHeading title="Top Categories" subtitle="Explore The Recent Most Bought Drinks This Week" />
        <div className="top-categories__grid">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.name} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TopCategories;
