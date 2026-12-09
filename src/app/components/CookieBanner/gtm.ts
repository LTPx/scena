import { CONSENT_KEY, CONSENT_MAX_AGE_MS } from "./consent";

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-TV89Q8D2";

export const consentDefaultScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied', analytics_storage: 'denied',
  ad_user_data: 'denied', ad_personalization: 'denied',
  wait_for_update: 500
});
try {
  var c = JSON.parse(localStorage.getItem(${JSON.stringify(CONSENT_KEY)}) || 'null');
  if (c && typeof c.analytics === 'boolean' && typeof c.marketing === 'boolean' && c.updatedAt && Date.now() - c.updatedAt < ${CONSENT_MAX_AGE_MS}) {
    var a = c.analytics ? 'granted' : 'denied';
    var m = c.marketing ? 'granted' : 'denied';
    gtag('consent', 'update', {
      analytics_storage: a, ad_storage: m, ad_user_data: m, ad_personalization: m
    });
  }
} catch (e) {}
`;

export const gtmScript = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`;
