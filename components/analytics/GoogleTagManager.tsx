import Script from "next/script";

// ID do contêiner do Google Tag Manager. Fica em variável de ambiente para não
// disparar dados a partir de localhost e endereços de teste da Vercel.
// Na Vercel: NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX somente no ambiente Production.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim();

export function GoogleTagManager() {
  if (!GTM_ID) return null;

  // Renderizado por TrackingScripts, só depois do aceite de cookies.
  // Sem a versão <noscript>: sem JavaScript não há como registrar o aceite.
  return (
    <>
      <Script id="gtm" strategy="afterInteractive">
        {`
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');
`}
      </Script>
    </>
  );
}
