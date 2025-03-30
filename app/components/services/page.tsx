import '../global.css';
import './services.css';
import Navbar from '../components/Navbar';
import Services from '../components/Services';

export default function RecentWorkPage() {
    return (
      <main className="recent-work-page">
        <Navbar />
        <Services/>
      </main>
    );
  }