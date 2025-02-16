import './global.css';

import Navbar from './components/Navbar';
import HomePage from './components/home/HomePage';
import RecentWork from './components/RecentWork';

export default function Home() {
  return (
    <main className="home-page">
      <Navbar />
      <HomePage />
    </main>
  );
}
