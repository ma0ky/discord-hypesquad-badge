/**
 * join.js — Rejoindre une maison HypeSquad
 * 
 * Usage : coller dans la console Discord (F12 → Console)
 * Modifiez HOUSE selon la maison voulue :
 *   1 = Bravery (Violet)
 *   2 = Brilliance (Orange)
 *   3 = Balance (Vert)
 * 
 * ⚠️ Utilisation à vos risques et périls — contraire aux CGU Discord
 */

(async () => {
  const HOUSE = 1; // 1 = Bravery, 2 = Brilliance, 3 = Balance

  const wpRequire = webpackChunkdiscord_app.push([[Symbol()], {}, r => r]);
  webpackChunkdiscord_app.pop();

  function getApi() {
    const m = Object.values(wpRequire.c).find(x => x?.exports?.Bo?.get);
    if (!m) throw new Error("Module api introuvable — relance une fois Discord chargé");
    return m.exports.Bo;
  }

  try {
    const res = await getApi().post({ url: "/hypesquad/online", body: { house_id: HOUSE } });
    console.log("Status:", res.status);
  } catch (e) {
    console.error("Échec", e.status, e.body);
  }
})();
