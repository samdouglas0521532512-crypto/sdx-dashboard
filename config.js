// Public settings. The anon key is safe to be public: the database rules decide what it can see.
window.SDX_CONFIG = {
  SUPABASE_URL: "https://hvjxmchjuwgpvkqmbosf.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh2anhtY2hqdXdncHZrcW1ib3NmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ0OTUxMTcsImV4cCI6MjExMDA3MTExN30.p6bHbrPwGllgBNvskzEqvENoH2wrXUISvH3_m4E1oSM",
  TELEGRAM_BOT: "SDXtradeFeedbot",
  AUTH_URL: "https://sdxtradefeed.onrender.com",
  ELITE_PACK_URL: "https://www.sdxtrading.education/",
  // Free public account: where the "Join the Trade Service" buttons go
  FREE_TRADE_SERVICE_URL: "https://t.me/sdxsupportbot",
  // Free public account: link to your free trading cheatsheet PDF (leave empty to hide the download card)
  FREE_CHEATSHEET_URL: "",
  // Your Calendly booking page, e.g. "https://calendly.com/sdx/1-1-call". Leave empty to use the times you add in Admin.
  CALENDLY_URL: "",
  // Who Elite members can book a 1-1 call with
  // image: a picture for each card (put the file in the dashboard folder, e.g. "call-sam.jpg"). Leave empty for the silver card.
  CALL_HOSTS: [
    { key: "sam", name: "Sam", image: "call-sam.jpg", blurb: "Go through your trading, your entries and your plan with me, one to one." },
    { key: "harley", name: "Harley", image: "call-harley.jpg", blurb: "Go through your trading and your questions with Harley, one to one." }
  ],
  // Link for the Open Telegram chat button on SDX Trade Ideas (leave empty to hide the button)
  SDX_TELEGRAM_URL: "https://t.me/c/3904361216/5",
  // Link for the Open Telegram chat button on Mech Model (leave empty to hide the button)
  MECH_TELEGRAM_URL: "https://t.me/c/3904361216/4",
  // Link for the Open Telegram chat button on XAUUSD Vault (leave empty to hide the button)
  VAULT_TELEGRAM_URL: "https://t.me/c/3904361216/316",
  // QTX section (only free accounts marked as QTX see it). Leave a link empty and its button is hidden or says "Link coming soon".
  // Open Telegram chat buttons for the three QTX groups
  QTX_VIP_URL: "",
  QTX_GOLD_URL: "",
  QTX_SAPPHIRE_URL: "",
  QTX: {
    // Every closed trade for each group: [date, "tp" / "sl" / "be", R, pair], e.g. ["2026-12-01", "tp", 2.5, "XAUUSD"]
    TRADES: { vip: [], gold: [], sapphire: [] },
    CYPHER_TIMES: "",
    CYPHER_CALL_URL: "",
    // e.g. { title: "Cypher live session", date: "8 December 2026", url: "https://..." }
    CYPHER_RECORDINGS: [],
    IB_APPLY_EMAIL: "samdouglas@sdtradingeducation.com"
  },
  // Free training sign-up page (anyone can open it, no login): <dashboard address>/#/free-training
  // Sign-ups show in the menu under ADMIN > Training sign-ups.
  TRAINING: {
    PILL: "FREE TRAINING \u00b7 COMING SOON",
    TITLE: "The free 6 day trading training.",
    SUB: "6 days, 6 videos, completely free. It isn't out yet, so register now to save your slot and you'll be the first to get it when it goes live.",
    // What each day covers, in order, e.g. ["Introduction to Forex", "Market Structure", ...] (leave empty to hide the list)
    DAYS: [],
    // Launch date shown on the page, e.g. "Monday 5 January 2027" (leave empty to hide)
    LAUNCH: "",
    // Slots people pick from, e.g. ["Monday 5 January, 7pm", "Tuesday 6 January, 7pm"]. Leave empty and they just register their place.
    SLOTS: [],
    // Most people per slot (0 = no limit)
    SPOTS_PER_SLOT: 0,
    // "Stay involved until it opens" box: Discord and Telegram buttons, shown on the page and after someone registers.
    // Put your invite links in. Leave one empty to hide that button (both empty hides the box).
    DISCORD_URL: "https://discord.gg/wtDFWpwQaZ",
    TELEGRAM_URL: "https://t.me/+8WXVAwkqbedkMDg8",
    STAY_TITLE: "Stay involved until it opens.",
    STAY_SUB: "Join the free community on Discord and Telegram and get updates on the training while you wait.",
    // Instagram button shown after someone registers (leave empty to hide)
    INSTAGRAM_URL: "https://www.instagram.com/samdouglas.1/"
  },
  // Only these logins see the Mech Model groups on the Trade Service page
  OWNER_EMAILS: ["samdouglas@sdtradingeducation.com"]
};
