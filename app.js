// ============================================================================
// ZYLOOP APP.JS — COMPLETE 1000% INSTAGRAM CLONE (FRONTEND + FIRESTORE + STORAGE)
// ============================================================================

// Paste your Firebase project config here to sync across all friends' phones:
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBHrgjY-eXYv59d8V_S8YX5JdWCu0X0dTM",
  authDomain: "zyloop-app.firebaseapp.com",
  projectId: "zyloop-app",
  storageBucket: "zyloop-app.firebasestorage.app",
  messagingSenderId: "26474166194",
  appId: "1:26474166194:web:72eb0c2ca9f24e4b7cd6ab",
  measurementId: "G-FFK24SYNBM"
};
let db = null;
let storage = null;
try {
  if (typeof firebase !== "undefined" && FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId) {
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    db = firebase.firestore();
    if (firebase.storage && FIREBASE_CONFIG.storageBucket) storage = firebase.storage();
  }
} catch (e) {}

// ============================================================================
// 1. CRISP INSTAGRAM SVG ICON LIBRARY
// ============================================================================
const SVG = {
  home: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1V9.5z"/></svg>`,
  homeFill: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5L2 10v11a1 1 0 0 0 1 1h6v-7h6v7h6a1 1 0 0 0 1-1V10L12 2.5z"/></svg>`,
  reels: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="3" x2="11" y2="9"/><line x1="15" y1="3" x2="17" y2="9"/><polygon points="10 12.5 15.5 15.5 10 18.5 10 12.5" fill="currentColor" stroke="none"/></svg>`,
  dm: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  search: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="11" cy="11" r="7.5"/><line x1="20.5" y1="20.5" x2="16.35" y2="16.35"/></svg>`,
  plusBox: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="5"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
  plusPlain: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  heart: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  heartFill: `<svg width="24" height="24" viewBox="0 0 24 24" fill="#ff3040" stroke="#ff3040" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  comment: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  bookmark: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
  bookmarkFill: `<svg width="24" height="24" viewBox="0 0 24 24" fill="#ffffff" stroke="#ffffff" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
  messenger: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><polyline points="8 12 11 9.5 13 12 16 9.5"/></svg>`,
  lock: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
  chevDown: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>`,
  threads: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/></svg>`,
  menu: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  grid: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  repost: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,
  tagged: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="17" rx="3"/><circle cx="12" cy="11" r="3"/><path d="M7 19c0-2.5 2.2-4 5-4s5 1.5 5 4"/></svg>`,
  addPerson: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>`,
  link: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7ab8ff" stroke-width="2.2" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  camera: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  cameraCircle: `<svg width="62" height="62" viewBox="0 0 64 64" fill="none" stroke="#f5f5f5" stroke-width="2"><circle cx="32" cy="32" r="30"/><path d="M23 25h3l2-3h8l2 3h3a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3V28a3 3 0 0 1 3-3z"/><circle cx="32" cy="34" r="5"/></svg>`,
  defaultAvatar: `<svg viewBox="0 0 84 84" width="100%" height="100%" fill="none"><rect width="84" height="84" fill="#1c2026"/><circle cx="42" cy="32" r="15" fill="#484f58"/><path d="M16 76c0-13.5 11.6-22 26-22s26 8.5 26 22" fill="#484f58"/></svg>`,
  back: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  verified: `<svg width="14" height="14" viewBox="0 0 24 24" fill="#0095f6"><path d="M12 2l2.9 2.1 3.5-.3 1.1 3.3 3.1 1.7-.8 3.4.8 3.4-3.1 1.7-1.1 3.3-3.5-.3L12 22l-2.9-2.1-3.5.3-1.1-3.3-3.1-1.7.8-3.4-.8-3.4 3.1-1.7 1.1-3.3 3.5.3L12 2zm-1.4 13.4l5.6-5.6-1.4-1.4-4.2 4.2-2.1-2.1-1.4 1.4 3.5 3.5z"/></svg>`
};

// ============================================================================
// 2. STATE & STORAGE ENGINE (LOCAL + FIRESTORE + CLOUD STORAGE)
// ============================================================================
const STATE = {
  user: localStorage.getItem("zyloop_session_user") || "",
  activeTab: "home", // home | reels | dm | search | profile
  feedFilter: "all", // all | following | favorites
  profileTab: "grid", // grid | reels | reposts | tagged
  showDiscover: false,
  searchQuery: "",
  activeChatPeer: null,
  replyingToText: "",
  users: JSON.parse(localStorage.getItem("zyloop_v10_users") || "[]"),
  posts: JSON.parse(localStorage.getItem("zyloop_v10_posts") || "[]"),
  stories: JSON.parse(localStorage.getItem("zyloop_v10_stories") || "[]"),
  chats: JSON.parse(localStorage.getItem("zyloop_v10_chats") || "{}"),
  notifs: JSON.parse(localStorage.getItem("zyloop_v10_notifs") || "[]")
};

function saveLocal() {
  try {
    localStorage.setItem("zyloop_v10_users", JSON.stringify(STATE.users));
    localStorage.setItem("zyloop_v10_posts", JSON.stringify(STATE.posts.slice(0, 80)));
    localStorage.setItem("zyloop_v10_stories", JSON.stringify(STATE.stories.slice(0, 40)));
    localStorage.setItem("zyloop_v10_chats", JSON.stringify(STATE.chats));
    localStorage.setItem("zyloop_v10_notifs", JSON.stringify(STATE.notifs.slice(0, 50)));
  } catch (e) {}
}

function getUserObj(handle) {
  const clean = (handle || STATE.user).replace(/^@/, "").toLowerCase();
  let u = STATE.users.find((x) => x.username.toLowerCase() === clean);
  if (!u) {
    u = {
      username: clean,
      name: "",
      bio: "",
      link: "",
      dp: "",
      note: "",
      isPrivate: false,
      verified: false,
      followers: [],
      following: [],
      closeFriends: [],
      blocked: [],
      muted: [],
      favorites: [],
      saved: [],
      archived: [],
      highlights: [],
      drafts: [],
      pinnedDms: [],
      nicknames: {},
      quickReplies: ["Bro free-aa irukkiya? 📞", "Edit link anuppu bro 🎬", "Semma mass-aa irukku 🔥"],
      hiddenWords: "spam,fake,hate",
      hideLikeCounts: false,
      accountType: "Creator"
    };
    STATE.users.push(u);
  }
  return u;
}

function syncUserToCloud(u) {
  saveLocal();
  if (db && u && u.username) {
    db.collection("zyloop_users").doc(u.username.toLowerCase()).set(u, { merge: true }).catch(() => {});
  }
}

function toast(msg) {
  let el = document.getElementById("igToast");
  if (!el) {
    el = document.createElement("div");
    el.id = "igToast";
    el.style.cssText = "position:fixed; bottom:70px; left:50%; transform:translateX(-50%); background:#262a30; color:#fff; padding:9px 16px; border-radius:20px; font-size:13px; z-index:9999; opacity:0; transition:opacity 0.2s; pointer-events:none; white-space:nowrap;";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.opacity = "1";
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.style.opacity = "0"; }, 2100);
}

// Image Compression + Firebase Storage / DataURL Dual Upload
function processAndUploadImage(file, maxDim = 1080) {
  return new Promise((resolve) => {
    const img = new Image();
    const objUrl = URL.createObjectURL(file);
    img.onload = async () => {
      let w = img.width, h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
        else { w = Math.round((w * maxDim) / h); h = maxDim; }
      }
      const c = document.createElement("canvas");
      c.width = w; c.height = h;
      c.getContext("2d").drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(objUrl);
      const dataUrl = c.toDataURL("image/jpeg", 0.8);

      if (storage) {
        try {
          const ref = storage.ref(`zyloop_media/${STATE.user}_${Date.now()}.jpg`);
          await ref.putString(dataUrl, "data_url");
          const dlUrl = await ref.getDownloadURL();
          return resolve(dlUrl);
        } catch (err) {}
      }
      resolve(dataUrl);
    };
    img.src = objUrl;
  });
}

// Start Real-Time Firestore Listeners
function initCloudSync() {
  if (!db) return;
  db.collection("zyloop_users").onSnapshot((snap) => {
    snap.forEach((doc) => {
      const d = doc.data();
      if (!d || !d.username) return;
      const idx = STATE.users.findIndex((x) => x.username.toLowerCase() === d.username.toLowerCase());
      if (idx === -1) STATE.users.push(d);
      else STATE.users[idx] = Object.assign({}, STATE.users[idx], d);
    });
    saveLocal();
    renderApp();
  }, () => {});

  db.collection("posts").orderBy("createdAt", "desc").limit(60).onSnapshot((snap) => {
    const cloudPosts = [];
    snap.forEach((doc) => cloudPosts.push(doc.data()));
    if (cloudPosts.length > 0) {
      STATE.posts = cloudPosts;
      saveLocal();
      renderApp();
    }
  }, () => {});

  db.collection("zyloop_stories").orderBy("createdAt", "desc").limit(30).onSnapshot((snap) => {
    const now = Date.now();
    const list = [];
    snap.forEach((doc) => {
      const s = doc.data();
      if (s && now - (s.createdAt || now) < 86400000) list.push(s);
    });
    if (list.length > 0) {
      STATE.stories = list;
      saveLocal();
      renderApp();
    }
  }, () => {});
}

// ============================================================================
// 3. AUTH SCREEN (LOGIN & CREATE NEW FRESH INSTAGRAM ACCOUNT)
// ============================================================================
function renderAuthScreen() {
  const shell = document.getElementById("appShell");
  shell.innerHTML = `
    <div style="min-height:100dvh; display:flex; flex-direction:column; justify-content:space-between; padding:32px 24px 24px; background:#0b0d10;">
      <div style="text-align:center; font-size:12px; color:#8b949e;">English (India) ⌄</div>

      <div style="width:100%; max-width:360px; margin:0 auto;">
             <div style="text-align:center; margin-bottom:28px;">
       <img src="logo.png" alt="ZYLOOP" style="width:92px; height:92px; border-radius:22px; object-fit:cover; margin:0 auto 14px; display:block; border:1.5px solid rgba(236,72,153,0.6); box-shadow:0 0 24px rgba(236,72,153,0.45);">
       <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif; font-size:32px; font-weight:900; letter-spacing:2px; background:linear-gradient(90deg,#a855f7,#ec4899,#f43f5e); -webkit-background-clip:text; -webkit-text-fill-color:transparent; filter:drop-shadow(0 0 12px rgba(236,72,153,0.5));">ZYLOOP</div>
     </div>
     
        <input id="authUserInp" type="text" placeholder="Username (e.g., jagadeeshe)" style="width:100%; background:#161b22; border:1px solid #30363d; border-radius:12px; padding:14px; color:#fff; font-size:15px; margin-bottom:12px; outline:none;">
        <input id="authPassInp" type="password" placeholder="Password" style="width:100%; background:#161b22; border:1px solid #30363d; border-radius:12px; padding:14px; color:#fff; font-size:15px; margin-bottom:16px; outline:none;">

        <button id="authLoginBtn" style="width:100%; padding:13px; border-radius:24px; border:none; background:#0095f6; color:#fff; font-size:15px; font-weight:700;">Log in</button>
      </div>

      <div style="width:100%; max-width:360px; margin:0 auto; text-align:center;">
        <button id="authCreateBtn" style="width:100%; padding:12px; border-radius:24px; border:1px solid #0095f6; background:transparent; color:#0095f6; font-size:14.5px; font-weight:600; margin-bottom:14px;">Create new account</button>
        <div style="font-size:12px; color:#8b949e; font-weight:600; letter-spacing:1px;">ZYLOOP STUDIO</div>
      </div>
    </div>
  `;

  const doAuth = (isNew) => {
    const raw = document.getElementById("authUserInp").value.trim().replace(/^@/, "").replace(/\s+/g, "_").toLowerCase();
    if (!raw) return toast("Enter a username");
    STATE.user = raw;
    localStorage.setItem("zyloop_session_user", raw);
    const u = getUserObj(raw);
    syncUserToCloud(u);
    if (isNew) STATE.activeTab = "profile";
    renderApp();
  };

  document.getElementById("authLoginBtn").onclick = () => doAuth(false);
  document.getElementById("authCreateBtn").onclick = () => doAuth(true);
}

// ============================================================================
// 4. HOME FEED SCREEN + STORIES BAR
// ============================================================================
function renderHomeTab(meObj) {
  const activeStories = STATE.stories.filter((s) => Date.now() - (s.createdAt || 0) < 86400000);
  const myStories = activeStories.filter((s) => s.username === meObj.username);
  const otherStoryUsers = Array.from(new Set(activeStories.filter((s) => s.username !== meObj.username).map((s) => s.username)));

  let feedPosts = STATE.posts.filter((p) => {
    if ((meObj.blocked || []).includes(p.username) || (meObj.muted || []).includes(p.username)) return false;
    if ((meObj.archived || []).includes(p.id)) return false;
    if (p.closeFriendsOnly && p.username !== meObj.username) {
      const author = getUserObj(p.username);
      if (!(author.closeFriends || []).includes(meObj.username)) return false;
    }
    if (STATE.feedFilter === "following") return (meObj.following || []).includes(p.username) || p.username === meObj.username;
    if (STATE.feedFilter === "favorites") return (meObj.favorites || []).includes(p.username);
    return true;
  });

  const avatarImg = (u, size = 34) => u.dp
    ? `<img src="${u.dp}" style="width:${size}px; height:${size}px; border-radius:50%; object-fit:cover; display:block;">`
    : `<div style="width:${size}px; height:${size}px; border-radius:50%; overflow:hidden;">${SVG.defaultAvatar}</div>`;

  return `
    <!-- Home Top Bar -->
    <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 14px; border-bottom:1px solid #16191f; position:sticky; top:0; background:#0b0d10; z-index:40;">
         <div id="homeLogoMenuBtn" style="display:flex; align-items:center; gap:8px; cursor:pointer;">
     <img src="logo.png" alt="Z" style="width:28px; height:28px; border-radius:8px; object-fit:cover; border:1px solid rgba(236,72,153,0.5);">
     <span style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif; font-size:21px; font-weight:900; letter-spacing:1.2px; background:linear-gradient(90deg,#a855f7,#ec4899,#f43f5e); -webkit-background-clip:text; -webkit-text-fill-color:transparent;">ZYLOOP</span>
     <span style="font-size:13px; color:#fff;">▾</span>
   </div>
   
      <div style="display:flex; align-items:center; gap:18px;">
        <button id="homeTopCreateBtn" style="background:transparent; border:none; color:#fff; display:flex;">${SVG.plusBox}</button>
        <button id="homeTopNotifBtn" style="position:relative; background:transparent; border:none; color:#fff; display:flex;">
          ${SVG.heart}
          ${STATE.notifs.length > 0 ? `<span style="position:absolute; top:1px; right:0; width:8px; height:8px; border-radius:50%; background:#ff3040; border:1.5px solid #0b0d10;"></span>` : ""}
        </button>
        <button id="homeTopDmBtn" style="position:relative; background:transparent; border:none; color:#fff; display:flex;">
          ${SVG.messenger}
        </button>
      </div>
    </div>

      <!-- Stories Tray -->
    <div style="display:flex; gap:14px; overflow-x:auto; padding:12px 14px; border-bottom:1px solid #16191f;">
      <!-- Your Story -->
      <div id="yourStoryTile" style="flex:0 0 70px; display:flex; flex-direction:column; align-items:center; cursor:pointer;">
        <div style="position:relative;">
          <div class="${myStories.length > 0 ? "ig-ring" : "ig-ring-empty"}">
            <div style="border:2.5px solid #0b0d10; border-radius:50%;">${avatarImg(meObj, 60)}</div>
          </div>
          ${myStories.length === 0 ? `<div style="position:absolute; bottom:1px; right:1px; width:22px; height:22px; border-radius:50%; background:#0095f6; color:#fff; border:2.5px solid #0b0d10; font-size:15px; font-weight:800; display:flex; align-items:center; justify-content:center;">+</div>` : ""}
        </div>
        <span style="font-size:11.5px; color:#c9d1d9; margin-top:5px;">Your story</span>
      </div>

      ${otherStoryUsers.map((uname) => {
        const u = getUserObj(uname);
        const st = activeStories.find((s) => s.username === uname);
        return `
          <div data-view-story-user="${uname}" style="flex:0 0 70px; display:flex; flex-direction:column; align-items:center; cursor:pointer;">
            <div class="${st && st.closeFriendsOnly ? "ig-ring-cf" : "ig-ring"}">
              <div style="border:2.5px solid #0b0d10; border-radius:50%;">${avatarImg(u, 60)}</div>
            </div>
            <span style="font-size:11.5px; color:#f5f5f5; margin-top:5px; max-width:68px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${uname}</span>
          </div>
        `;
      }).join("")}
    </div>

    <!-- Feed Posts -->
    ${feedPosts.length === 0
      ? `<div style="text-align:center; padding:64px 24px;">
          <div style="margin-bottom:12px; display:flex; justify-content:center;">${SVG.cameraCircle}</div>
          <div style="font-size:19px; font-weight:700; margin-bottom:6px;">Welcome to ZYLOOP</div>
          <div style="font-size:13.5px; color:#8b949e; margin-bottom:16px;">Follow friends or share your first photo to light up your feed.</div>
          <button id="emptyFeedShareBtn" style="padding:10px 22px; border-radius:10px; border:none; background:#0095f6; color:#fff; font-weight:600; font-size:13.5px;">Share a photo</button>
        </div>`
      : feedPosts.map((p) => {
          const author = getUserObj(p.username);
          const isLiked = (p.likedBy || []).includes(meObj.username);
          const isSaved = (meObj.saved || []).includes(p.id);
          const likesCount = (p.likedBy || []).length;
          const comments = p.comments || [];

          return `
            <article class="ig-post-card" data-pid="${p.id}" style="border-bottom:1px solid #16191f; padding-bottom:12px;">
              <!-- Post Header -->
              <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 12px;">
                <div data-open-prof="${p.username}" style="display:flex; align-items:center; gap:10px; cursor:pointer;">
                  <div class="ig-ring" style="padding:1.8px;">
                    <div style="border:1.5px solid #0b0d10; border-radius:50%;">${avatarImg(author, 32)}</div>
                  </div>
                  <div>
                    <div style="display:flex; align-items:center; gap:4px; font-size:13.5px; font-weight:600; color:#fff;">
                      <span>${p.username}</span>
                      ${author.verified ? SVG.verified : ""}
                      ${p.closeFriendsOnly ? `<span style="background:#14532d; color:#4ade80; font-size:10px; padding:1px 6px; border-radius:8px; margin-left:4px;">💚 Close Friends</span>` : ""}
                    </div>
                    ${p.location ? `<div style="font-size:11px; color:#c9d1d9;">${p.location}</div>` : ""}
                  </div>
                </div>
                <button data-post-menu="${p.id}" style="background:transparent; border:none; color:#fff; font-size:18px; padding:4px 6px;">•••</button>
              </div>

              <!-- Post Image (Double-tap heart + Pinch-to-zoom) -->
              ${p.image ? `
                <div class="ig-media-box" data-dbl-like="${p.id}" style="position:relative; width:100%; background:#12151a; overflow:hidden;">
                  <img class="${p.filter || ""}" src="${p.image}" loading="lazy" style="width:100%; max-height:520px; object-fit:cover; display:block;">
                  ${p.audio ? `<div data-open-audio="${p.audio}" style="position:absolute; bottom:10px; left:10px; background:rgba(0,0,0,0.68); padding:4px 10px; border-radius:14px; font-size:11px; color:#fff; cursor:pointer;">🎵 ${p.audio}</div>` : ""}
                </div>
              ` : ""}

              <!-- Action Row -->
              <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 12px 6px;">
                <div style="display:flex; align-items:center; gap:16px;">
                  <button data-like-btn="${p.id}" style="background:transparent; border:none; color:${isLiked ? "#ff3040" : "#fff"}; display:flex;">${isLiked ? SVG.heartFill : SVG.heart}</button>
                  <button data-cmt-btn="${p.id}" style="background:transparent; border:none; color:#fff; display:flex;">${SVG.comment}</button>
                  <button data-share-btn="${p.id}" style="background:transparent; border:none; color:#fff; display:flex;">${SVG.dm}</button>
                </div>
                <button data-save-btn="${p.id}" style="background:transparent; border:none; color:#fff; display:flex;">${isSaved ? SVG.bookmarkFill : SVG.bookmark}</button>
              </div>

              <!-- Likes, Caption, Comments -->
              <div style="padding:0 12px;">
                ${!meObj.hideLikeCounts && likesCount > 0 ? `<div style="font-size:13.5px; font-weight:700; margin-bottom:4px;">${likesCount} ${likesCount === 1 ? "like" : "likes"}</div>` : ""}
                ${p.caption ? `<div style="font-size:13.5px; line-height:1.35; margin-bottom:4px;"><strong data-open-prof="${p.username}" style="cursor:pointer;">${p.username}</strong> ${p.caption}</div>` : ""}
                ${comments.length > 0 ? `<div data-cmt-btn="${p.id}" style="font-size:13px; color:#8b949e; margin-bottom:4px; cursor:pointer;">View all ${comments.length} comments</div>` : ""}

                <!-- Inline Comment Bar -->
                <div style="display:flex; align-items:center; gap:8px; margin-top:6px;">
                  ${avatarImg(meObj, 22)}
                  <input data-inline-cmt-inp="${p.id}" type="text" placeholder="Add a comment..." style="flex:1; background:transparent; border:none; color:#fff; font-size:12.5px; outline:none;">
                  <button data-inline-cmt-post="${p.id}" style="background:transparent; border:none; color:#0095f6; font-size:12.5px; font-weight:600;">Post</button>
                </div>
              </div>
            </article>
          `;
        }).join("")
    }
  `;
}

// ============================================================================
// 5. REELS VERTICAL FULLSCREEN PLAYER
// ============================================================================
function renderReelsTab(meObj) {
  const mediaPosts = STATE.posts.filter((p) => p.image);
  if (mediaPosts.length === 0) {
    return `
      <div style="height:calc(100dvh - 54px); display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:24px;">
        <div style="font-size:42px; margin-bottom:10px;">🎬</div>
        <div style="font-size:18px; font-weight:700; margin-bottom:6px;">No Reels yet</div>
        <div style="font-size:13px; color:#8b949e; margin-bottom:16px;">Create your first Reel with music & filters.</div>
        <button onclick="openCreateSheet('reel')" style="padding:10px 22px; border-radius:10px; border:none; background:#0095f6; color:#fff; font-weight:600;">Create Reel</button>
      </div>
    `;
  }

  return `
    <div style="height:calc(100dvh - 54px); overflow-y:scroll; scroll-snap-type:y mandatory; background:#000;">
      ${mediaPosts.map((p) => {
        const isLiked = (p.likedBy || []).includes(meObj.username);
        const isFol = (meObj.following || []).includes(p.username);
        return `
          <div data-dbl-like="${p.id}" style="height:calc(100dvh - 54px); scroll-snap-align:start; position:relative; display:flex; align-items:center; justify-content:center; background:#000;">
            <img class="${p.filter || ""}" src="${p.image}" style="width:100%; height:100%; object-fit:cover;">
            <div style="position:absolute; top:14px; left:16px; font-size:20px; font-weight:800; text-shadow:0 2px 8px rgba(0,0,0,0.7);">Reels</div>

            <!-- Right Vertical Actions -->
            <div style="position:absolute; right:12px; bottom:24px; display:flex; flex-direction:column; align-items:center; gap:18px;">
              <div style="text-align:center;">
                <button data-like-btn="${p.id}" style="background:transparent; border:none; color:${isLiked ? "#ff3040" : "#fff"};">${isLiked ? SVG.heartFill : SVG.heart}</button>
                <div style="font-size:12px; font-weight:600;">${(p.likedBy || []).length}</div>
              </div>
              <div style="text-align:center;">
                <button data-cmt-btn="${p.id}" style="background:transparent; border:none; color:#fff;">${SVG.comment}</button>
                <div style="font-size:12px; font-weight:600;">${(p.comments || []).length}</div>
              </div>
              <button data-share-btn="${p.id}" style="background:transparent; border:none; color:#fff;">${SVG.dm}</button>
            </div>

            <!-- Bottom Author & Audio -->
            <div style="position:absolute; left:14px; right:68px; bottom:20px; text-shadow:0 1px 6px rgba(0,0,0,0.8);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <strong data-open-prof="${p.username}" style="font-size:14.5px; cursor:pointer;">${p.username}</strong>
                ${p.username !== meObj.username ? `<button data-fol-user="${p.username}" style="background:transparent; border:1px solid #fff; color:#fff; padding:3px 10px; border-radius:7px; font-size:12px; font-weight:600;">${isFol ? "Following" : "Follow"}</button>` : ""}
              </div>
              <div style="font-size:13px; margin-bottom:8px;">${p.caption || ""}</div>
              <div data-open-audio="${p.audio || "Original Audio"}" style="display:inline-flex; align-items:center; gap:6px; background:rgba(0,0,0,0.55); padding:4px 10px; border-radius:14px; font-size:12px; cursor:pointer;">
                🎵 ${p.audio || `Original Audio · ${p.username}`}
              </div>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

// ============================================================================
// 6. DM INBOX (NOTES TRAY) & LIVE CHAT ROOM
// ============================================================================
function renderDmTab(meObj) {
  if (STATE.activeChatPeer) {
    const peerObj = getUserObj(STATE.activeChatPeer);
    const roomKey = [meObj.username, peerObj.username].sort().join("__");
    const msgs = STATE.chats[roomKey] || [];
    const nick = (meObj.nicknames || {})[peerObj.username] || peerObj.username;

    return `
      <div style="height:calc(100dvh - 54px); display:flex; flex-direction:column; background:#0b0d10;">
        <!-- Chat Header -->
        <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 14px; border-bottom:1px solid #1c2026;">
          <div style="display:flex; align-items:center; gap:10px;">
            <button id="dmBackBtn" style="background:transparent; border:none; color:#fff; display:flex;">${SVG.back}</button>
            <div style="width:34px; height:34px; border-radius:50%; overflow:hidden;">${peerObj.dp ? `<img src="${peerObj.dp}" style="width:100%; height:100%; object-fit:cover;">` : SVG.defaultAvatar}</div>
            <div>
              <strong id="dmSetNickBtn" style="font-size:14.5px; display:block; cursor:pointer;">${nick}</strong>
              <span style="font-size:11px; color:#4ade80;">Active now</span>
            </div>
          </div>
          <button id="dmSharedMediaBtn" style="background:#1c2026; border:1px solid #2b303a; color:#fff; padding:5px 10px; border-radius:10px; font-size:11.5px; font-weight:600;">🖼️ Media</button>
        </div>

        <!-- Messages Feed -->
        <div id="dmMessagesScroll" style="flex:1; overflow-y:auto; padding:14px; display:flex; flex-direction:column; gap:8px;">
          ${msgs.length === 0
            ? `<div style="text-align:center; padding:36px 16px; color:#8b949e; font-size:13px;">Say hi to <strong>${peerObj.username}</strong> 👋</div>`
            : msgs.map((m, idx) => {
                const mine = m.from === meObj.username;
                return `
                  <div style="align-self:${mine ? "flex-end" : "flex-start"}; max-width:76%;">
                    ${m.replyTo ? `<div style="font-size:11px; color:#8b949e; margin-bottom:2px; padding-left:6px;">↩ ${m.replyTo}</div>` : ""}
                    <div data-msg-idx="${idx}" style="background:${mine ? "linear-gradient(135deg,#3797f0,#8b5cf6)" : "#1c2026"}; color:#fff; padding:9px 13px; border-radius:18px; font-size:14px; line-height:1.35; position:relative; cursor:pointer;">
                      ${m.silent ? `<div style="font-size:10px; opacity:0.8;">🔕 Sent silently</div>` : ""}
                      ${m.image ? `<img src="${m.image}" style="width:190px; border-radius:12px; display:block;">` : `<span>${m.text}</span>`}
                      ${m.reaction ? `<span style="position:absolute; bottom:-10px; right:8px; background:#262a30; border:1px solid #0b0d10; border-radius:10px; padding:1px 5px; font-size:12px;">${m.reaction}</span>` : ""}
                    </div>
                  </div>
                `;
              }).join("")
          }
        </div>

        ${STATE.replyingToText ? `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 14px; background:#161b22; font-size:12px; color:#8b949e;">
            <span>Replying to: ${STATE.replyingToText.slice(0, 34)}</span>
            <button id="cancelDmReplyBtn" style="background:transparent; border:none; color:#fff;">✕</button>
          </div>
        ` : ""}

        <!-- Bottom Composer -->
        <div style="padding:8px 12px; border-top:1px solid #1c2026; display:flex; align-items:center; gap:8px;">
          <button id="dmPhotoPickBtn" style="background:#0095f6; border:none; color:#fff; width:34px; height:34px; border-radius:50%; display:flex; align-items:center; justify-content:center;">${SVG.camera}</button>
          <button id="dmQrOpenBtn" style="background:#1c2026; border:none; color:#facc15; width:34px; height:34px; border-radius:50%; font-size:15px;">⚡</button>
          <input id="dmMsgInput" type="text" placeholder="Message..." style="flex:1; background:#1c2026; border:none; border-radius:20px; padding:10px 14px; color:#fff; font-size:14.5px; outline:none;">
          <button id="dmSendBtn" style="background:transparent; border:none; color:#0095f6; font-weight:700; font-size:14.5px; padding:0 6px;">Send</button>
        </div>
      </div>
    `;
  }

 // DM Inbox with Top Notes Tray
  const others = STATE.users.filter((u) => u.username !== meObj.username);
  const pinned = meObj.pinnedDms || [];
  others.sort((a, b) => (pinned.includes(b.username) ? 1 : 0) - (pinned.includes(a.username) ? 1 : 0));

  return `
    <div style="padding:12px 16px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid #16191f;">
      <strong style="font-size:19px;">${meObj.username} ⌄</strong>
      <button id="dmNewChatPromptBtn" style="background:transparent; border:none; color:#fff; font-size:20px;">✏️</button>
    </div>

    <!-- Search / AI Bar -->
    <div style="padding:10px 14px;">
      <input id="dmSearchFilterInp" type="text" placeholder="🔍 Ask ZYLOOP AI or Search" style="width:100%; background:#1c2026; border:none; border-radius:20px; padding:9px 14px; color:#fff; font-size:14px; outline:none;">
    </div>

    <!-- Horizontal Notes Tray -->
    <div style="display:flex; gap:14px; overflow-x:auto; padding:18px 14px 12px;">
      <div id="dmMyNoteBtn" style="flex:0 0 72px; display:flex; flex-direction:column; align-items:center; position:relative; cursor:pointer;">
        <div style="position:absolute; top:-16px; background:#262a30; color:${meObj.note ? "#fff" : "#8b949e"}; font-size:10.5px; padding:4px 8px; border-radius:12px; max-width:74px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${meObj.note || "Note..."}</div>
        <div style="width:60px; height:60px; border-radius:50%; overflow:hidden; border:1.5px solid #2b303a;">${meObj.dp ? `<img src="${meObj.dp}" style="width:100%; height:100%; object-fit:cover;">` : SVG.defaultAvatar}</div>
        <span style="font-size:11px; color:#8b949e; margin-top:5px;">Your note</span>
      </div>

      ${others.filter((u) => u.note).map((u) => `
        <div data-open-dm="${u.username}" style="flex:0 0 72px; display:flex; flex-direction:column; align-items:center; position:relative; cursor:pointer;">
          <div style="position:absolute; top:-16px; background:#262a30; color:#fff; font-size:10.5px; padding:4px 8px; border-radius:12px; max-width:74px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${u.note}</div>
          <div style="width:60px; height:60px; border-radius:50%; overflow:hidden; border:1.5px solid #2b303a;">${u.dp ? `<img src="${u.dp}" style="width:100%; height:100%; object-fit:cover;">` : SVG.defaultAvatar}</div>
          <span style="font-size:11px; color:#fff; margin-top:5px;">${u.username}</span>
        </div>
      `).join("")}
    </div>

    <div style="padding:6px 16px 8px; display:flex; justify-content:space-between;">
      <strong style="font-size:15px;">Messages</strong>
      <span style="font-size:13px; color:#0095f6; font-weight:600;">Requests</span>
    </div>

    <div id="dmThreadsContainer">
      ${others.length === 0
        ? `<div style="text-align:center; padding:42px 20px; color:#8b949e; font-size:13.5px;">Share your ZYLOOP link with friends to start chatting!</div>`
        : others.map((u) => {
            const roomKey = [meObj.username, u.username].sort().join("__");
            const msgs = STATE.chats[roomKey] || [];
            const last = msgs[msgs.length - 1];
            const isPin = pinned.includes(u.username);
            return `
              <div data-open-dm="${u.username}" style="display:flex; align-items:center; justify-content:space-between; padding:10px 16px; cursor:pointer;">
                <div style="display:flex; align-items:center; gap:12px;">
                  <div style="width:50px; height:50px; border-radius:50%; overflow:hidden;">${u.dp ? `<img src="${u.dp}" style="width:100%; height:100%; object-fit:cover;">` : SVG.defaultAvatar}</div>
                  <div>
                    <strong style="font-size:14.5px; display:block;">${isPin ? "📌 " : ""}${u.username}</strong>
                    <span style="font-size:12.5px; color:#8b949e;">${last ? (last.image ? "Sent a photo" : last.text.slice(0, 30)) : "Tap to chat"}</span>
                  </div>
                </div>
                <button data-pin-dm="${u.username}" style="background:transparent; border:none; color:#8b949e; font-size:15px; padding:6px;">${isPin ? "📌" : "📍"}</button>
              </div>
            `;
          }).join("")
      }
    </div>
  `;
}

// ============================================================================
// 7. SEARCH & EXPLORE ASYMMETRICAL MOSAIC GRID
// ============================================================================
function renderSearchTab(meObj) {
  const q = STATE.searchQuery.toLowerCase().trim();
  const matchedUsers = q
    ? STATE.users.filter((u) => u.username.toLowerCase().includes(q) || (u.name || "").toLowerCase().includes(q))
    : [];
  const mediaPosts = STATE.posts.filter((p) => p.image && (!q || (p.caption || "").toLowerCase().includes(q) || p.username.includes(q)));

  return `
    <div style="padding:10px 14px; position:sticky; top:0; background:#0b0d10; z-index:20;">
      <input id="exploreSearchInp" type="text" value="${STATE.searchQuery}" placeholder="🔍 Search accounts, tags, captions..." style="width:100%; background:#1c2026; border:none; border-radius:12px; padding:10px 14px; color:#fff; font-size:14.5px; outline:none;">
    </div>

    ${matchedUsers.length > 0 ? `
      <div style="padding:4px 14px 12px; border-bottom:1px solid #16191f;">
        ${matchedUsers.map((u) => `
          <div data-open-prof="${u.username}" style="display:flex; align-items:center; gap:10px; padding:8px 0; cursor:pointer;">
            <div style="width:42px; height:42px; border-radius:50%; overflow:hidden;">${u.dp ? `<img src="${u.dp}" style="width:100%; height:100%; object-fit:cover;">` : SVG.defaultAvatar}</div>
            <div>
              <strong style="font-size:14px; display:block;">${u.username}</strong>
              <span style="font-size:12px; color:#8b949e;">${u.name || u.bio || "ZYLOOP Creator"}</span>
            </div>
          </div>
        `).join("")}
      </div>
    ` : ""}

    ${mediaPosts.length === 0
      ? `<div style="text-align:center; padding:60px 20px; color:#8b949e; font-size:13.5px;">No explore posts yet.</div>`
      : `<div style="display:grid; grid-template-columns:repeat(3,1fr); grid-auto-rows:122px; gap:2px;">
          ${mediaPosts.map((p, i) => {
            const tall = (i % 6 === 2 || i % 6 === 3);
            return `
              <div data-peek-post="${p.id}" style="position:relative; ${tall ? "grid-row:span 2;" : ""} background:#15181e; overflow:hidden; cursor:pointer;">
                <img class="${p.filter || ""}" src="${p.image}" loading="lazy" style="width:100%; height:100%; object-fit:cover; display:block;">
                ${tall ? `<span style="position:absolute; top:7px; right:7px; font-size:13px; text-shadow:0 1px 4px #000;">🎬</span>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      `
    }
  `;
}

// ============================================================================
// 8. 1:1 EXACT INSTAGRAM PROFILE TAB (NEW USER READY)
// ============================================================================
function renderProfileTab(meObj) {
  const myPosts = STATE.posts.filter((p) => p.username === meObj.username && !(meObj.archived || []).includes(p.id));
  const mediaPosts = myPosts.filter((p) => p.image);
  const completedSteps = (meObj.dp ? 1 : 0) + (meObj.bio ? 1 : 0) + ((meObj.following || []).length > 0 ? 1 : 0);

  return `
    <!-- Top Bar -->
    <div style="display:flex; align-items:center; justify-content:space-between; padding:12px 16px 8px; position:sticky; top:0; background:#0b0d10; z-index:20;">
      <button onclick="openCreateSheet('post')" style="background:transparent; border:none; color:#fff; display:flex;">${SVG.plusPlain}</button>
      <div id="profSwitchAccBtn" style="display:flex; align-items:center; gap:5px; cursor:pointer;">
        ${meObj.isPrivate ? SVG.lock : ""}
        <strong style="font-size:18px; font-weight:700;">${meObj.username}</strong>
        ${meObj.verified ? SVG.verified : ""}
        ${SVG.chevDown}
      </div>
      <div style="display:flex; align-items:center; gap:16px;">
        <button onclick="toast('Threads view @')" style="background:transparent; border:none; color:#fff; display:flex;">${SVG.threads}</button>
        <button id="openMasterSettingsBtn" style="background:transparent; border:none; color:#fff; padding:4px; display:flex;">${SVG.menu}</button>
      </div>
    </div>

    <!-- DP + Note Bubble + Real Stats -->
    <div style="display:flex; align-items:center; padding:18px 16px 8px; gap:18px;">
      <div style="position:relative; width:84px; height:84px; flex-shrink:0;">
        <div id="profNoteTapBtn" style="position:absolute; top:-20px; left:50%; transform:translateX(-50%); background:#262a30; color:${meObj.note ? "#fff" : "#8b949e"}; font-size:10.5px; padding:5px 9px; border-radius:14px; min-width:56px; max-width:88px; text-align:center; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; cursor:pointer; z-index:5;">
          ${meObj.note || "Note..."}
        </div>
        <div id="profDpChangeBtn" style="width:84px; height:84px; border-radius:50%; overflow:hidden; border:1.5px solid #262a30; cursor:pointer;">
          ${meObj.dp ? `<img src="${meObj.dp}" style="width:100%; height:100%; object-fit:cover;">` : SVG.defaultAvatar}
        </div>
        <div id="profDpPlusBtn" style="position:absolute; bottom:0; right:0; width:24px; height:24px; border-radius:50%; background:#fff; color:#0b0d10; border:2.5px solid #0b0d10; display:flex; align-items:center; justify-content:center; font-size:16px; font-weight:800; cursor:pointer;">+</div>
      </div>

      <div style="flex:1;">
        ${meObj.name ? `<div style="font-size:14px; font-weight:600; margin-bottom:8px;">${meObj.name}</div>` : ""}
        <div style="display:flex; justify-content:space-between; max-width:225px;">
          <div><div style="font-size:16px; font-weight:700;">${myPosts.length}</div><div style="font-size:12.5px; color:#c9d1d9;">posts</div></div>
          <div id="openFollowersListBtn" style="cursor:pointer;"><div style="font-size:16px; font-weight:700;">${(meObj.followers || []).length}</div><div style="font-size:12.5px; color:#c9d1d9;">followers</div></div>
          <div id="openFollowingListBtn" style="cursor:pointer;"><div style="font-size:16px; font-weight:700;">${(meObj.following || []).length}</div><div style="font-size:12.5px; color:#c9d1d9;">following</div></div>
        </div>
      </div>
    </div>

    ${(meObj.bio || meObj.link) ? `
      <div style="padding:2px 16px 10px;">
        ${meObj.bio ? `<div style="font-size:13px; margin-bottom:4px;">${meObj.bio}</div>` : ""}
        ${meObj.link ? `<a href="${meObj.link.startsWith("http") ? meObj.link : "https://" + meObj.link}" target="_blank" style="display:inline-flex; align-items:center; gap:5px; color:#7ab8ff; font-size:13px; text-decoration:none;">${SVG.link}<span>${meObj.link}</span></a>` : ""}
      </div>
    ` : `<div style="height:6px;"></div>`}

    <!-- Action Buttons -->
    <div style="display:grid; grid-template-columns:1fr 1fr 36px; gap:6px; padding:0 16px 12px;">
      <button id="profEditOpenBtn" style="padding:7px 0; border-radius:8px; border:none; background:#22262c; color:#fff; font-size:13px; font-weight:600;">Edit profile</button>
      <button id="profShareLinkBtn" style="padding:7px 0; border-radius:8px; border:none; background:#22262c; color:#fff; font-size:13px; font-weight:600;">Share profile</button>
      <button id="profToggleDiscBtn" style="border-radius:8px; border:none; background:#22262c; color:#fff; display:flex; align-items:center; justify-content:center;">${SVG.addPerson}</button>
    </div>

    ${STATE.showDiscover ? `
      <div style="padding:0 0 14px 16px;">
        <div style="font-size:12.5px; font-weight:700; margin-bottom:8px;">Discover people</div>
        <div style="display:flex; gap:8px; overflow-x:auto; padding-right:16px;">
          ${STATE.users.filter((u) => u.username !== meObj.username).map((u) => {
            const isFol = (meObj.following || []).includes(u.username);
            return `
              <div style="flex:0 0 130px; background:#12151a; border:1px solid #22262c; border-radius:10px; padding:12px 10px; text-align:center;">
                <div style="width:48px; height:48px; border-radius:50%; overflow:hidden; margin:0 auto 6px;">${u.dp ? `<img src="${u.dp}" style="width:100%; height:100%; object-fit:cover;">` : SVG.defaultAvatar}</div>
                <strong style="font-size:12.5px; display:block;">${u.username}</strong>
                <span style="font-size:10.5px; color:#8b949e; display:block; margin:2px 0 8px;">Suggested</span>
                <button data-fol-user="${u.username}" style="width:100%; padding:6px 0; border-radius:7px; border:none; background:${isFol ? "#22262c" : "#0095f6"}; color:#fff; font-size:12px; font-weight:600;">${isFol ? "Following" : "Follow"}</button>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    ` : ""}

    <!-- Story Highlights -->
    <div style="display:flex; gap:14px; overflow-x:auto; padding:2px 16px 14px;">
      <div id="profAddHighlightBtn" style="flex:0 0 64px; display:flex; flex-direction:column; align-items:center; cursor:pointer;">
        <div style="width:62px; height:62px; border-radius:50%; border:1.5px solid #30363d; display:flex; align-items:center; justify-content:center; font-size:24px; font-weight:300;">+</div>
        <span style="font-size:11.5px; margin-top:5px;">New</span>
      </div>
      ${(meObj.highlights || []).map((h) => `
        <div style="flex:0 0 64px; display:flex; flex-direction:column; align-items:center;">
          <div style="width:62px; height:62px; border-radius:50%; padding:2px; border:1.5px solid #30363d; overflow:hidden;">
            <img src="${h.image}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">
          </div>
          <span style="font-size:12px; margin-top:5px;">${h.title}</span>
        </div>
      `).join("")}
    </div>

    <!-- 4-Tab Bar -->
    <div style="display:grid; grid-template-columns:repeat(4,1fr); border-bottom:1px solid #1e2229;">
      ${[
        { k: "grid", s: SVG.grid },
        { k: "reels", s: SVG.reels },
        { k: "reposts", s: SVG.repost },
        { k: "tagged", s: SVG.tagged }
      ].map((t) => `
        <button data-ptab="${t.k}" style="padding:10px 0; background:transparent; border:none; border-bottom:2px solid ${STATE.profileTab === t.k ? "#fff" : "transparent"}; color:${STATE.profileTab === t.k ? "#fff" : "#7d8590"}; display:flex; justify-content:center;">${t.s}</button>
      `).join("")}
    </div>

    <!-- Grid or Fresh Instagram Empty State -->
    ${mediaPosts.length === 0
      ? `<div style="text-align:center; padding:38px 24px 16px;">
          <div style="margin-bottom:12px; display:flex; justify-content:center;">${SVG.cameraCircle}</div>
          <div style="font-size:20px; font-weight:700; margin-bottom:6px;">Share photos</div>
          <div style="font-size:13px; color:#8b949e; max-width:250px; margin:0 auto 14px;">When you share photos, they will appear on your profile.</div>
          <button onclick="openCreateSheet('post')" style="background:transparent; border:none; color:#0095f6; font-size:13.5px; font-weight:600;">Share your first photo</button>
        </div>
        ${completedSteps < 3 ? `
          <div style="padding:16px 0 8px 16px; border-top:1px solid #1e2229; margin-top:12px;">
            <div style="font-size:15px; font-weight:700;">Complete your profile</div>
            <div style="font-size:12px; color:#8b949e; margin:2px 0 12px;"><span style="color:#4ade80; font-weight:600;">${completedSteps} of 3</span> complete</div>
            <div style="display:flex; gap:10px; overflow-x:auto; padding-right:16px;">
              ${!meObj.dp ? `<div style="flex:0 0 154px; background:#12151a; border:1px solid #22262c; border-radius:12px; padding:14px 12px; text-align:center;"><div style="font-size:22px; margin-bottom:6px;">📷</div><strong style="font-size:13px; display:block;">Add profile photo</strong><button onclick="document.getElementById('profDpChangeBtn').click()" style="margin-top:10px; width:100%; padding:7px 0; border-radius:8px; border:none; background:#0095f6; color:#fff; font-size:12.5px; font-weight:600;">Add photo</button></div>` : ""}
              ${!meObj.bio ? `<div style="flex:0 0 154px; background:#12151a; border:1px solid #22262c; border-radius:12px; padding:14px 12px; text-align:center;"><div style="font-size:22px; margin-bottom:6px;">✍️</div><strong style="font-size:13px; display:block;">Add bio</strong><button onclick="document.getElementById('profEditOpenBtn').click()" style="margin-top:10px; width:100%; padding:7px 0; border-radius:8px; border:none; background:#0095f6; color:#fff; font-size:12.5px; font-weight:600;">Add bio</button></div>` : ""}
              ${(meObj.following || []).length === 0 ? `<div style="flex:0 0 154px; background:#12151a; border:1px solid #22262c; border-radius:12px; padding:14px 12px; text-align:center;"><div style="font-size:22px; margin-bottom:6px;">👥</div><strong style="font-size:13px; display:block;">Find people</strong><button onclick="document.getElementById('profToggleDiscBtn').click()" style="margin-top:10px; width:100%; padding:7px 0; border-radius:8px; border:none; background:#0095f6; color:#fff; font-size:12.5px; font-weight:600;">Find people</button></div>` : ""}
            </div>
          </div>
        ` : ""}`
      : `<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:2px;">
          ${mediaPosts.map((p) => `<div data-peek-post="${p.id}" style="aspect-ratio:3/4; background:#15181e;"><img class="${p.filter || ""}" src="${p.image}" style="width:100%; height:100%; object-fit:cover; display:block;"></div>`).join("")}
        </div>`
    }
  `;
}

// ============================================================================
// 9. CREATE SHEET (POST / REEL / STORY / LIVE) + STORY VIEWER + SETTINGS
// ============================================================================
window.openCreateSheet = function (defaultMode = "post") {
  const sheet = document.createElement("div");
  sheet.className = "bottom-sheet-wrap";
  sheet.onclick = (e) => { if (e.target === sheet) sheet.remove(); };
  sheet.innerHTML = `
    <div class="bottom-sheet-box">
      <div style="width:36px; height:4px; background:#484f58; border-radius:4px; margin:0 auto 10px;"></div>
      <div style="text-align:center; font-size:15px; font-weight:700; padding-bottom:10px; border-bottom:1px solid #2b303a;">Create</div>
      <div id="csPostOpt" style="padding:14px 18px; border-bottom:1px solid #262a33; font-size:15px; cursor:pointer;">⊞ Post / Reel</div>
      <div id="csStoryOpt" style="padding:14px 18px; border-bottom:1px solid #262a33; font-size:15px; cursor:pointer;">⭕ Story (Loop)</div>
      <div id="csLiveOpt" style="padding:14px 18px; font-size:15px; cursor:pointer;">📡 Go Live</div>
    </div>
  `;
  document.body.appendChild(sheet);

  document.getElementById("csPostOpt").onclick = () => {
    sheet.remove();
    openPostComposer(defaultMode);
  };
  document.getElementById("csStoryOpt").onclick = () => {
    sheet.remove();
    openStoryComposer();
  };
  document.getElementById("csLiveOpt").onclick = () => {
    sheet.remove();
    toast("You are Live! 🔴");
  };
};

function openPostComposer(mode) {
  const meObj = getUserObj(STATE.user);
  let selectedImg = "";
  let selectedFilter = "";
  let cfOnly = false;

  const page = document.createElement("div");
  page.className = "slide-page";
  page.innerHTML = `
    <div style="display:flex; align-items:center; justify-content:space-between; padding:14px 16px; border-bottom:1px solid #1c2026;">
       <button id="pcCloseBtn" style="background:transparent; border:none; color:#fff; font-size:20px;">✕</button>
      <strong style="font-size:16px;">New ${mode === "reel" ? "Reel" : "Post"}</strong>
      <button id="pcShareBtn" style="background:transparent; border:none; color:#0095f6; font-size:16px; font-weight:700;">Share</button>
    </div>

    <div style="padding:16px;">
      <div id="pcPickBox" style="width:100%; aspect-ratio:1/1; background:#161b22; border:1px dashed #30363d; border-radius:12px; display:flex; flex-direction:column; align-items:center; justify-content:center; overflow:hidden; cursor:pointer; margin-bottom:12px;">
        <span style="font-size:32px;">📷</span>
        <span style="font-size:13px; color:#8b949e; margin-top:6px;">Tap to select photo</span>
      </div>
      <input id="pcFileInp" type="file" accept="image/*" style="display:none;">

      <!-- Filter Strip -->
      <div style="display:flex; gap:8px; overflow-x:auto; padding-bottom:12px;">
        ${[
          { n: "Normal", c: "" },
          { n: "Clarendon", c: "flt-clarendon" },
          { n: "Juno", c: "flt-juno" },
          { n: "Lark", c: "flt-lark" },
          { n: "Moon", c: "flt-moon" },
          { n: "Vivid", c: "flt-vivid" }
        ].map((f) => `<button data-flt="${f.c}" style="padding:6px 12px; border-radius:14px; border:1px solid #30363d; background:#161b22; color:#fff; font-size:12px;">${f.n}</button>`).join("")}
      </div>

      <textarea id="pcCapInp" rows="3" placeholder="Write a caption..." style="width:100%; background:#161b22; border:1px solid #30363d; border-radius:10px; padding:10px; color:#fff; font-size:14.5px; margin-bottom:10px;"></textarea>
      <input id="pcLocInp" type="text" placeholder="📍 Add location" style="width:100%; background:#161b22; border:1px solid #30363d; border-radius:10px; padding:10px; color:#fff; font-size:14px; margin-bottom:10px;">
      <input id="pcAudInp" type="text" placeholder="🎵 Add music / audio name" style="width:100%; background:#161b22; border:1px solid #30363d; border-radius:10px; padding:10px; color:#fff; font-size:14px; margin-bottom:12px;">
      <button id="pcCfToggle" style="width:100%; padding:10px; border-radius:10px; border:1px solid #30363d; background:#161b22; color:#fff; font-size:13px; font-weight:600;">🌐 Audience: Everyone</button>
    </div>
  `;
  document.body.appendChild(page);

  document.getElementById("pcCloseBtn").onclick = () => page.remove();
  document.getElementById("pcPickBox").onclick = () => document.getElementById("pcFileInp").click();
  document.getElementById("pcFileInp").onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    toast("Optimizing HD photo...");
    selectedImg = await processAndUploadImage(f, 1080);
    document.getElementById("pcPickBox").innerHTML = `<img id="pcPrevImg" class="${selectedFilter}" src="${selectedImg}" style="width:100%; height:100%; object-fit:cover;">`;
  };

  page.querySelectorAll("[data-flt]").forEach((b) => {
    b.onclick = () => {
      selectedFilter = b.getAttribute("data-flt");
      const imgEl = document.getElementById("pcPrevImg");
      if (imgEl) imgEl.className = selectedFilter;
    };
  });

  document.getElementById("pcCfToggle").onclick = function () {
    cfOnly = !cfOnly;
    this.textContent = cfOnly ? "💚 Audience: Close Friends Only" : "🌐 Audience: Everyone";
    this.style.borderColor = cfOnly ? "#22c55e" : "#30363d";
  };

  document.getElementById("pcShareBtn").onclick = () => {
    const cap = document.getElementById("pcCapInp").value.trim();
    if (!selectedImg && !cap) return toast("Select a photo or write a caption");
    const newPost = {
      id: Date.now(),
      username: meObj.username,
      image: selectedImg,
      filter: selectedFilter,
      caption: cap,
      location: document.getElementById("pcLocInp").value.trim(),
      audio: document.getElementById("pcAudInp").value.trim(),
      closeFriendsOnly: cfOnly,
      likedBy: [],
      comments: [],
      createdAt: Date.now()
    };
    STATE.posts.unshift(newPost);
    saveLocal();
    if (db) db.collection("posts").doc(String(newPost.id)).set(newPost).catch(() => {});
    page.remove();
    STATE.activeTab = "home";
    renderApp();
    toast("Shared to ZYLOOP ✨");
  };
}

function openStoryComposer() {
  const inp = document.createElement("input");
  inp.type = "file";
  inp.accept = "image/*";
  inp.onchange = async () => {
    const f = inp.files[0];
    if (!f) return;
    toast("Uploading Story...");
    const imgUrl = await processAndUploadImage(f, 1080);
    const qa = prompt("Optional Q&A sticker text (leave empty to skip):", "") || "";
    const storyObj = {
      id: Date.now(),
      username: STATE.user,
      image: imgUrl,
      qaPrompt: qa.trim(),
      createdAt: Date.now()
    };
    STATE.stories.unshift(storyObj);
    saveLocal();
    if (db) db.collection("zyloop_stories").doc(String(storyObj.id)).set(storyObj).catch(() => {});
    renderApp();
    toast("Added to your story ⭕");
  };
  inp.click();
}

function openStoryViewer(username) {
  const userStories = STATE.stories.filter((s) => s.username === username && Date.now() - (s.createdAt || 0) < 86400000);
  if (userStories.length === 0) return;
  let idx = 0;

  const modal = document.createElement("div");
  modal.style.cssText = "position:fixed; inset:0; background:#000; z-index:980; display:flex; flex-direction:column; justify-content:space-between; padding:12px;";
  document.body.appendChild(modal);

  const renderSlide = () => {
    const st = userStories[idx];
    modal.innerHTML = `
      <div>
        <div style="display:flex; gap:4px; margin-bottom:10px;">
          ${userStories.map((_, i) => `
            <div style="flex:1; height:2.5px; background:rgba(255,255,255,0.3); border-radius:4px; overflow:hidden;">
              <div style="height:100%; background:#fff; ${i < idx ? "width:100%;" : i === idx ? "animation:storyBarFill 5s linear forwards;" : "width:0%;"}"></div>
            </div>
          `).join("")}
        </div>
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <strong style="font-size:14px;">${st.username}</strong>
          <button id="closeSvBtn" style="background:transparent; border:none; color:#fff; font-size:22px;">✕</button>
        </div>
      </div>

      <div id="svTapArea" style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; position:relative; overflow:hidden;">
        <img src="${st.image}" style="max-width:100%; max-height:74dvh; border-radius:12px; object-fit:contain;">
        ${st.qaPrompt ? `<div style="background:#fff; color:#111; padding:10px 16px; border-radius:14px; font-weight:700; font-size:13.5px; margin-top:10px;">❓ ${st.qaPrompt}</div>` : ""}
      </div>

      <div style="display:flex; gap:10px; align-items:center;">
        <input id="svReplyInp" type="text" placeholder="Send message" style="flex:1; background:transparent; border:1px solid rgba(255,255,255,0.45); border-radius:22px; padding:10px 15px; color:#fff; font-size:14px; outline:none;">
        <button id="svSendReplyBtn" style="background:transparent; border:none; color:#fff;">${SVG.dm}</button>
      </div>
    `;

    document.getElementById("closeSvBtn").onclick = () => modal.remove();
    document.getElementById("svTapArea").onclick = (e) => {
      if (e.clientX < window.innerWidth * 0.32) {
        if (idx > 0) { idx--; renderSlide(); }
      } else {
        if (idx + 1 < userStories.length) { idx++; renderSlide(); }
        else modal.remove();
      }
    };
    document.getElementById("svSendReplyBtn").onclick = () => {
      const txt = document.getElementById("svReplyInp").value.trim();
      if (!txt) return;
      const room = [STATE.user, st.username].sort().join("__");
      if (!STATE.chats[room]) STATE.chats[room] = [];
      STATE.chats[room].push({ from: STATE.user, text: `Replied to story: ${txt}`, ts: Date.now() });
      saveLocal();
      modal.remove();
      toast("Reply sent to DM ✈️");
    };
  };
  renderSlide();
}

// ============================================================================
// 10. FULL SETTINGS & ACTIVITY SCREEN
// ============================================================================
function openMasterSettings() {
  const meObj = getUserObj(STATE.user);
  const page = document.createElement("div");
  page.className = "slide-page";

  const renderS = () => {
    page.innerHTML = `
      <div style="display:flex; align-items:center; gap:16px; padding:14px 16px; position:sticky; top:0; background:#0b0d10; border-bottom:1px solid #16191e; z-index:10;">
        <button id="msBackBtn" style="background:transparent; border:none; color:#fff; display:flex;">${SVG.back}</button>
        <strong style="font-size:18px;">Settings and activity</strong>
      </div>

      <div style="border-bottom:6px solid #13161b; padding:8px 0;">
        <div style="padding:8px 16px; font-size:12.5px; font-weight:700; color:#8b949e;">Who can see your content</div>
        <div id="msPrivacyRow" style="display:flex; justify-content:space-between; padding:13px 16px; cursor:pointer;">
          <span>🔒 Profile privacy</span>
          <span style="color:#8b949e;">${meObj.isPrivate ? "Private" : "Public"} ›</span>
        </div>
        <div id="msCfRow" style="display:flex; justify-content:space-between; padding:13px 16px; cursor:pointer;">
          <span>💚 Close Friends</span>
          <span style="color:#8b949e;">${(meObj.closeFriends || []).length} ›</span>
        </div>
        <div id="msBlockedRow" style="display:flex; justify-content:space-between; padding:13px 16px; cursor:pointer;">
          <span>🚫 Blocked</span>
          <span style="color:#8b949e;">${(meObj.blocked || []).length} ›</span>
        </div>
      </div>

      <div style="border-bottom:6px solid #13161b; padding:8px 0;">
        <div style="padding:8px 16px; font-size:12.5px; font-weight:700; color:#8b949e;">What you see & interactions</div>
        <div id="msLikeCountsRow" style="display:flex; justify-content:space-between; padding:13px 16px; cursor:pointer;">
          <span>💔 Hide like and share counts</span>
          <span style="color:#0095f6; font-weight:600;">${meObj.hideLikeCounts ? "ON" : "OFF"}</span>
        </div>
        <div id="msHiddenWordsRow" style="display:flex; justify-content:space-between; padding:13px 16px; cursor:pointer;">
          <span>Aa Hidden Words</span>
          <span style="color:#8b949e;">Edit ›</span>
        </div>
        <div id="msVerifyRow" style="display:flex; justify-content:space-between; padding:13px 16px; cursor:pointer;">
          <span>☑️ Request Verification</span>
          <span style="color:#8b949e;">${meObj.verified ? "Verified" : "Apply"} ›</span>
        </div>
      </div>

      <div style="padding:14px 16px 36px;">
        <div style="font-size:12.5px; font-weight:700; color:#8b949e; margin-bottom:12px;">Login</div>
        <div id="msAddAccBtn" style="font-size:15px; font-weight:600; color:#3897f0; padding:10px 0; cursor:pointer;">Add profile</div>
        <div id="msLogoutBtn" style="font-size:15px; font-weight:600; color:#f85149; padding:10px 0; cursor:pointer;">Log out</div>
      </div>
    `;

    document.getElementById("msBackBtn").onclick = () => { page.remove(); renderApp(); };
    document.getElementById("msPrivacyRow").onclick = () => {
      meObj.isPrivate = !meObj.isPrivate;
      syncUserToCloud(meObj);
      renderS();
      toast(`Account is now ${meObj.isPrivate ? "Private 🔒" : "Public 🌐"}`);
    };
    document.getElementById("msCfRow").onclick = () => {
      const h = prompt("Add/Remove username in Close Friends:", "");
      if (!h) return;
      const clean = h.replace(/^@/, "").toLowerCase();
      if (meObj.closeFriends.includes(clean)) meObj.closeFriends = meObj.closeFriends.filter((x) => x !== clean);
      else meObj.closeFriends.push(clean);
      syncUserToCloud(meObj);
      renderS();
    };
    document.getElementById("msBlockedRow").onclick = () => {
      const h = prompt("Block/Unblock username:", "");
      if (!h) return;
      const clean = h.replace(/^@/, "").toLowerCase();
      if (meObj.blocked.includes(clean)) meObj.blocked = meObj.blocked.filter((x) => x !== clean);
      else meObj.blocked.push(clean);
      syncUserToCloud(meObj);
      renderS();
    };
    document.getElementById("msLikeCountsRow").onclick = () => {
      meObj.hideLikeCounts = !meObj.hideLikeCounts;
      syncUserToCloud(meObj);
      renderS();
    };
    document.getElementById("msHiddenWordsRow").onclick = () => {
      const next = prompt("Hidden words (comma separated):", meObj.hiddenWords);
      if (next !== null) { meObj.hiddenWords = next; syncUserToCloud(meObj); toast("Saved ✓"); }
    };
    document.getElementById("msVerifyRow").onclick = () => {
      meObj.verified = !meObj.verified;
      syncUserToCloud(meObj);
      renderS();
      toast(meObj.verified ? "Verified Badge Active ☑️" : "Badge removed");
    };
    document.getElementById("msAddAccBtn").onclick = () => {
      page.remove();
      STATE.user = "";
      renderAuthScreen();
    };
    document.getElementById("msLogoutBtn").onclick = () => {
      page.remove();
      localStorage.removeItem("zyloop_session_user");
      STATE.user = "";
      renderAuthScreen();
    };
  };

  document.body.appendChild(page);
  renderS();
}

// ============================================================================
// 11. MASTER RENDERER & ALL MICRO-TAP BINDINGS
// ============================================================================
function renderApp() {
  if (!STATE.user) {
    renderAuthScreen();
    return;
  }

  const meObj = getUserObj(STATE.user);
  const shell = document.getElementById("appShell");

  let bodyHtml = "";
  if (STATE.activeTab === "home") bodyHtml = renderHomeTab(meObj);
  else if (STATE.activeTab === "reels") bodyHtml = renderReelsTab(meObj);
  else if (STATE.activeTab === "dm") bodyHtml = renderDmTab(meObj);
  else if (STATE.activeTab === "search") bodyHtml = renderSearchTab(meObj);
  else if (STATE.activeTab === "profile") bodyHtml = renderProfileTab(meObj);

  shell.innerHTML = `
    <div style="padding-bottom:58px;">${bodyHtml}</div>

    <nav id="igBottomNav">
      <button data-nav="home" class="${STATE.activeTab === "home" ? "active" : ""}">${STATE.activeTab === "home" ? SVG.homeFill : SVG.home}</button>
      <button data-nav="reels" class="${STATE.activeTab === "reels" ? "active" : ""}">${SVG.reels}</button>
      <button data-nav="dm" class="${STATE.activeTab === "dm" ? "active" : ""}">${SVG.dm}</button>
      <button data-nav="search" class="${STATE.activeTab === "search" ? "active" : ""}">${SVG.search}</button>
      <button data-nav="profile" class="${STATE.activeTab === "profile" ? "active" : ""}">
        <div style="width:26px; height:26px; border-radius:50%; overflow:hidden; border:${STATE.activeTab === "profile" ? "2px solid #fff" : "1px solid #484f58"};">
          ${meObj.dp ? `<img src="${meObj.dp}" style="width:100%; height:100%; object-fit:cover;">` : SVG.defaultAvatar}
        </div>
      </button>
    </nav>
  `;

  // Bottom Nav Taps
  shell.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.onclick = () => {
      const target = btn.getAttribute("data-nav");
      if (STATE.activeTab === target && target === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      STATE.activeTab = target;
      if (target !== "dm") STATE.activeChatPeer = null;
      renderApp();
    };
  });

  // Home Header & Stories
  const logoBtn = document.getElementById("homeLogoMenuBtn");
  if (logoBtn) {
    logoBtn.onclick = () => {
      STATE.feedFilter = STATE.feedFilter === "all" ? "following" : "all";
      toast(STATE.feedFilter === "following" ? "Showing Following feed" : "Showing All posts");
      renderApp();
    };
  }
  const topCreate = document.getElementById("homeTopCreateBtn");
  if (topCreate) topCreate.onclick = () => openCreateSheet("post");
  const topDm = document.getElementById("homeTopDmBtn");
  if (topDm) topDm.onclick = () => { STATE.activeTab = "dm"; renderApp(); };
  const emptyShare = document.getElementById("emptyFeedShareBtn");
  if (emptyShare) emptyShare.onclick = () => openCreateSheet("post");

  const yourStory = document.getElementById("yourStoryTile");
  if (yourStory) {
    yourStory.onclick = () => {
      const mine = STATE.stories.filter((s) => s.username === meObj.username && Date.now() - (s.createdAt || 0) < 86400000);
      if (mine.length > 0) openStoryViewer(meObj.username);
      else openStoryComposer();
    };
  }
  shell.querySelectorAll("[data-view-story-user]").forEach((el) => {
    el.onclick = () => openStoryViewer(el.getAttribute("data-view-story-user"));
  });

  // Like, Double-Tap Heart, Comment, Save
  const togglePostLike = (pid, forceLike = false) => {
    const p = STATE.posts.find((x) => x.id === pid);
    if (!p) return;
    if (!Array.isArray(p.likedBy)) p.likedBy = [];
    const idx = p.likedBy.indexOf(meObj.username);
    if (idx === -1) p.likedBy.push(meObj.username);
    else if (!forceLike) p.likedBy.splice(idx, 1);
    saveLocal();
    if (db) db.collection("posts").doc(String(pid)).set({ likedBy: p.likedBy }, { merge: true }).catch(() => {});
    renderApp();
  };

  shell.querySelectorAll("[data-like-btn]").forEach((b) => {
    b.onclick = () => togglePostLike(Number(b.getAttribute("data-like-btn")), false);
  });

  shell.querySelectorAll("[data-dbl-like]").forEach((box) => {
    let lastTap = 0;
    box.onclick = () => {
      const now = Date.now();
      if (now - lastTap < 300) {
        if (navigator.vibrate) navigator.vibrate(18);
        togglePostLike(Number(box.getAttribute("data-dbl-like")), true);
      }
      lastTap = now;
    };
  });

  shell.querySelectorAll("[data-save-btn]").forEach((b) => {
    b.onclick = () => {
      const pid = Number(b.getAttribute("data-save-btn"));
      if (meObj.saved.includes(pid)) meObj.saved = meObj.saved.filter((x) => x !== pid);
      else meObj.saved.unshift(pid);
      syncUserToCloud(meObj);
      renderApp();
      toast(meObj.saved.includes(pid) ? "Saved" : "Removed from Saved");
    };
  });

  shell.querySelectorAll("[data-inline-cmt-post]").forEach((b) => {
    b.onclick = () => {
      const pid = Number(b.getAttribute("data-inline-cmt-post"));
      const inp = shell.querySelector(`[data-inline-cmt-inp="${pid}"]`);
      const txt = inp ? inp.value.trim() : "";
      if (!txt) return;
      const p = STATE.posts.find((x) => x.id === pid);
      if (!p) return;
      if (!Array.isArray(p.comments)) p.comments = [];
      p.comments.push({ username: meObj.username, text: txt, ts: Date.now() });
      saveLocal();
      if (db) db.collection("posts").doc(String(pid)).set({ comments: p.comments }, { merge: true }).catch(() => {});
      renderApp();
    };
  });

  // Follow / Unfollow
  shell.querySelectorAll("[data-fol-user]").forEach((b) => {
    b.onclick = () => {
      const target = b.getAttribute("data-fol-user");
      const targetObj = getUserObj(target);
      if (meObj.following.includes(target)) {
        meObj.following = meObj.following.filter((x) => x !== target);
        targetObj.followers = (targetObj.followers || []).filter((x) => x !== meObj.username);
      } else {
        meObj.following.push(target);
        if (!Array.isArray(targetObj.followers)) targetObj.followers = [];
        if (!targetObj.followers.includes(meObj.username)) targetObj.followers.push(meObj.username);
      }
      syncUserToCloud(meObj);
      syncUserToCloud(targetObj);
      renderApp();
    };
  });

  // DM Bindings
  shell.querySelectorAll("[data-open-dm]").forEach((row) => {
    row.onclick = () => { STATE.activeChatPeer = row.getAttribute("data-open-dm"); renderApp(); };
  });
  shell.querySelectorAll("[data-pin-dm]").forEach((b) => {
    b.onclick = (e) => {
      e.stopPropagation();
      const u = b.getAttribute("data-pin-dm");
      if (meObj.pinnedDms.includes(u)) meObj.pinnedDms = meObj.pinnedDms.filter((x) => x !== u);
      else meObj.pinnedDms.unshift(u);
      syncUserToCloud(meObj);
      renderApp();
    };
  });
  const dmNoteBtn = document.getElementById("dmMyNoteBtn");
  if (dmNoteBtn) {
    dmNoteBtn.onclick = () => {
      const next = prompt("Share a 24h Note:", meObj.note);
      if (next !== null) { meObj.note = next.trim().slice(0, 45); syncUserToCloud(meObj); renderApp(); }
    };
  }
  const dmBack = document.getElementById("dmBackBtn");
  if (dmBack) dmBack.onclick = () => { STATE.activeChatPeer = null; renderApp(); };
  const dmSend = document.getElementById("dmSendBtn");
  if (dmSend) {
    dmSend.onclick = () => {
      const inp = document.getElementById("dmMsgInput");
      const raw = inp ? inp.value.trim() : "";
      if (!raw || !STATE.activeChatPeer) return;
      const isSilent = raw.startsWith("@silent ");
      const cleanTxt = isSilent ? raw.replace("@silent ", "") : raw;
      const room = [meObj.username, STATE.activeChatPeer].sort().join("__");
      if (!STATE.chats[room]) STATE.chats[room] = [];
      STATE.chats[room].push({
        from: meObj.username,
        text: cleanTxt,
        silent: isSilent,
        replyTo: STATE.replyingToText,
        ts: Date.now()
      });
      STATE.replyingToText = "";
      saveLocal();
      renderApp();
    };
    }

// Search Input
  const expInp = document.getElementById("exploreSearchInp");
  if (expInp) {
    expInp.oninput = function () {
      STATE.searchQuery = this.value;
      renderApp();
      const refocused = document.getElementById("exploreSearchInp");
      if (refocused) { refocused.focus(); refocused.setSelectionRange(refocused.value.length, refocused.value.length); }
    };
  }

  // Profile Bindings
  const profNote = document.getElementById("profNoteTapBtn");
  if (profNote) {
    profNote.onclick = () => {
      const next = prompt("Share a thought (Note):", meObj.note);
      if (next !== null) { meObj.note = next.trim().slice(0, 45); syncUserToCloud(meObj); renderApp(); }
    };
  }
  const changeDp = () => {
    const inp = document.createElement("input");
    inp.type = "file"; inp.accept = "image/*";
    inp.onchange = async () => {
      if (!inp.files[0]) return;
      toast("Updating profile photo...");
      meObj.dp = await processAndUploadImage(inp.files[0], 320);
      syncUserToCloud(meObj);
      renderApp();
    };
    inp.click();
  };
  const dpTap = document.getElementById("profDpChangeBtn");
  if (dpTap) dpTap.onclick = changeDp;
  const dpPlus = document.getElementById("profDpPlusBtn");
  if (dpPlus) dpPlus.onclick = changeDp;

  const editBtn = document.getElementById("profEditOpenBtn");
  if (editBtn) {
    editBtn.onclick = () => {
      const n = prompt("Name:", meObj.name);
      if (n === null) return;
      const b = prompt("Bio:", meObj.bio);
      if (b === null) return;
      const l = prompt("Link (e.g., youtube.com/@CAPCUT_EFXX):", meObj.link);
      meObj.name = n.trim();
      meObj.bio = b.trim();
      if (l !== null) meObj.link = l.trim();
      syncUserToCloud(meObj);
      renderApp();
    };
  }
  const shareProfBtn = document.getElementById("profShareLinkBtn");
  if (shareProfBtn) {
    shareProfBtn.onclick = () => {
      const url = window.location.origin + window.location.pathname;
      if (navigator.share) navigator.share({ title: `${meObj.username} on ZYLOOP`, url }).catch(() => {});
      else toast("Link copied: " + url);
    };
  }
  const discBtn = document.getElementById("profToggleDiscBtn");
  if (discBtn) discBtn.onclick = () => { STATE.showDiscover = !STATE.showDiscover; renderApp(); };

  const burgerBtn = document.getElementById("openMasterSettingsBtn");
  if (burgerBtn) burgerBtn.onclick = openMasterSettings;

  shell.querySelectorAll("[data-ptab]").forEach((b) => {
    b.onclick = () => { STATE.profileTab = b.getAttribute("data-ptab"); renderApp(); };
  });
}

// Boot App Immediately
initCloudSync();
renderApp();
