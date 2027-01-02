/* Anti-robot de la connexion (Cloudflare Turnstile). Cette petite page est sur le site, l'appli l'affiche dans un cadre : Turnstile ne marche pas depuis « bureau:// ».
   Elle ne reçoit rien (ni adresse mail, ni nom) et ne rend qu'un jeton, valable une fois et cinq minutes, que Supabase vérifie. Mise en ligne : serveur/ROBOT.md */
(() => {
  const CHEZ_NOUS = ['bureau://appli', location.origin], CLE = document.body.dataset.cle;
  const parent = (location.ancestorOrigins && location.ancestorOrigins[0]) || '';
  if (window.parent === window || (parent && !CHEZ_NOUS.includes(parent))) return; // ouverte seule, ou dans la page de quelqu'un d'autre
  const dire = (etat, jeton) => { for (const o of parent ? [parent] : CHEZ_NOUS) window.parent.postMessage({ bdc: 'robot', etat, jeton }, o); };
  let essais = 0; const rate = () => { if (++essais > 1) dire('rate'); return true; }; // Turnstile réessaie seul une première fois
  window.robotPret = () => {
    dire('pret');
    turnstile.render('#robot', { sitekey: CLE, theme: 'dark', language: 'fr', size: 'flexible', appearance: 'interaction-only',
      callback: j => dire('jeton', j), 'before-interactive-callback': () => dire('case'), 'error-callback': rate, 'timeout-callback': () => dire('rate'), 'unsupported-callback': () => dire('rate') });
  };
  const s = document.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=robotPret'; s.onerror = () => dire('rate'); document.head.append(s);
})();
