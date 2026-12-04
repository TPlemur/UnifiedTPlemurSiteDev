// Detects the visitor's OS and sends them to the right place to get Quasar Escape:
// Android -> Google Play, iOS/iPadOS -> App Store, everything else -> the web build.

import { useEffect } from 'react';
import '../components/ProjectPage.css';

const LINKS = {
  android: 'https://play.google.com/store/apps/details?id=com.tplemur.quasar_escape&hl=en',
  ios: 'https://apps.apple.com/us/app/quasar-escape/id6756201857',
  web: 'https://tplemur.github.io/Quasar-Escape/',
};

type Platform = keyof typeof LINKS;

function detectPlatform(): Platform {
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'android';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'ios';
  // iPadOS 13+ reports itself as a Mac; tell it apart by touch support.
  if (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) return 'ios';
  return 'web';
}

function QuasarEscapeRedirect() {
  const platform = detectPlatform();
  const target = LINKS[platform];

  useEffect(() => {
    // replace() so the Back button doesn't bounce the visitor straight back into this redirect.
    window.location.replace(target);
  }, [target]);

  return (
    <section id="content" className="project-header">
      <h1>Quasar Escape</h1>
      <p>Taking you to Quasar Escape… If nothing happens, pick your platform:</p>
      <nav className="not-found__links" aria-label="Get Quasar Escape">
        <a href={LINKS.android}>Google Play</a>
        <a href={LINKS.ios}>App Store</a>
        <a href={LINKS.web}>Play in browser</a>
      </nav>
    </section>
  );
}

export default QuasarEscapeRedirect;
