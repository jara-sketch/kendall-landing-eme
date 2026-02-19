import '@/App.css';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Bio from './components/Bio';
import Gallery from './components/Gallery';
import Blog from './components/Blog';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-obsidian">
      <div className="grain-overlay" />
      <Navigation />
      <Hero />
      <Bio />
      <Gallery />
      <Blog />
      <Contact />
    </div>
  );
}

export default App;
