import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Contact from './components/Contact';
import About from './components/About';
import Services from './components/Services';
import Credential from './components/Credential';
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About/>
      <Services/>
      <Credential/>
      <Contact/>
    </>
  );
}

export default App;
