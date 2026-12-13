# 🏠 Discord HypeSquad Badge — Guide & Scripts
> [!WARNING]
> **This method no longer works (December 2026).**
> Discord has blocked the `/hypesquad/online` endpoint: running `join.js` now
> returns `405 Method Not Allowed`. It is no longer possible to join or switch
> HypeSquad houses, by script or otherwise.
>
> The HypeSquad program itself was shut down in September 2025. Users who
> already have a house badge keep it as a "legacy" badge.
>
> This repository is archived and kept for reference only.
> This repository contains scripts to join or leave a HypeSquad house on Discord via the browser console. For educational purposes only. Use at your own risk.

---

## 📖 What is the HypeSquad badge?

The HypeSquad badge is a **cosmetic badge** displayed on your Discord profile. There are three houses:

| ID | Badge | House | Color | Description |
|----|-------|-------|-------|-------------|
| `1` | ![Bravery](https://cdn.jsdelivr.net/gh/merlinfuchs/discord-badges/PNG/hypesquad_bravery.png) | **Bravery** | Purple | Bold, adventurous, full of energy |
| `2` | ![Brilliance](https://cdn.jsdelivr.net/gh/merlinfuchs/discord-badges/PNG/hypesquad_brilliance.png) | **Brilliance** | Orange | Curious, analytical, inventive |
| `3` | ![Balance](https://cdn.jsdelivr.net/gh/merlinfuchs/discord-badges/PNG/hypesquad_balance.png) | **Balance** | Green | Calm, thoughtful, benevolent |

> ℹ️ Since 2026, Discord removed the HypeSquad tab from the official interface. It is no longer possible to join a house through normal settings — hence the purpose of these scripts.

---

## 🛠️ Requirements

- Discord **desktop app** or **web browser**
- Access to the **developer console** (F12 → *Console* tab)
- No extension, no token to copy-paste

> ✅ These scripts use Discord's internal API directly from your already logged-in session. **Your token is never manually handled.**

---

## 🚀 Join a house (join.js)
> ❌ **No longer working**: see the warning at the top of this README.

1. Open Discord in your browser (or enable DevTools on the desktop app)
2. Press **F12** → **Console** tab
3. Change the `HOUSE` value to the desired house:
   - `1` → Bravery 🟣
   - `2` → Brilliance 🟠
   - `3` → Balance 🟢
4. Paste the contents of `scripts/join.js` and press **Enter**
5. Refresh the page — the badge appears on your profile

```js
(async () => {
  const HOUSE = 1; // 1 = Bravery, 2 = Brilliance, 3 = Balance

  const wpRequire = webpackChunkdiscord_app.push([[Symbol()], {}, r => r]);
  webpackChunkdiscord_app.pop();

  function getApi() {
    const m = Object.values(wpRequire.c).find(x => x?.exports?.Bo?.get);
    if (!m) throw new Error("API module not found — try again once Discord is fully loaded");
    return m.exports.Bo;
  }

  try {
    const res = await getApi().post({ url: "/hypesquad/online", body: { house_id: HOUSE } });
    console.log("Status:", res.status);
  } catch (e) {
    console.error("Failed", e.status, e.body);
  }
})();
```

---

## 🗑️ Leave a house (leave.js)
> ❌ **No longer working**: see the warning at the top of this README.

1. Open Discord in your browser
2. Press **F12** → **Console** tab
3. Paste the contents of `scripts/leave.js` and press **Enter**
4. Refresh the page

```js
(async () => {
  const wpRequire = webpackChunkdiscord_app.push([[Symbol()], {}, r => r]);
  webpackChunkdiscord_app.pop();

  function getApi() {
    const m = Object.values(wpRequire.c).find(x => x?.exports?.Bo?.get);
    if (!m) throw new Error("API module not found — try again once Discord is fully loaded");
    return m.exports.Bo;
  }

  try {
    const res = await getApi().del({ url: "/hypesquad/online" });
    console.log("Status:", res.status);
  } catch (e) {
    console.error("Failed", e.status, e.body);
  }
})();
```

---

## ⚠️ Security & Disclaimer

### 🔴 Self-XSS — The main risk

**Never paste code into your console if you don't know what it does.**

This is the most common technique used to **steal Discord accounts**:
1. Someone promises you a badge, free Nitro, or some other perk
2. They ask you to paste a code into the console (F12)
3. That code **steals your authentication token** and gives the attacker full control of your account

> 💡 This type of attack is called **Self-XSS** (self-inflicted Cross-Site Scripting). It is not a Discord vulnerability — it is **social engineering** that exploits the user's trust.

### 🟡 Discord ToS Violation

Automation via the console is **against Discord's Terms of Service**. Using these scripts may result in:
- A warning on your account
- A temporary or permanent suspension

**You use these scripts at your own risk.**

### 🟢 Why this repo exists

This repository has an **educational and preventive** purpose:
- Understand how these scripts work so you don't get tricked
- Raise awareness of the Self-XSS risk on Discord and web platforms in general
- Show that code that "looks harmless" can hide malicious intent

---

## 🔗 Sources & References

- [Discord Developer Documentation](https://discord.com/developers/docs)
- [OWASP — XSS](https://community.owasp.org/attacks/xss/)
- [Discord Terms of Service](https://discord.com/terms)

---

## ⚖️ License

This project is shared for **educational purposes only**.  
The author takes no responsibility for misuse or violation of Discord's Terms of Service.

> *"With great power comes great responsibility."*
