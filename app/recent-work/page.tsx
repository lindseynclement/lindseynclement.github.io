import '../global.css';
import './recent-work.css';
import Navbar from '../components/Navbar';
import RecentWork from '../components/RecentWork';

export default function RecentWorkPage() {
    return (
      <main className="recent-work-page">
        <Navbar />
        <RecentWork/>
      </main>
    );
  }