import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { MusicSection } from './components/sections/MusicSection';
import { VideoSection } from './components/sections/VideoSection';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <MusicSection />
        <VideoSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
