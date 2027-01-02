/* © Le Bureau du Coach. Tous droits réservés. */
(()=>{const e={sync:()=>App.syncInfo(),textes:()=>Txt.toggle(),avis:()=>App.avis(),plus:()=>document.getElementById("mmore").click(),retour:()=>App.retour()};document.addEventListener("click",s=>{const t=s.target.closest&&s.target.closest("[data-fait]");t&&e[t.dataset.fait]&&e[t.dataset.fait]()}),App.boot(),Txt.init()})();
