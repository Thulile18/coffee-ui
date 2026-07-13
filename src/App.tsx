import Header from './components/Header';
import Hero from './components/Hero';
import TopCategories from './components/TopCategories';
import TopMilkShakes from './components/TopMilkShakes';
import LatestBlogs from './components/LatestBlogs';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TopCategories />
        <TopMilkShakes />
        <LatestBlogs />
      </main>
      <Footer />
    </>
  );
}

export default App;
