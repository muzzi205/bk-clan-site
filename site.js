// BK CLAN - small helper script (optional).
// 1) Paste your Discord invite link between the quotes below and every
//    Discord button/link on the site will use it.
const DISCORD_LINK = "";

document.querySelectorAll("a.discord-link").forEach((link) => {
  if (DISCORD_LINK) {
    link.href = DISCORD_LINK;
    link.target = "_blank";
    link.rel = "noopener";
  }
});

// 2) Hook your Firebase code up to these forms (ids are in the HTML):
//    #signin-form, #signup-form, #challenge-form, .score-form
//    and the buttons with data-action="accept" | "decline" | "confirm" | "dispute".
