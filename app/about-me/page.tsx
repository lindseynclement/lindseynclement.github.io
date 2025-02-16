import '../global.css';
import './about-me.css';
import Navbar from '../components/Navbar';
import AboutMe from '../components/AboutMe';


export default function AboutMePage() {
    return (
      <main className="about-me-page">
        <Navbar />
        <AboutMe/>
      </main>
    );
  }