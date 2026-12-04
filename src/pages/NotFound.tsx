import { Link, useLocation } from 'react-router-dom';
import '../components/ProjectPage.css';
import NetLemur from '../assets/mainPage/NetworkLemur_trans.png';

// Shown by the catch-all route in App.tsx when no other route matches the URL.
function NotFound() {
  const { pathname } = useLocation();

  return (
    <section id="content" className="not-found">
      <div className="not-found__text">
        <h1>404</h1>
        <p>There's nothing at <code>{pathname}</code></p>
        <p>The lemur tried their best.</p>
        <nav className="not-found__links" aria-label="Where to go instead">
          <Link to="/">Home</Link>
        </nav>
      </div>
      <img className="not-found__image" src={NetLemur} alt="A lemur tangled up in network cables" />
    </section>
  );
}

export default NotFound;
