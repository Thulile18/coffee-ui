import SectionHeading from './SectionHeading';
import './LatestBlogs.css';
import blogImage1 from '../assets/blog-1.jpg';
import blogImage2 from '../assets/blog-2.jpg';
import blogImage3 from '../assets/blog-3.jpg';

interface Blog {
  author: string;
  image: string;
  excerpt: string;
}

const BLOGS: Blog[] = [
  {
    author: 'Coffee Connoisseur',
    image: blogImage1,
    excerpt:
      "Jim Kav Lewis, a coffee enthusiast based in the North-West of England. I'm the founder, author, and chief brewer behind CoffeeNerds.co.uk, the coffee key YouTube channel fun fact: despite being asked many times, I'm not from Yorkshire.",
  },
  {
    author: 'Coffee Connoisseur',
    image: blogImage2,
    excerpt:
      "Jim Kav Lewis, a coffee enthusiast based in the North-West of England. I'm the founder, author, and chief brewer behind CoffeeNerds.co.uk, the coffee key YouTube channel fun fact: despite being asked many times, I'm not from Yorkshire.",
  },
  {
    author: 'Coffee Connoisseur',
    image: blogImage3,
    excerpt:
      "Jim Kav Lewis, a coffee enthusiast based in the North-West of England. I'm the founder, author, and chief brewer behind CoffeeNerds.co.uk, the coffee key YouTube channel fun fact: despite being asked many times, I'm not from Yorkshire.",
  },
];

function BlogCard({ author, image, excerpt }: Blog) {
  return (
    <article className="blog-card">
      <div className="blog-card__image">
        <img src={image} alt={`${author} writing at a coffee shop`} />
      </div>
      <h3>{author}</h3>
      <p>{excerpt}</p>
      <button className="blog-card__cta">Read More</button>
    </article>
  );
}

function LatestBlogs() {
  return (
    <section className="latest-blogs" id="blog">
      <div className="container">
        <SectionHeading title="Latest Blogs" subtitle="Explore The Recent Most Bought Shakes This Week" />
        <div className="latest-blogs__grid">
          {BLOGS.map((blog, index) => (
            <BlogCard key={index} {...blog} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default LatestBlogs;
