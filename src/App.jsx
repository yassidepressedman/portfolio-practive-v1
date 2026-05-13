import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import MarqueeSkills from './components/MarqueeSkills';
import Contact from './components/Contact';
import Footer from './components/Footer';


function App() {
  return (
    <div className="min-h-screen bg-base-100">
      {/*Navbar Section */}
      <Navbar />

      {/* Hero Section */}
      <Hero/>

      {/* About Section */}
      <About/>

      {/* Projects Section */}
      <Projects/>

      {/* Skills Section */}
      <MarqueeSkills />

      {/* Contact Section */}
      <Contact />

      {/* Footer Section */}
      <Footer />

      
    </div>
  )
}

export default App;