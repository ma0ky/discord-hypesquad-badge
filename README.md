# 🏠 Discord HypeSquad Badge — Guide & Scripts

> **English:** This repository contains scripts to join or leave a HypeSquad house on Discord via the browser console. For educational purposes only. Use at your own risk.

> **Français :** Ce dépôt contient des scripts pour rejoindre ou quitter une maison HypeSquad sur Discord via la console navigateur. À des fins éducatives uniquement. Utilisation à vos risques et périls.

---

## 📖 C'est quoi le badge HypeSquad ?

Le badge HypeSquad est un **badge cosmétique** affiché sur votre profil Discord. Il existe trois maisons :

| ID | Badge | Maison | Couleur | Description |
|----|-------|--------|---------|-------------|
| `1` | ![Bravery](https://cdn.jsdelivr.net/gh/merlinfuchs/discord-badges/PNG/hypesquad_bravery.png) | **Bravery** | Violet | Audacieux, aventurier, plein d'énergie |
| `2` | ![Brilliance](https://cdn.jsdelivr.net/gh/merlinfuchs/discord-badges/PNG/hypesquad_brilliance.png) | **Brilliance** | Orange | Curieux, analytique, inventif |
| `3` | ![Balance](https://cdn.jsdelivr.net/gh/merlinfuchs/discord-badges/PNG/hypesquad_balance.png) | **Balance** | Vert | Calme, réfléchi, bienveillant |

> ℹ️ Depuis 2026, Discord a retiré l'onglet HypeSquad de l'interface officielle. Il n'est plus possible de rejoindre une maison via les paramètres normaux — d'où l'intérêt de ces scripts.

---

## 🛠️ Pré-requis

- Discord **version bureau** ou **navigateur web**
- Accès à la **console développeur** (F12 → onglet *Console*)
- Aucune extension, aucun token à copier-coller

> ✅ Ces scripts utilisent l'API interne de Discord directement depuis votre session déjà connectée. **Votre token n'est jamais manipulé manuellement.**

---

## 🚀 Rejoindre une maison (join.js)

1. Ouvrez Discord dans votre navigateur (ou activez les DevTools sur l'appli bureau)
2. Appuyez sur **F12** → onglet **Console**
3. Modifiez la valeur de `HOUSE` selon la maison voulue :
   - `1` → Bravery 🟣
   - `2` → Brilliance 🟠
   - `3` → Balance 🟢
4. Collez le contenu de `scripts/join.js` et appuyez sur **Entrée**
5. Rafraîchissez la page — le badge apparaît sur votre profil

```js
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
```

---

## 🗑️ Quitter une maison (leave.js)

1. Ouvrez Discord dans votre navigateur
2. Appuyez sur **F12** → onglet **Console**
3. Collez le contenu de `scripts/leave.js` et appuyez sur **Entrée**
4. Rafraîchissez la page

```js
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
```

---

## ⚠️ Sécurité & Responsabilité

### 🔴 Self-XSS — Le risque principal

**Ne collez jamais un code dans votre console si vous ne savez pas ce qu'il fait.**

C'est la technique la plus utilisée pour **voler des comptes Discord** :
1. Quelqu'un vous promet un badge, du Nitro gratuit, ou un avantage quelconque
2. Il vous demande de coller un code dans la console (F12)
3. Ce code **vole votre token d'authentification** et donne le contrôle total de votre compte à l'attaquant

> 💡 Ce type d'attaque s'appelle du **Self-XSS** (Cross-Site Scripting auto-infligé). Ce n'est pas une faille de Discord — c'est de l'**ingénierie sociale** qui exploite la confiance de l'utilisateur.

### 🟡 Violation des CGU Discord

L'automatisation via la console est **contraire aux Conditions Générales d'Utilisation de Discord**. L'utilisation de ces scripts peut entraîner :
- Un avertissement sur votre compte
- Une suspension temporaire ou permanente

**Vous utilisez ces scripts à vos propres risques.**

### 🟢 Pourquoi ce repo existe

Ce dépôt a une vocation **éducative et préventive** :
- Comprendre comment fonctionnent ces scripts pour ne pas se faire piéger
- Sensibiliser au risque du Self-XSS sur Discord et les plateformes web en général
- Montrer qu'un code "inoffensif en apparence" peut cacher une intention malveillante

---

## 🔗 Sources & Références

- [Discord Developer Documentation](https://discord.com/developers/docs)
- [OWASP — Self-XSS](https://owasp.org/www-community/attacks/Self-XSS)
- [Discord Terms of Service](https://discord.com/terms)

---

## ⚖️ Licence

Ce projet est partagé à des fins **éducatives uniquement**.  
L'auteur décline toute responsabilité en cas d'utilisation abusive ou de violation des CGU Discord.

> *"With great power comes great responsibility."*
