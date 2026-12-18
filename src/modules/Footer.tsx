import lemurLogo from '../assets/PonderousLogo.webp'
import resumePdf from '../assets/Thomas Price Resume.pdf?url'
import './Footer.css'
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import ThemeToggle from '../components/ThemeToggle.tsx'

function Footer() {
  const [copied, setCopied] = useState(false);
  const copiedTimeout = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(copiedTimeout.current), []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('tplemur@gmail.com');
      setCopied(true);
      window.clearTimeout(copiedTimeout.current);
      copiedTimeout.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <>

      <section id="footer">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/sprite.svg#documentation-icon"></use>
          </svg>
          <h2>Static Links</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <Link to="/About">
                <img className="button-icon" src={lemurLogo} alt="" />
                About Me
              </Link>
            </li>
            <li>
              <a href={resumePdf} download="Thomas Price Resume.pdf">
                <img className="logo" src={lemurLogo} alt="" />
                Resume
              </a>
            </li>
            <li>
              {/* Static page served from public/QEprivacyPolicy/, so a plain link rather than a router Link */}
              <a href="/QEprivacyPolicy/index.html">
                <img className="button-icon" src={lemurLogo} alt="" />
                QE Privacy Policy
              </a>
            </li>
            {/* <li>
              <Link to="/cueUtil">
                <img className="button-icon" src={lemurLogo} alt="" />
                .cue Utility
              </Link>
            </li> */}
          </ul>
          <ThemeToggle />
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/sprite.svg#social-icon"></use>
          </svg>
          <h2>Connect with me</h2>
          <p>Socials & Emails</p>
          <ul>
            <li>
              <a href="https://github.com/TPlemur" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/sprite.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://discordapp.com/users/299708625545592833" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/sprite.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/thomas-price-5a0957145/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/sprite.svg#linkedin"></use>
                </svg>
                LinkedIn
              </a>
            </li>
            <div className="footer-stack">
              <li>
                <a href="https://mail.google.com/mail/?view=cm&to=tplemur@gmail.com&su=Hi" target="_blank">
                  <svg
                    className="button-icon"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="/sprite.svg#email"></use>
                  </svg>
                  Gmail
                </a>
              </li>
              <li>
                <button type="button" onClick={handleCopyEmail}>
                  <svg
                    className="button-icon"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="/sprite.svg#copy"></use>
                  </svg>
                  <span aria-live="polite">{copied ? 'Copied!' : 'Copy Email'}</span>
                </button>
              </li>
            </div>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default Footer
