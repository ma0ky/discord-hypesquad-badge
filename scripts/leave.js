/**
 * leave.js — Quitter sa maison HypeSquad
 * 
 * Usage : coller dans la console Discord (F12 → Console)
 * 
 * ⚠️ Utilisation à vos risques et périls — contraire aux CGU Discord
 */

(async () => {
  const wpRequire = webpackChunkdiscord_app.push([[Symbol()], {}, r => r]);
  webpackChunkdiscord_app.pop();

  function getApi() {
    const m = Object.values(wpRequire.c).find(x => x?.exports?.Bo?.get);
    if (!m) throw new Error("Module api introuvable — relance une fois Discord chargé");
    return m.exports.Bo;
  }

  try {
    const res = await getApi().del({ url: "/hypesquad/online" });
    console.log("Status:", res.status);
  } catch (e) {
    console.error("Échec", e.status, e.body);
  }
})();
