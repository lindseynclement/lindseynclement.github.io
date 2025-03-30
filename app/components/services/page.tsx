import '../global.css';
import './services.css';
import Navbar from '../components/Navbar';
import Services from '../components/Services';

export default function ServicesPage() {
    return (
      <main className="services-page">
        <Navbar />
        <Services />
      </main>
    );
  }