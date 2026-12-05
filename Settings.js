// ZYLOOP SETTINGS.JS — 100% EXACT INSTAGRAM "SETTINGS AND ACTIVITY" + WORKING SUB-SCREENS
(function () {
  const ICONS = {
    back: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    chev: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7d8590" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
    saved: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    archive: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/><polyline points="12 7 12 12 15 14"/></svg>`,
    activity: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><polyline points="7 14 10 10 14 14 17 9"/></svg>`,
    bell: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    clock: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>`,
    tablet: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="5" y="2" width="14" height="20" rx="3"/></svg>`,
    plusDiamond: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="12 2 22 9 18 21 6 21 2 9 12 2"/><polygon points="12 8 13.2 10.8 16 12 13.2 13.2 12 16 10.8 13.2 8 12 10.8 10.8 12 8" fill="currentColor" stroke="none"/></svg>`,
    metaOne: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><polyline points="10 9 12 7 12 17"/></svg>`,
    lock: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
    starCircle: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><polygon points="12 7 13.5 10.2 17 10.6 14.4 13 15.1 16.5 12 14.8 8.9 16.5 9.6 13 7 10.6 10.5 10.2 12 7" fill="currentColor" stroke="none"/></svg>`,
    crosspost: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><line x1="17.5" y1="3" x2="17.5" y2="10"/><line x1="14" y1="6.5" x2="21" y2="6.5"/></svg>`,
    block: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><line x1="5.6" y1="5.6" x2="18.4" y2="18.4"/></svg>`,
    storyLoc: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><line x1="3" y1="3" x2="21" y2="21"/></svg>`,
    friendsFeed: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2 19c0-3 3.1-5 7-5s7 2 7 5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.8 0 5 1.5 5 4"/></svg>`,
    dm: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    at: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/></svg>`,
    comment: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    sharing: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,
    avatar: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="8"/><circle cx="9.5" cy="10.5" r="1" fill="currentColor"/><circle cx="14.5" cy="10.5" r="1" fill="currentColor"/><path d="M9 15c1 1.2 5 1.2 6 0"/></svg>`,
    restrict: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="8" r="4"/><path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6"/><line x1="3" y1="3" x2="21" y2="21"/></svg>`,
    limit: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><circle cx="12" cy="16" r="1" fill="currentColor"/></svg>`,
    aa: `<span style="font-size:17px; font-weight:700; width:22px; text-align:center; display:inline-block;">Aa</span>`,
    invite: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>`,
    star: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    mute: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><line x1="3" y1="3" x2="21" y2="21"/></svg>`,
    prefs: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="5" width="13" height="13" rx="3"/><polygon points="8 9 13 11.5 8 14 8 9" fill="currentColor" stroke="none"/><path d="M19 8v10a2 2 0 0 1-2 2H7"/></svg>`,
    heartOff: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/><line x1="3" y1="3" x2="21" y2="21"/></svg>`,
    download: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><line x1="12" y1="4" x2="12" y2="16"/><polyline points="7 11 12 16 17 11"/><line x1="5" y1="20" x2="19" y2="20"/></svg>`,
    access: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="8" r="1" fill="currentColor"/><line x1="8" y1="11" x2="16" y2="11"/><line x1="12" y1="11" x2="12" y2="16"/><polyline points="9.5 18 12 15.5 14.5 18"/></svg>`,
    lang: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="4" width="13" height="11" rx="2"/><path d="M16 9h3a2 2 0 0 1 2 2v8l-4-3h-5a2 2 0 0 1-2-2v-1"/></svg>`,
    signal: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="5" y1="18" x2="5" y2="15"/><line x1="9.5" y1="18" x2="9.5" y2="12"/><line x1="14" y1="18" x2="14" y2="9"/><line x1="18.5" y1="18" x2="18.5" y2="6"/></svg>`,
    webPerm: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2" y="4" width="15" height="11" rx="2"/><rect x="14" y="11" width="8" height="9" rx="1.5" fill="#0b0d10"/></svg>`,
    family: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3 10L12 3l9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10z"/><circle cx="10" cy="12" r="2"/><circle cx="15" cy="13" r="1.5"/></svg>`,
    insights: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><line x1="8" y1="16" x2="8" y2="12"/><line x1="12" y1="16" x2="12" y2="8"/><line x1="16" y1="16" x2="16" y2="10"/></svg>`,
    orders: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="3" width="16" height="18" rx="2.5"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="13" y2="12"/></svg>`,
    help: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><line x1="6" y1="6" x2="9" y2="9"/><line x1="15" y1="15" x2="18" y2="18"/><line x1="18" y1="6" x2="15" y2="9"/><line x1="9" y1="15" x2="6" y2="18"/></svg>`,
    shield: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><polygon points="12 8 13.1 10.3 15.6 10.6 13.8 12.4 14.2 14.9 12 13.7 9.8 14.9 10.2 12.4 8.4 10.6 10.9 10.3 12 8" fill="currentColor" stroke="none"/></svg>`,
    userStat: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6"/></svg>`,
    info: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16"/><circle cx="12" cy="8" r="1" fill="currentColor"/></svg>`,
    aiCircle: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/></svg>`,
    edits: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3"/><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><line x1="12" y1="3" x2="12" y2="21"/></svg>`,
    infinity: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z"/></svg>`
  };

  function getHandle() {
    if (typeof currentUser !== "undefined" && currentUser) return currentUser.replace(/^@/, "");
    return "jagadeeshe";
  }

  function getPrefs() {
    const key = `zyloopFullPrefs_${getHandle()}`;
    const defaults = {
      isPrivate: true,
      pauseAllNotifs: false,
      notifLikes: true,
      notifComments: true,
      notifDms: true,
      notifLive: true,
      dailyLimit: "Off",
      sleepMode: false,
      tabletMode: false,
      zyloopPlus: false,
      metaOne: false,
      crosspostReels: true,
      crosspostWhatsapp: false,
      storyReplies: "Everyone",
      saveStoryArchive: true,
      allowStoryShare: true,
      showLocationTags: true,
      friendsFeedActivity: true,
      msgRequests: true,
      readReceipts: true,
      activeStatus: true,
      allowTags: "Everyone",
      manualApproveTags: false,
      allowComments: "Everyone",
      allowPostToStory: true,
      avatarStickers: "People you follow",
      limitInteractions: false,
      hideOffensiveComments: true,
      sensitiveContent: "Standard",
      hideLikeCounts: false,
      permCamera: true,
      permPhotos: true,
      permMic: true,
      saveOriginalPhotos: false,
      autoCaptions: true,
      highContrast: false,
      reduceMotion: false,
      appLanguage: "English",
      autoTranslate: true,
      dataSaver: false,
      highQualityUpload: true,
      externalBrowser: false,
      teenSupervision: false,
      accountType: "Creator",
      payoutUpi: ""
    };
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "{}");
      return Object.assign({}, defaults, saved);
    } catch (e) {
      return defaults;
    }
  }

  function savePrefs(updated) {
    const key = `zyloopFullPrefs_${getHandle()}`;
    try {
      localStorage.setItem(key, JSON.stringify(updated));
    } catch (e) {}
    applyLiveAppEffects(updated);
  }

  function getList(prefix) {
    const full = "@" + getHandle();
    const fallback = prefix === "zyloopCloseFriends" ? '["@arjun","@priya"]' : "[]";
    try {
      return JSON.parse(localStorage.getItem(`${prefix}_${full}`) || fallback);
    } catch (e) {
      return [];
    }
  }

  function setList(prefix, arr) {
    const full = "@" + getHandle();
    try {
      localStorage.setItem(`${prefix}_${full}`, JSON.stringify(arr));
    } catch (e) {}
  }

  function toast(msg) {
    let t = document.getElementById("zyloopToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "zyloopToast";
      t.style.cssText = "position:fixed; bottom:74px; left:50%; transform:translateX(-50%); background:#262a30; color:#fff; padding:9px 16px; border-radius:20px; font-size:13px; z-index:10002; opacity:0; transition:opacity 0.25s ease; pointer-events:none; white-space:nowrap;";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = "1";
    clearTimeout(t._tm);
    t._tm = setTimeout(() => { t.style.opacity = "0"; }, 2000);
  }

  // APPLY ALL SETTINGS TO LIVE APP IMMEDIATELY
  function applyLiveAppEffects(p) {
    // 1) Profile lock icon (Private vs Public)
    const userDrop = document.getElementById("igProfUserDropdown");
    if (userDrop && userDrop.firstElementChild) {
      userDrop.firstElementChild.innerHTML = p.isPrivate
        ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`
        : `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/></svg>`;
    }

    // 2) Hide like counts across feed posts
    document.querySelectorAll(".ig-liked-by-row").forEach((el) => {
      el.style.display = p.hideLikeCounts ? "none" : "block";
    });

    // 3) Hide Muted & Blocked users from feed
    const blocked = getList("zyloopBlocked");
    const muted = getList("zyloopMuted");
    document.querySelectorAll(".post").forEach((card) => {
      const author = card.querySelector(".post-header strong")?.textContent.trim().split(" ")[0] || "";
      if (blocked.includes(author) || muted.includes(author)) {
        card.style.display = "none";
      }
    });

    // 4) High contrast / Tablet mode CSS
    let dynStyle = document.getElementById("zyloopDynamicSettingsCss");
    if (!dynStyle) {
      dynStyle = document.createElement("style");
      dynStyle.id = "zyloopDynamicSettingsCss";
      document.head.appendChild(dynStyle);
    }
    dynStyle.textContent = `
      ${p.highContrast ? "body, .app-container { filter: contrast(1.12) !important; }" : ""}
      ${p.reduceMotion ? "* { transition: none !important; animation: none !important; }" : ""}
      ${p.tabletMode ? ".app-container, #feed { max-width: 680px !important; margin: 0 auto !important; }" : ""}
    `;
  }

  // REUSABLE TOGGLE ROW BUILDER
  function toggleHtml(id, title, sub, checked) {
    return `
      <div style="display:flex; align-items:center; justify-content:space-between; padding:14px 16px; border-bottom:1px solid #181b20; gap:12px;">
        <div style="flex:1;">
          <div style="font-size:14.5px; color:#f5f5f5; font-weight:500;">${title}</div>
          ${sub ? `<div style="font-size:12px; color:#8b949e; margin-top:3px; line-height:1.35;">${sub}</div>` : ""}
        </div>
        <label style="position:relative; display:inline-block; width:46px; height:26px; flex-shrink:0; cursor:pointer;">
          <input type="checkbox" data-pref-key="${id}" ${checked ? "checked" : ""} style="opacity:0; width:0; height:0;">
          <span style="position:absolute; inset:0; background:${checked ? "#0095f6" : "#30363d"}; border-radius:26px; transition:0.2s;"></span>
          <span style="position:absolute; left:${checked ? "23px" : "3px"}; top:3px; width:20px; height:20px; background:#fff; border-radius:50%; transition:0.2s;"></span>
        </label>
      </div>
    `;
  }

  function radioGroupHtml(prefKey, heading, options, currentVal) {
    return `
      <div style="padding:12px 16px 6px; font-size:12.5px; font-weight:700; color:#8b949e;">${heading}</div>
      ${options.map((opt) => `
        <div data-radio-key="${prefKey}" data-radio-val="${opt}" style="display:flex; align-items:center; justify-content:space-between; padding:13px 16px; border-bottom:1px solid #181b20; cursor:pointer;">
          <span style="font-size:14.5px; color:#f5f5f5;">${opt}</span>
          <div style="width:20px; height:20px; border-radius:50%; border:2px solid ${currentVal === opt ? "#0095f6" : "#484f58"}; display:flex; align-items:center; justify-content:center;">
            ${currentVal === opt ? `<div style="width:10px; height:10px; border-radius:50%; background:#0095f6;"></div>` : ""}
          </div>
        </div>
      `).join("")}
    `;
  }

  // SUB-SCREEN MANAGER
  function openSubSettingScreen(title, buildBodyFn) {
    let sub = document.getElementById("zyloopSubSettingPage");
    if (!sub) {
      sub = document.createElement("div");
      sub.id = "zyloopSubSettingPage";
      sub.style.cssText = "position:fixed; inset:0; background:#0b0d10; z-index:10001; display:flex; flex-direction:column; overflow-y:auto;";
      document.body.appendChild(sub);
    }

    const renderSub = () => {
      const prefs = getPrefs();
      sub.innerHTML = `
        <div style="display:flex; align-items:center; gap:14px; padding:14px 16px; border-bottom:1px solid #1c2026; position:sticky; top:0; background:#0b0d10; z-index:5;">
          <button id="closeSubSettingBtn" style="background:transparent; border:none; color:#fff; padding:2px; display:flex; cursor:pointer;">${ICONS.back}</button>
          <strong style="font-size:17px; font-weight:700; color:#fff;">${title}</strong>
        </div>
        <div id="subSettingBodyContainer" style="padding-bottom:36px;">
          ${buildBodyFn(prefs)}
        </div>
      `;
      sub.style.display = "flex";

      document.getElementById("closeSubSettingBtn").onclick = () => {
        sub.style.display = "none";
        renderMasterSettingsPage();
      };

      // Bind live checkboxes
      sub.querySelectorAll("[data-pref-key]").forEach((chk) => {
        chk.onchange = () => {
          const latest = getPrefs();
          latest[chk.getAttribute("data-pref-key")] = chk.checked;
          savePrefs(latest);
          renderSub();
          toast("Setting saved ✓");
        };
      });

      // Bind live radio options
      sub.querySelectorAll("[data-radio-key]").forEach((row) => {
       row.onclick = () => {
          const latest = getPrefs();
          latest[row.getAttribute("data-radio-key")] = row.getAttribute("data-radio-val");
          savePrefs(latest);
          renderSub();
          toast("Updated ✓");
        };
      });

      if (typeof sub._afterRender === "function") sub._afterRender(sub, renderSub);
    };

    sub._afterRender = null;
    renderSub();
    return sub;
  }

  // USER LIST MANAGER FOR CLOSE FRIENDS / BLOCKED / RESTRICTED / FAVORITES / MUTED
  function openUserListManager(title, storagePrefix, emptyMsg, actionLabel, activeLabel) {
    const sub = openSubSettingScreen(title, () => {
      const list = getList(storagePrefix);
      const allUsers = (typeof users !== "undefined" && Array.isArray(users))
        ? users.map((u) => u.handle).filter((h) => h !== "@" + getHandle())
        : ["@arjun", "@priya", "@vicky", "@divya", "@karthik", "@sneha"];
      const pool = Array.from(new Set([...list, ...allUsers]));

      return `
        <div style="padding:12px 16px;">
          <div style="display:flex; gap:8px;">
            <input id="customHandleAddInp" type="text" placeholder="Add @username..." style="flex:1; background:#161b22; border:1px solid #30363d; border-radius:10px; padding:9px 12px; color:#fff; font-size:15px; outline:none;">
            <button id="customHandleAddBtn" style="background:#0095f6; border:none; color:#fff; padding:0 16px; border-radius:10px; font-weight:600; font-size:13px; cursor:pointer;">Add</button>
          </div>
          <div style="font-size:12px; color:#8b949e; margin-top:8px;">Selected (${list.length}) — changes apply immediately to your feed & profile.</div>
        </div>
        ${pool.length === 0
          ? `<p style="text-align:center; color:#7d8590; padding:24px;">${emptyMsg}</p>`
          : pool.map((h) => {
              const inList = list.includes(h);
              return `
                <div style="display:flex; align-items:center; justify-content:space-between; padding:11px 16px; border-bottom:1px solid #181b20;">
                  <div style="display:flex; align-items:center; gap:10px;">
                    <div style="width:38px; height:38px; border-radius:50%; background:#22262c; color:#fff; font-weight:700; display:flex; align-items:center; justify-content:center;">${h.replace("@", "")[0].toUpperCase()}</div>
                    <strong style="font-size:14px; color:#fff;">${h}</strong>
                  </div>
                  <button data-list-toggle="${h}" style="padding:6px 14px; border-radius:8px; border:none; background:${inList ? "#262a30" : "#0095f6"}; color:#fff; font-size:12.5px; font-weight:600; cursor:pointer;">
                    ${inList ? activeLabel : actionLabel}
                  </button>
                </div>
              `;
            }).join("")
        }
      `;
    });

    sub._afterRender = (el, rerender) => {
      const addBtn = el.querySelector("#customHandleAddBtn");
      const addInp = el.querySelector("#customHandleAddInp");
      if (addBtn && addInp) {
        addBtn.onclick = () => {
          const raw = addInp.value.trim();
          if (!raw) return;
          const clean = raw.startsWith("@") ? raw : "@" + raw;
          const cur = getList(storagePrefix);
          if (!cur.includes(clean)) cur.unshift(clean);
          setList(storagePrefix, cur);
          applyLiveAppEffects(getPrefs());
          rerender();
          toast(`${clean} added ✓`);
        };
      }
      el.querySelectorAll("[data-list-toggle]").forEach((btn) => {
        btn.onclick = () => {
          const target = btn.getAttribute("data-list-toggle");
          let cur = getList(storagePrefix);
          if (cur.includes(target)) cur = cur.filter((x) => x !== target);
          else cur.unshift(target);
          setList(storagePrefix, cur);
          applyLiveAppEffects(getPrefs());
          rerender();
        };
      });
    };
  }

  // HANDLE EVERY INDIVIDUAL SETTING ITEM CLICK
  function handleSettingAction(id) {
    const fullHandle = "@" + getHandle();

    switch (id) {
      case "saved": {
        const saved = JSON.parse(localStorage.getItem(`zyloopSaved_${fullHandle}`) || "[]");
        openSubSettingScreen("Saved", () =>
          saved.length === 0
            ? `<div style="text-align:center; padding:48px 20px; color:#8b949e; font-size:13.5px;">No saved posts yet. Tap bookmark on any feed post to save it here.</div>`
            : `<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:2px;">${saved.map((s) => `<img src="${s.image}" style="width:100%; aspect-ratio:1/1; object-fit:cover;">`).join("")}</div>`
        );
        break;
      }

      case "archive": {
        const sub = openSubSettingScreen("Archive", () => {
          const archIds = JSON.parse(localStorage.getItem(`zyloopArchived_${fullHandle}`) || "[]");
          const archPosts = (typeof posts !== "undefined" && Array.isArray(posts))
            ? posts.filter((p) => archIds.includes(p.id))
            : [];
          return archPosts.length === 0
            ? `<div style="text-align:center; padding:48px 20px; color:#8b949e; font-size:13.5px;">No archived posts yet. Archive posts from the ••• menu on your posts.</div>`
            : archPosts.map((p) => `
                <div style="display:flex; align-items:center; justify-content:space-between; padding:12px 16px; border-bottom:1px solid #181b20;">
                  <div style="display:flex; align-items:center; gap:10px;">
                    ${p.image ? `<img src="${p.image}" style="width:46px; height:46px; border-radius:8px; object-fit:cover;">` : ""}
                    <span style="font-size:13.5px; color:#fff;">${p.caption || "Archived Post"}</span>
                  </div>
                  <button data-unarch="${p.id}" style="background:#0095f6; border:none; color:#fff; padding:6px 12px; border-radius:8px; font-size:12px; font-weight:600;">Restore</button>
                </div>
              `).join("");
        });
        sub._afterRender = (el, rerender) => {
          el.querySelectorAll("[data-unarch]").forEach((b) => {
            b.onclick = () => {
              const pid = Number(b.getAttribute("data-unarch"));
              const next = JSON.parse(localStorage.getItem(`zyloopArchived_${fullHandle}`) || "[]").filter((x) => x !== pid);
              localStorage.setItem(`zyloopArchived_${fullHandle}`, JSON.stringify(next));
              if (typeof renderFeed === "function") renderFeed();
              rerender();
              toast("Restored to profile ✓");
            };
          });
        };
        break;
      }

      case "your_activity": {
        const liked = (typeof posts !== "undefined" && Array.isArray(posts)) ? posts.filter((p) => p.liked && p.image) : [];
        openSubSettingScreen("Your activity", () => `
          <div style="padding:18px 16px; border-bottom:1px solid #181b20;">
            <div style="font-size:13px; color:#8b949e;">Interactions & History</div>
            <div style="font-size:20px; font-weight:700; color:#fff; margin-top:4px;">${liked.length} Liked Posts</div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:2px;">
            ${liked.map((p) => `<img src="${p.image}" style="width:100%; aspect-ratio:1/1; object-fit:cover;">`).join("")}
          </div>
        `);
        break;
      }

      case "notifications":
        openSubSettingScreen("Notifications", (p) =>
          toggleHtml("pauseAllNotifs", "Pause all", "Temporarily pause push notifications", p.pauseAllNotifs) +
          toggleHtml("notifLikes", "Likes", "Notify when someone likes your post", p.notifLikes) +
          toggleHtml("notifComments", "Comments", "Notify on new comments & replies", p.notifComments) +
          toggleHtml("notifDms", "Messages (DMs)", "Notify on direct messages & voice notes", p.notifDms) +
          toggleHtml("notifLive", "Loops & Live", "Notify when friends go Live", p.notifLive)
        );
        break;

      case "time_management":
        openSubSettingScreen("Time management", (p) =>
          radioGroupHtml("dailyLimit", "Daily time limit", ["Off", "15 minutes", "30 minutes", "45 minutes", "1 hour"], p.dailyLimit) +
          toggleHtml("sleepMode", "Sleep mode", "Mute notifications automatically at night (11 PM – 7 AM)", p.sleepMode)
        );
        break;

      case "tablets":
        openSubSettingScreen("ZYLOOP for tablets", (p) =>
          toggleHtml("tabletMode", "Wide widescreen layout", "Center feed nicely on larger tablet or desktop screens", p.tabletMode)
        );
        break;

      case "zyloop_plus":
        openSubSettingScreen("ZYLOOP Plus", (p) =>
          toggleHtml("zyloopPlus", "Activate ZYLOOP Plus", "Unlock custom OLED themes, HD uploads & priority support", p.zyloopPlus)
        );
        break;

      case "meta_one":
        openSubSettingScreen("Meta One", (p) =>
          toggleHtml("metaOne", "Activate Creator Bundle", "Includes Verified creator tools & profile insights", p.metaOne)
        );
        break;

      case "profile_privacy":
        openSubSettingScreen("Profile privacy", (p) =>
          toggleHtml(
            "isPrivate",
            "Private account",
            "When your account is private, only people you approve can see your photos and loops.",
            p.isPrivate
          )
        );
        break;

      case "close_friends":
        openUserListManager("Close Friends", "zyloopCloseFriends", "No close friends added yet.", "Add", "In List ✓");
        break;

      case "crossposting":
        openSubSettingScreen("Crossposting", (p) =>
          toggleHtml("crosspostReels", "Auto-share Loops to Reels", "Automatically post your Loops to your Reels tab", p.crosspostReels) +
          toggleHtml("crosspostWhatsapp", "Quick WhatsApp share prompt", "Show 1-tap WhatsApp share after posting", p.crosspostWhatsapp)
        );
        break;

      case "blocked":
        openUserListManager("Blocked", "zyloopBlocked", "You haven't blocked anyone.", "Block", "Unblock");
        break;

      case "story_live_loc":
        openSubSettingScreen("Story, live and location", (p) =>
          radioGroupHtml("storyReplies", "Allow Loop replies", ["Everyone", "People you follow", "Off"], p.storyReplies) +
          toggleHtml("saveStoryArchive", "Save Loop to archive", "Automatically save Loops after 24 hours", p.saveStoryArchive) +
          toggleHtml("allowStoryShare", "Allow sharing to messages", "Let followers share your Loop in DMs", p.allowStoryShare) +
          toggleHtml("showLocationTags", "Show location tags", "Display 📍 location subtitles on your posts", p.showLocationTags)
        );
        break;

      case "friends_feed":
        openSubSettingScreen("Activity in Friends feed", (p) =>
          toggleHtml("friendsFeedActivity", "Show activity in Friends feed", "Let followers see posts you like or comment on", p.friendsFeedActivity)
        );
        break;

      case "messages_replies":
        openSubSettingScreen("Messages and story replies", (p) =>
          toggleHtml("msgRequests", "Allow message requests", "Receive DM requests from people you don't follow", p.msgRequests) +
          toggleHtml("readReceipts", "Show read receipts", "Let others see when you've read their messages", p.readReceipts) +
          toggleHtml("activeStatus", "Show activity status", "Show green active dot when you're online", p.activeStatus)
        );
        break;

      case "tags_mentions":
        openSubSettingScreen("Tags and mentions", (p) =>
          radioGroupHtml("allowTags", "Allow tags from", ["Everyone", "People you follow", "No one"], p.allowTags) +
          toggleHtml("manualApproveTags", "Manually approve tags", "Review photo tags before they appear on your profile", p.manualApproveTags)
        );
        break;

      case "comments":
        openSubSettingScreen("Comments", (p) =>
          radioGroupHtml("allowComments", "Allow comments from", ["Everyone", "People you follow", "Your followers"], p.allowComments)
        );
        break;

      case "sharing":
        openSubSettingScreen("Sharing", (p) =>
          toggleHtml("allowPostToStory", "Allow sharing posts to Loops", "Let others reshare your public posts to their Loop", p.allowPostToStory)
        );
        break;

      case "avatar":
        openSubSettingScreen("Avatar interactions", (p) =>
          radioGroupHtml("avatarStickers", "Who can use your avatar in stickers", ["People you follow", "Only me"], p.avatarStickers)
        );
        break;

      case "restricted":
        openUserListManager("Restricted", "zyloopRestricted", "No restricted accounts.", "Restrict", "Unrestrict");
        break;

      case "limit_interactions":
        openSubSettingScreen("Limit interactions", (p) =>
          toggleHtml("limitInteractions", "Limit unwanted interactions", "Temporarily limit comments and message requests from new accounts", p.limitInteractions)
        );
        break;

      case "hidden_words": {
        const hwKey = `zyloopHiddenWords_${fullHandle}`;
        const sub = openSubSettingScreen("Hidden Words", (p) => {
          const curWords = localStorage.getItem(hwKey) || "spam,fake,hate";
          return (
            toggleHtml("hideOffensiveComments", "Hide offensive comments", "Automatically hide comments with offensive keywords", p.hideOffensiveComments) +
            `<div style="padding:16px;">
              <div style="font-size:13.5px; font-weight:600; color:#fff; margin-bottom:6px;">Custom words & phrases</div>
              <textarea id="hwTextarea" rows="3" style="width:100%; background:#161b22; border:1px solid #30363d; border-radius:10px; padding:10px; color:#fff; font-size:14px;">${curWords}</textarea>
              <button id="saveHwBtn" style="margin-top:10px; width:100%; padding:10px; border-radius:10px; border:none; background:#0095f6; color:#fff; font-weight:600;">Save Hidden Words</button>
            </div>`
          );
        });
        sub._afterRender = (el) => {
          const b = el.querySelector("#saveHwBtn");
          if (b) {
            b.onclick = () => {
              localStorage.setItem(hwKey, el.querySelector("#hwTextarea").value.trim());
              toast("Hidden words saved ✓");
            };
          }
        };
        break;
        }
        case "follow_invite": {
        const url = window.location.origin + window.location.pathname;
        const sub = openSubSettingScreen("Follow and invite friends", () => `
          <div style="padding:16px; display:flex; flex-direction:column; gap:10px;">
            <button id="inviteWhatsappBtn" style="padding:13px; border-radius:10px; border:none; background:#25d366; color:#000; font-weight:700; font-size:14px; cursor:pointer;">Invite friends via WhatsApp</button>
            <button id="inviteCopyBtn" style="padding:13px; border-radius:10px; border:none; background:#22262c; color:#fff; font-weight:600; font-size:14px; cursor:pointer;">Copy ZYLOOP app link</button>
          </div>
        `);
        sub._afterRender = (el) => {
          el.querySelector("#inviteWhatsappBtn").onclick = () => {
            window.open(`https://wa.me/?text=${encodeURIComponent("Join me on ZYLOOP! " + url)}`, "_blank");
          };
          el.querySelector("#inviteCopyBtn").onclick = () => {
            if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
            toast("Link copied 🔗");
          };
        };
        break;
      }

      case "favorites":
        openUserListManager("Favorites", "zyloopFavorites", "No favorite accounts yet.", "Add", "Favorited ⭐");
        break;

      case "muted":
        openUserListManager("Muted", "zyloopMuted", "No muted accounts.", "Mute", "Unmute");
        break;

      case "content_prefs":
        openSubSettingScreen("Content preferences", (p) =>
          radioGroupHtml("sensitiveContent", "Sensitive content control", ["Standard", "Less", "More"], p.sensitiveContent)
        );
        break;

      case "like_counts":
        openSubSettingScreen("Like and share counts", (p) =>
          toggleHtml(
            "hideLikeCounts",
            "Hide like & share counts",
            "On ZYLOOP, the number of likes on posts from other accounts and your feed will be hidden immediately.",
            p.hideLikeCounts
          )
        );
        break;

      case "device_perms":
        openSubSettingScreen("Device permissions", (p) =>
          toggleHtml("permCamera", "Camera", "Used for taking photos and Loops", p.permCamera) +
          toggleHtml("permPhotos", "Photos and media", "Used for uploading posts & carousels", p.permPhotos) +
          toggleHtml("permMic", "Microphone", "Used for DM voice notes & Live", p.permMic)
        );
        break;

      case "archiving_dl":
        openSubSettingScreen("Archiving and downloading", (p) =>
          toggleHtml("saveStoryArchive", "Save Loop to archive", "Save Loops automatically when they disappear", p.saveStoryArchive) +
          toggleHtml("saveOriginalPhotos", "Save original photos", "Save unedited photos taken in ZYLOOP", p.saveOriginalPhotos)
        );
        break;

      case "accessibility":
        openSubSettingScreen("Accessibility", (p) =>
          toggleHtml("autoCaptions", "Captions", "Show captions on videos & Reels", p.autoCaptions) +
          toggleHtml("highContrast", "High contrast mode", "Increase text & UI contrast across the app", p.highContrast) +
          toggleHtml("reduceMotion", "Reduce motion", "Minimize animations across screens", p.reduceMotion)
        );
        break;

      case "language":
        openSubSettingScreen("Language and translations", (p) =>
          radioGroupHtml("appLanguage", "App language", ["English", "தமிழ் (Tamil)", "Tanglish", "हिन्दी (Hindi)"], p.appLanguage) +
          toggleHtml("autoTranslate", "Always translate captions", "Translate posts written in other languages", p.autoTranslate)
        );
        break;

      case "data_usage":
        openSubSettingScreen("Data usage and media quality", (p) =>
          toggleHtml("dataSaver", "Use less mobile data", "Compress photos faster on 4G/5G networks", p.dataSaver) +
          toggleHtml("highQualityUpload", "Upload at highest quality", "Always upload crisp HD photos & carousels", p.highQualityUpload)
        );
        break;

      case "web_perms":
        openSubSettingScreen("App website permissions", (p) =>
          toggleHtml("externalBrowser", "Open links in external browser", "Open bio & story links in Chrome", p.externalBrowser)
        );
        break;

      case "family_center":
        openSubSettingScreen("Supervision for Teen Accounts", (p) =>
          toggleHtml("teenSupervision", "Enable daily break reminders", "Remind to take breaks after 45 minutes", p.teenSupervision)
        );
        break;

      case "profile_type":
        openSubSettingScreen("Profile type and tools", (p) =>
          radioGroupHtml("accountType", "Account category", ["Personal", "Creator", "Business"], p.accountType)
        );
        break;

      case "orders": {
        const sub = openSubSettingScreen("Orders and payments", (p) => `
          <div style="padding:16px;">
            <div style="font-size:13.5px; font-weight:600; color:#fff; margin-bottom:6px;">Creator UPI ID for Tips & Orders</div>
            <input id="upiInp" type="text" value="${p.payoutUpi}" placeholder="e.g., jagadeesh@okaxis" style="width:100%; background:#161b22; border:1px solid #30363d; border-radius:10px; padding:10px 12px; color:#fff; font-size:15px;">
            <button id="saveUpiBtn" style="margin-top:10px; width:100%; padding:11px; border-radius:10px; border:none; background:#0095f6; color:#fff; font-weight:600;">Save Payment Method</button>
          </div>
        `);
        sub._afterRender = (el) => {
          el.querySelector("#saveUpiBtn").onclick = () => {
            const latest = getPrefs();
            latest.payoutUpi = el.querySelector("#upiInp").value.trim();
            savePrefs(latest);
            toast("UPI ID saved ✓");
          };
        };
        break;
      }

      case "help": {
        const sub = openSubSettingScreen("Help", () => `
          <div style="padding:16px;">
            <div style="font-size:14px; font-weight:600; color:#fff; margin-bottom:6px;">Report a problem</div>
            <textarea id="helpReportTxt" rows="4" placeholder="Describe any issue or feedback..." style="width:100%; background:#161b22; border:1px solid #30363d; border-radius:10px; padding:10px; color:#fff; font-size:14px;"></textarea>
            <button id="sendHelpReportBtn" style="margin-top:10px; width:100%; padding:11px; border-radius:10px; border:none; background:#0095f6; color:#fff; font-weight:600;">Submit Feedback</button>
          </div>
        `);
        sub._afterRender = (el) => {
          el.querySelector("#sendHelpReportBtn").onclick = () => {
            toast("Report submitted to ZYLOOP Studio ✓");
            el.style.display = "none";
          };
        };
        break;
      }

      case "privacy_center":
        openSubSettingScreen("Privacy Center", () => `
          <div style="padding:18px 16px; color:#c9d1d9; font-size:13.5px; line-height:1.5;">
            Your posts, loops, and direct messages are synced securely with your ZYLOOP account (${fullHandle}). You control who sees your content via Profile Privacy, Close Friends, Blocked, and Hidden Words.
          </div>
        `);
        break;

      case "profile_status":
        openSubSettingScreen("Profile status", () => `
          <div style="padding:18px 16px;">
            <div style="font-size:16px; font-weight:700; color:#4ade80; margin-bottom:12px;">✅ ${fullHandle} is in good standing</div>
            <div style="padding:12px; background:#161b22; border-radius:10px; margin-bottom:8px; font-size:13.5px;">✅ Removed content: None</div>
            <div style="padding:12px; background:#161b22; border-radius:10px; margin-bottom:8px; font-size:13.5px;">✅ Eligible for Explore & Reels</div>
            <div style="padding:12px; background:#161b22; border-radius:10px; font-size:13.5px;">✅ All Creator & Live tools active</div>
          </div>
        `);
        break;

      case "about":
        openSubSettingScreen("About", () => `
          <div style="padding:18px 16px; font-size:14px; color:#c9d1d9; line-height:1.7;">
            <div><strong>App Name:</strong> ZYLOOP</div>
            <div><strong>Version:</strong> 18.0 (Instagram Clone Edition)</div>
            <div><strong>Founder & Owner:</strong> @jagadeeshe</div>
            <div><strong>Platform:</strong> Progressive Web App (PWA)</div>
          </div>
        `);
        break;

      case "zyloop_ai": {
        const sub = openSubSettingScreen("ZYLOOP AI", () => `
          <div style="padding:16px;">
            <div style="font-size:14px; color:#c9d1d9; margin-bottom:10px;">Generate viral captions & hashtags for your next post or reel:</div>
            <input id="aiTopicInp" type="text" placeholder="Enter topic (e.g., Sunset beach edit, Bike ride)..." style="width:100%; background:#161b22; border:1px solid #30363d; border-radius:10px; padding:10px 12px; color:#fff; font-size:15px;">
            <button id="genAiCapBtn" style="margin-top:10px; width:100%; padding:11px; border-radius:10px; border:none; background:#0095f6; color:#fff; font-weight:700;">Generate Caption ✨</button>
            <div id="aiCapResult" style="margin-top:14px; padding:12px; background:#161b22; border-radius:10px; font-size:13.5px; color:#fff; display:none;"></div>
          </div>
        `);
        sub._afterRender = (el) => {
          el.querySelector("#genAiCapBtn").onclick = () => {
            const topic = el.querySelector("#aiTopicInp").value.trim() || "Vibes";
            const out = el.querySelector("#aiCapResult");
            out.style.display = "block";
            out.innerHTML = `✨ <strong>Caption:</strong> Chasing ${topic.toLowerCase()} & good energy only 🔥🎬<br><br><span style="color:#7ab8ff;">#zyloop #${topic.toLowerCase().replace(/\s+/g, "")} #trending #viral #explorepage</span>`;
          };
        };
        break;
      }

      case "threads":
        document.getElementById("zyloopMasterSettingsPage").style.display = "none";
        toast("Switched to Text Threads view @");
        break;

      case "edits":
        document.getElementById("zyloopMasterSettingsPage").style.display = "none";
        document.getElementById("igProfCreateBtn")?.click();
        break;

      case "more_meta":
        handleSettingAction("follow_invite");
        break;

      case "add_profile": {
        document.getElementById("zyloopMasterSettingsPage").style.display = "none";
        const sw = document.getElementById("zyloopAccSwitchBtn");
        if (sw) sw.click();
        else toast("Use Switch Account to add a profile");
        break;
      }

      case "log_out": {
        document.getElementById("zyloopMasterSettingsPage").style.display = "none";
        const outBtn = Array.from(document.querySelectorAll("button")).find((b) => b.textContent.trim() === "Log Out");
        if (outBtn) outBtn.click();
        break;
      }
    }
  }

  // BUILD FULL-SCREEN INSTAGRAM "SETTINGS AND ACTIVITY" PAGE
  function renderMasterSettingsPage() {
    let page = document.getElementById("zyloopMasterSettingsPage");
    if (!page) {
      page = document.createElement("div");
      page.id = "zyloopMasterSettingsPage";
      page.style.cssText = "position:fixed; inset:0; background:#0b0d10; z-index:10000; display:flex; flex-direction:column; overflow-y:auto;";
      document.body.appendChild(page);
    }

    const p = getPrefs();
    const cfCount = getList("zyloopCloseFriends").length;
    const blkCount = getList("zyloopBlocked").length;
    const restCount = getList("zyloopRestricted").length;
    const favCount = getList("zyloopFavorites").length;
    const muteCount = getList("zyloopMuted").length;

    const sections = [
      {
        title: "How you use ZYLOOP",
        items: [
          { id: "saved", icon: ICONS.saved, label: "Saved" },
          { id: "archive", icon: ICONS.archive, label: "Archive" },
          { id: "your_activity", icon: ICONS.activity, label: "Your activity" },
          { id: "notifications", icon: ICONS.bell, label: "Notifications" },
          { id: "time_management", icon: ICONS.clock, label: "Time management", right: p.dailyLimit !== "Off" ? p.dailyLimit : "" },
          { id: "tablets", icon: ICONS.tablet, label: "ZYLOOP for tablets" }
        ]
      },
      {
        title: "Subscriptions",
        items: [
          { id: "zyloop_plus", icon: ICONS.plusDiamond, label: "ZYLOOP Plus", right: p.zyloopPlus ? "Active" : "Not subscribed" },
          { id: "meta_one", icon: ICONS.metaOne, label: "Meta One", right: p.metaOne ? "Active" : "Not subscribed" }
        ]
      },
      {
        title: "Who can see your content",
        items: [
          { id: "profile_privacy", icon: ICONS.lock, label: "Profile privacy", right: p.isPrivate ? "Private" : "Public" },
          { id: "close_friends", icon: ICONS.starCircle, label: "Close Friends", right: String(cfCount) },
          { id: "crossposting", icon: ICONS.crosspost, label: "Crossposting" },
          { id: "blocked", icon: ICONS.block, label: "Blocked", right: String(blkCount) },
          { id: "story_live_loc", icon: ICONS.storyLoc, label: "Story, live and location" }
        ]
      },
      {
        title: "",
        items: [
          { id: "friends_feed", icon: ICONS.friendsFeed, label: "Activity in Friends feed" }
        ]
      },
      {
        title: "How others can interact with you",
        items: [
          { id: "messages_replies", icon: ICONS.dm, label: "Messages and story replies" },
          { id: "tags_mentions", icon: ICONS.at, label: "Tags and mentions" },
          { id: "comments", icon: ICONS.comment, label: "Comments" },
          { id: "sharing", icon: ICONS.sharing, label: "Sharing" },
          { id: "avatar", icon: ICONS.avatar, label: "Avatar interactions" },
          { id: "restricted", icon: ICONS.restrict, label: "Restricted", right: String(restCount) },
          { id: "limit_interactions", icon: ICONS.limit, label: "Limit interactions", right: p.limitInteractions ? "On" : "Off" },
          { id: "hidden_words", icon: ICONS.aa, label: "Hidden Words" },
          { id: "follow_invite", icon: ICONS.invite, label: "Follow and invite friends" }
        ]
      },
      {
        title: "What you see",
        items: [
          { id: "favorites", icon: ICONS.star, label: "Favorites", right: String(favCount) },
          { id: "muted", icon: ICONS.mute, label: "Muted", right: String(muteCount) },
          { id: "content_prefs", icon: ICONS.prefs, label: "Content preferences" },
          { id: "like_counts", icon: ICONS.heartOff, label: "Like and share counts", right: p.hideLikeCounts ? "Hidden" : "" }
        ]
      },
      {
        title: "Your app and media",
        items: [
          { id: "device_perms", icon: ICONS.tablet, label: "Device permissions" },
          { id: "archiving_dl", icon: ICONS.download, label: "Archiving and downloading" },
          { id: "accessibility", icon: ICONS.access, label: "Accessibility" },
          { id: "language", icon: ICONS.lang, label: "Language and translations", right: p.appLanguage !== "English" ? p.appLanguage : "" },
          { id: "data_usage", icon: ICONS.signal, label: "Data usage and media quality" },
          { id: "web_perms", icon: ICONS.webPerm, label: "App website permissions" }
        ]
      },
      {
        title: "Family Center",
        items: [
          { id: "family_center", icon: ICONS.family, label: "Supervision for Teen Accounts" }
        ]
      },
      {
        title: "Your insights and tools",
        items: [
          { id: "profile_type", icon: ICONS.insights, label: "Profile type and tools", right: p.accountType }
        ]
      },
      {
        title: "Your orders and fundraisers",
        items: [
          { id: "orders", icon: ICONS.orders, label: "Orders and payments" }
        ]
      },
      {
        title: "More info and support",
        items: [
          { id: "help", icon: ICONS.help, label: "Help" },
          { id: "privacy_center", icon: ICONS.shield, label: "Privacy Center" },
          { id: "profile_status", icon: ICONS.userStat, label: "Profile status" },
          { id: "about", icon: ICONS.info, label: "About" }
        ]
      },
      {
        title: "Also from ZYLOOP",
        items: [
          { id: "zyloop_ai", icon: ICONS.aiCircle, label: "ZYLOOP AI", sub: "Get answers, advice and generate images", dot: true },
          { id: "threads", icon: ICONS.at, label: "Threads", sub: "Share ideas and join conversations" },
          { id: "edits", icon: ICONS.edits, label: "Edits", sub: "Create videos with powerful editing tools", dot: true },
          { id: "more_meta", icon: ICONS.infinity, label: "More from ZYLOOP" }
        ]
      }
    ];

  page.innerHTML = `
      <!-- Top Header -->
      <div style="display:flex; align-items:center; gap:16px; padding:14px 16px; position:sticky; top:0; background:#0b0d10; z-index:10; border-bottom:1px solid #16191e;">
        <button id="closeMasterSettingsBtn" style="background:transparent; border:none; color:#fff; padding:2px; display:flex; cursor:pointer;">${ICONS.back}</button>
        <strong style="font-size:18px; font-weight:700; color:#fff;">Settings and activity</strong>
      </div>

      <!-- Sections -->
      ${sections.map((sec) => `
        <div style="border-bottom:6px solid #13161b; padding:8px 0;">
          ${sec.title ? `<div style="padding:8px 16px 6px; font-size:12.5px; font-weight:700; color:#8b949e;">${sec.title}</div>` : ""}
          ${sec.items.map((it) => `
            <div data-setting-id="${it.id}" style="display:flex; align-items:center; justify-content:space-between; padding:12px 16px; cursor:pointer; gap:12px;">
              <div style="display:flex; align-items:center; gap:14px; flex:1; min-width:0;">
                <span style="color:#f5f5f5; display:flex; flex-shrink:0;">${it.icon}</span>
                <div style="min-width:0;">
                  <div style="font-size:14.5px; color:#f5f5f5; font-weight:400;">${it.label}</div>
                  ${it.sub ? `<div style="font-size:12px; color:#8b949e; margin-top:2px;">${it.sub}</div>` : ""}
                </div>
              </div>
              <div style="display:flex; align-items:center; gap:8px; flex-shrink:0;">
                ${it.dot ? `<span style="width:7px; height:7px; border-radius:50%; background:#4f6df5;"></span>` : ""}
                ${it.right ? `<span style="font-size:13px; color:#8b949e;">${it.right}</span>` : ""}
                ${ICONS.chev}
              </div>
            </div>
          `).join("")}
        </div>
      `).join("")}

      <!-- Login Section -->
      <div style="padding:12px 16px 36px;">
        <div style="font-size:12.5px; font-weight:700; color:#8b949e; margin-bottom:14px;">Login</div>
        <div data-setting-id="add_profile" style="font-size:14.5px; font-weight:600; color:#3897f0; padding:10px 0; cursor:pointer;">Add profile</div>
        <div data-setting-id="log_out" style="font-size:14.5px; font-weight:600; color:#f85149; padding:10px 0; cursor:pointer;">Log out</div>
      </div>
    `;

    page.style.display = "flex";

    document.getElementById("closeMasterSettingsBtn").onclick = () => {
      page.style.display = "none";
    };

    page.querySelectorAll("[data-setting-id]").forEach((row) => {
      row.onclick = () => handleSettingAction(row.getAttribute("data-setting-id"));
    });
  }

  // BIND PROFILE ☰ HAMBURGER BUTTON TO OPEN THIS EXACT SETTINGS PAGE
  document.addEventListener("click", (e) => {
    const burger = e.target.closest("#igProfHamburgerBtn, #igTopMenuBtn, #igMenuDrawerBtn");
    if (!burger) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    renderMasterSettingsPage();
  }, true);

  setTimeout(() => applyLiveAppEffects(getPrefs()), 800);
})();

// INSTANT 0ms TOUCH OPENER FOR ☰ SETTINGS ICON
(function () {
  function triggerMasterSettings(e) {
    const burger = e.target && e.target.closest("#igProfHamburgerBtn, #igTopMenuBtn, #igMenuDrawerBtn");
    if (!burger) return;
    e.preventDefault();
    e.stopImmediatePropagation();

    const existingPage = document.getElementById("zyloopMasterSettingsPage");
    if (existingPage) {
      existingPage.style.display = "flex";
      return;
    }
    burger.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  }

  document.addEventListener("touchstart", triggerMasterSettings, { capture: true, passive: false });
  document.addEventListener("pointerdown", triggerMasterSettings, true);
})();
