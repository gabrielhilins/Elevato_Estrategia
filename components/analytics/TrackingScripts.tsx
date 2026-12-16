"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { GoogleTagManager } from "./GoogleTagManager";
import { META_PIXEL_ID } from "./meta-pixel";
import { CONSENT_EVENT, getConsent } from "./consent";

/**
 * Carrega o Meta Pixel e o Google Tag Manager SOMENTE depois do aceite
 * no banner de cookies. Sem aceite, nenhum script de medição é baixado.
 */
export function TrackingScripts() {
  const [granted, setGranted] = useState(false);

  useEffect(() => {
    setGranted(getConsent() === "granted");

    const onChange = (event: Event) => {
      const choice = (event as CustomEvent<string>).detail;
      if (choice === "granted") {
        setGranted(true);
      } else if (choice === "denied") {
        // Scripts já carregados só param de vez com um recarregamento.
        window.location.reload();
      }
    };
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  if (!granted) return null;

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');
`}
      </Script>
      <GoogleTagManager />
    </>
  );
}
