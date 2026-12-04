import './Header.css'
import { Link, useLocation, useNavigate } from 'react-router-dom';

function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/' || location.pathname === '/ReactWebsiteDist/';

  // Go back in history; if this page was opened directly (no history), go up one level instead.
  const handleBack = () => {
    if (location.key !== 'default') {
      navigate(-1);
      return;
    }
    const parent = location.pathname.replace(/\/+$/, '').split('/').slice(0, -1).join('/');
    navigate(parent || '/');
  };

  return (
    <>
      <section id="header" >
        <ul>
          <div>
            <h1>Thomas Price</h1>
          </div>
        </ul>
        <div id = "links">
          <ul>
            {!isHome && (
              <button type="button" onClick={handleBack}>
                ← Back
              </button>
            )}
            <Link to="/">
              <img className="button" alt="" />
              Home
            </Link>
          </ul>
        </div>
      </section>
      <div className="ticks"></div>

    </>
  )
}

export default Header