'use client';

import { useEffect, useState } from 'react';

export default function SplashScreen() {
  const [fadeSplash, setFadeSplash] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let shouldSkip = false;
    try {
      if (sessionStorage.getItem('hasSeenSplash') === 'true') {
        shouldSkip = true;
      } else {
        sessionStorage.setItem('hasSeenSplash', 'true');
        document.documentElement.removeAttribute('data-splash-skip');
      }
    } catch {
      // ignore storage errors
    }

    if (shouldSkip) {
      setDismissed(true);
      return;
    }

    // Iniciar el fade-out suave del splash a los 2.2 segundos
    const fadeTimer = setTimeout(() => {
      setFadeSplash(true);
    }, 2200);

    // Desmontar del DOM tras completar la transición CSS (3.0s)
    const removeTimer = setTimeout(() => {
      setDismissed(true);
    }, 3000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (dismissed) return null;

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){try{if(sessionStorage.getItem('hasSeenSplash')==='true'){document.documentElement.setAttribute('data-splash-skip','true');}}catch(e){}})();`,
        }}
      />
      <div className={`splash-screen ${fadeSplash ? 'splash-fade-out' : ''}`}>
        <div className="splash-logo" aria-label="GLYNNE Logo" />
      </div>
    </>
  );
}
