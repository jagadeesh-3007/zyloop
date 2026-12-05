// ZYLOOP 1:1 FRESH INSTAGRAM NEW-ACCOUNT PROFILE & NAVIGATION
(function () {
  const SVGS = {
    plus: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    lock: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
    chevronDown: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>`,
    threads: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/></svg>`,
    menu: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    link: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7ab8ff" stroke-width="2.2" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
    addPerson: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>`,
    grid: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
    reels: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="3" x2="11" y2="9"/><line x1="15" y1="3" x2="17" y2="9"/><polygon points="10 12.5 15.5 15.5 10 18.5 10 12.5" fill="currentColor" stroke="none"/></svg>`,
    repost: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,
    tagged: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="17" rx="3"/><circle cx="12" cy="11" r="3"/><path d="M7 19c0-2.5 2.2-4 5-4s5 1.5 5 4"/></svg>`,
    cameraCircle: `<svg width="62" height="62" viewBox="0 0 64 64" fill="none" stroke="#f5f5f5" stroke-width="2"><circle cx="32" cy="32" r="30"/><path d="M23 25h3l2-3h8l2 3h3a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3V28a3 3 0 0 1 3-3z"/><circle cx="32" cy="34" r="5"/></svg>`,
    defaultAvatar: `<svg viewBox="0 0 84 84" width="100%" height="100%" fill="none"><rect width="84" height="84" fill="#1c2026"/><circle cx="42" cy="32" r="15" fill="#484f58"/><path d="M16 76c0-13.5 11.6-22 26-22s26 8.5 26 22" fill="#484f58"/></svg>`,
    home: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1V9.5z"/></svg>`,
    dm: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    search: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7.5"/><line x1="20.5" y1="20.5" x2="16.35" y2="16.35"/></svg>`
  };

  function getHandle() {
    if (typeof currentUser !== "undefined" && currentUser) return currentUser.replace(/^@/, "");
    return "user";
  }

  function getStore(k, def) {
    try {
      const v = localStorage.getItem(k);
      return v !== null ? v : def;
    } catch (e) {
      return def;
    }
  }

  function setStore(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (e) {}
  }

  // 1. PURE INSTAGRAM DARK THEME CSS
  let st = document.getElementById("igExactCloneMasterStyle");
  if (!st) {
    st = document.createElement("style");
    st.id = "igExactCloneMasterStyle";
    document.head.appendChild(st);
  }
  st.textContent = `
    html, body, .app-container, main, section {
      background-color: #0b0d10 !important;
      color: #f5f5f5 !important;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
    }
    #igPixelPerfectProfile, #igPixelPerfectProfile * {
      box-sizing: border-box;
    }
    nav, .bottom-nav {
      background-color: #0b0d10 !important;
      border-top: 1px solid #1e2229 !important;
      height: 54px !important;
      display: flex !important;
      justify-content: space-around !important;
      align-items: center !important;
      padding: 0 4px !important;
    }
    nav button, .bottom-nav button {
      background: transparent !important;
      box-shadow: none !important;
      border: none !important;
      color: #d4d8df !important;
      padding: 6px 10px !important;
      width: auto !important;
      height: auto !important;
      border-radius: 0 !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
    }
    nav button.active, .bottom-nav button.active {
      color: #ffffff !important;
    }
  `;

  function findProfileScreenContainer() {
    const marker = Array.from(document.querySelectorAll("*")).find((el) => {
      if (el.children.length > 0) return false;
      const t = el.textContent.trim().toUpperCase();
      return t === "STORY HIGHLIGHTS" || t.startsWith("MY POSTS GRID");
    });
    if (!marker) return null;

    let cur = marker.parentElement;
    while (cur && cur.parentElement && cur.parentElement !== document.body) {
      if (cur.querySelector("nav, .bottom-nav, header, .top-bar")) break;
      if (cur.parentElement.tagName === "MAIN" || cur.parentElement.classList.contains("app-container")) {
        return cur;
      }
      cur = cur.parentElement;
    }
    return cur;
  }

  // DIRECT DP FILE PICKER (WORKS FOR EVERY NEW USER)
  function pickNewProfilePhoto(onDone) {
    let inp = document.getElementById("igDirectDpFileInput");
    if (!inp) {
      inp = document.createElement("input");
      inp.type = "file";
      inp.id = "igDirectDpFileInput";
      inp.accept = "image/*";
      inp.style.display = "none";
      document.body.appendChild(inp);
    }
    inp.onchange = () => {
      const f = inp.files[0];
      if (!f) return;
      const img = new Image();
      const url = URL.createObjectURL(f);
      img.onload = () => {
        const size = 280;
        const c = document.createElement("canvas");
        c.width = size;
        c.height = size;
        const ctx = c.getContext("2d");
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        URL.revokeObjectURL(url);

        const handle = getHandle();
        const fullHandle = "@" + handle;
        const prof = JSON.parse(getStore(`zyloopProfile_${fullHandle}`, "{}"));
        prof.dp = c.toDataURL("image/jpeg", 0.82);
        setStore(`zyloopProfile_${fullHandle}`, JSON.stringify(prof));
        inp.value = "";
        updateNavDpThumb();
        if (onDone) onDone();
      };
      img.src = url;
    };
    inp.click();
  }

  // AUTHENTIC INSTAGRAM EDIT PROFILE MODAL
  function openIgEditProfileModal(onSaved) {
    const handle = getHandle();
    const fullHandle = "@" + handle;
    const savedProf = JSON.parse(getStore(`zyloopProfile_${fullHandle}`, "{}"));
    const displayName = getStore(`igDisplayName_${handle}`, "");
    const bioLink = getStore(`igBioLink_${handle}`, "");

    let modal = document.getElementById("igExactEditProfileModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "igExactEditProfileModal";
      modal.style.cssText = "position:fixed; inset:0; background:#0b0d10; z-index:10002; display:flex; flex-direction:column; overflow-y:auto;";
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; padding:14px 16px; border-bottom:1px solid #1e2229;">
        <button id="cancelIgEditBtn" style="background:transparent; border:none; color:#fff; font-size:20px; cursor:pointer;">✕</button>
        <strong style="font-size:16.5px; color:#fff;">Edit profile</strong>
        <button id="saveIgEditBtn" style="background:transparent; border:none; color:#0095f6; font-size:16px; font-weight:700; cursor:pointer;">✓</button>
      </div>

      <div style="text-align:center; padding:20px 16px 12px;">
        <div id="editModalAvatarPreview" style="width:82px; height:82px; border-radius:50%; overflow:hidden; margin:0 auto 10px; border:1.5px solid #262a30;">
          ${savedProf.dp ? `<img src="${savedProf.dp}" style="width:100%; height:100%; object-fit:cover;">` : SVGS.defaultAvatar}
        </div>
        <button id="editModalChangeDpBtn" style="background:transparent; border:none; color:#0095f6; font-size:13.5px; font-weight:600; cursor:pointer;">Edit picture or avatar</button>
      </div>

      <div style="padding:8px 16px; display:flex; flex-direction:column; gap:14px;">
        <div>
          <label style="font-size:11.5px; color:#8b949e; display:block; margin-bottom:4px;">Name</label>
          <input id="editProfNameInp" type="text" value="${displayName}" placeholder="Your name" style="width:100%; background:transparent; border:none; border-bottom:1px solid #262a30; padding:8px 0; color:#fff; font-size:15px; outline:none;">
        </div>
        <div>
          <label style="font-size:11.5px; color:#8b949e; display:block; margin-bottom:4px;">Username</label>
          <input type="text" value="${handle}" readonly style="width:100%; background:transparent; border:none; border-bottom:1px solid #262a30; padding:8px 0; color:#8b949e; font-size:15px; outline:none;">
        </div>
        <div>
          <label style="font-size:11.5px; color:#8b949e; display:block; margin-bottom:4px;">Bio</label>
          <input id="editProfBioInp" type="text" value="${savedProf.bio || ""}" placeholder="Write a bio..." style="width:100%; background:transparent; border:none; border-bottom:1px solid #262a30; padding:8px 0; color:#fff; font-size:15px; outline:none;">
        </div>
        <div>
          <label style="font-size:11.5px; color:#8b949e; display:block; margin-bottom:4px;">Add link</label>
          <input id="editProfLinkInp" type="text" value="${bioLink}" placeholder="youtube.com/@yourchannel" style="width:100%; background:transparent; border:none; border-bottom:1px solid #262a30; padding:8px 0; color:#7ab8ff; font-size:15px; outline:none;">
        </div>
      </div>
    `;

    modal.style.display = "flex";
    document.getElementById("cancelIgEditBtn").onclick = () => { modal.style.display = "none"; };
    document.getElementById("editModalChangeDpBtn").onclick = () => {
      pickNewProfilePhoto(() => {
        const fresh = JSON.parse(getStore(`zyloopProfile_${fullHandle}`, "{}"));
        if (fresh.dp) {
          document.getElementById("editModalAvatarPreview").innerHTML = `<img src="${fresh.dp}" style="width:100%; height:100%; object-fit:cover;">`;
        }
        if (onSaved) onSaved();
      });
    };

    document.getElementById("saveIgEditBtn").onclick = () => {
      const nextName = document.getElementById("editProfNameInp").value.trim();
      const nextBio = document.getElementById("editProfBioInp").value.trim();
      const nextLink = document.getElementById("editProfLinkInp").value.trim();

      setStore(`igDisplayName_${handle}`, nextName);
      setStore(`igBioLink_${handle}`, nextLink);
      const curProf = JSON.parse(getStore(`zyloopProfile_${fullHandle}`, "{}"));
      curProf.bio = nextBio;
      setStore(`zyloopProfile_${fullHandle}`, JSON.stringify(curProf));

      modal.style.display = "none";
      if (onSaved) onSaved();
    };
  }

  let activeTab = "grid";
  let showDiscoverStrip = false;
  let lastRenderSig = "";

  function renderExactInstagramProfile(force = false) {
    const container = findProfileScreenContainer();
    if (!container) return;

    const topHeader = document.querySelector("header, .top-bar, .app-header");
    const isProfileVisible = getComputedStyle(container).display !== "none" && !container.classList.contains("hidden");
    if (topHeader) {
      topHeader.style.display = isProfileVisible ? "none" : "";
    }
    if (!isProfileVisible && !force) return;

    const handle = getHandle();
    const fullHandle = "@" + handle;
    const savedProf = JSON.parse(getStore(`zyloopProfile_${fullHandle}`, "{}"));
    const prefs = JSON.parse(getStore(`zyloopFullPrefs_${handle}`, '{"isPrivate":false}'));
    const noteText = getStore(`igUserNote_${handle}`, "");
    const displayName = getStore(`igDisplayName_${handle}`, "");
    const bioLink = getStore(`igBioLink_${handle}`, "");
    const highlights = JSON.parse(getStore(`zyloopHighlights_${fullHandle}`, "[]"));
    const followingList = JSON.parse(getStore(`zyloopFollowing_${fullHandle}`, "[]"));
    const followersList = JSON.parse(getStore(`zyloopFollowers_${fullHandle}`, "[]"));
    const allPosts = (typeof posts !== "undefined" && Array.isArray(posts))
      ? posts.filter((p) => p.user && p.user.replace(/^@/, "").toLowerCase() === handle.toLowerCase())
      : [];

    const sig = JSON.stringify({
      handle,
      dp: !!savedProf.dp,
      bio: savedProf.bio || "",
      isPrivate: !!prefs.isPrivate,
      noteText,
      displayName,
      bioLink,
      hlCount: highlights.length,
      folCount: followingList.length,
      flwCount: followersList.length,
      postCount: allPosts.length,
      activeTab,
      showDiscoverStrip
    });

    if (!force && sig === lastRenderSig && document.getElementById("igPixelPerfectProfile")) return;
    lastRenderSig = sig;

    Array.from(container.children).forEach((ch) => {
      if (ch.id !== "igPixelPerfectProfile") ch.style.display = "none";
    });

    let root = document.getElementById("igPixelPerfectProfile");
    if (!root) {
      root = document.createElement("div");
      root.id = "igPixelPerfectProfile";
      root.style.cssText = "width:100%; min-height:100vh; background:#0b0d10; padding-bottom:74px;";
      container.appendChild(root);
    }

    const mediaPosts = allPosts.filter((p) => p.image);
    const dpHtml = savedProf.dp
      ? `<img src="${savedProf.dp}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">`
      : SVGS.defaultAvatar;

    // Fresh Instagram "Complete your profile" onboarding progress
    const completedSteps = (savedProf.dp ? 1 : 0) + (savedProf.bio ? 1 : 0) + (followingList.length > 0 ? 1 : 0);
    const onboardingHtml = completedSteps < 3 ? `
      <div style="padding:18px 0 8px 16px; border-top:1px solid #1e2229; margin-top:14px;">
        <div style="font-size:15px; font-weight:700; color:#f5f5f5;">Complete your profile</div>
        <div style="font-size:12px; color:#8b949e; margin:2px 0 12px;">
          <span style="color:#4ade80; font-weight:600;">${completedSteps} of 3</span> complete
        </div>
        <div style="display:flex; gap:10px; overflow-x:auto; padding-right:16px; scrollbar-width:none;">
          ${!savedProf.dp ? `
            <div style="flex:0 0 156px; background:#12151a; border:1px solid #22262c; border-radius:12px; padding:14px 12px; text-align:center; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
              <div>
                <div style="width:44px; height:44px; border-radius:50%; border:1.5px solid #30363d; display:flex; align-items:center; justify-content:center; margin:0 auto 8px; font-size:20px;">📷</div>
                <strong style="font-size:13px; color:#fff; display:block;">Add profile photo</strong>
                <span style="font-size:11px; color:#8b949e; display:block; margin-top:3px;">Choose a photo so friends recognize you.</span>
              </div>
              <button id="onboardAddDpBtn" style="margin-top:12px; width:100%; padding:7px 0; border-radius:8px; border:none; background:#0095f6; color:#fff; font-size:12.5px; font-weight:600; cursor:pointer;">Add photo</button>
            </div>
          ` : ""}
          ${!savedProf.bio ? `
            <div style="flex:0 0 156px; background:#12151a; border:1px solid #22262c; border-radius:12px; padding:14px 12px; text-align:center; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
              <div>
                <div style="width:44px; height:44px; border-radius:50%; border:1.5px solid #30363d; display:flex; align-items:center; justify-content:center; margin:0 auto 8px; font-size:20px;">✍️</div>
                <strong style="font-size:13px; color:#fff; display:block;">Add bio</strong>
                <span style="font-size:11px; color:#8b949e; display:block; margin-top:3px;">Tell your followers a little bit about yourself.</span>
              </div>
              <button id="onboardAddBioBtn" style="margin-top:12px; width:100%; padding:7px 0; border-radius:8px; border:none; background:#0095f6; color:#fff; font-size:12.5px; font-weight:600; cursor:pointer;">Add bio</button>
            </div>
          ` : ""}
          ${followingList.length === 0 ? `
            <div style="flex:0 0 156px; background:#12151a; border:1px solid #22262c; border-radius:12px; padding:14px 12px; text-align:center; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
              <div>
                <div style="width:44px; height:44px; border-radius:50%; border:1.5px solid #30363d; display:flex; align-items:center; justify-content:center; margin:0 auto 8px; font-size:20px;">👥</div>
                <strong style="font-size:13px; color:#fff; display:block;">Find people</strong>
                <span style="font-size:11px; color:#8b949e; display:block; margin-top:3px;">Follow friends to see their photos and loops.</span>
              </div>
              <button id="onboardFindPeopleBtn" style="margin-top:12px; width:100%; padding:7px 0; border-radius:8px; border:none; background:#0095f6; color:#fff; font-size:12.5px; font-weight:600; cursor:pointer;">Find people</button>
            </div>
          ` : ""}
        </div>
      </div>
    ` : "";

    let gridContent = "";
    if (mediaPosts.length === 0) {
      if (activeTab === "grid") {
        gridContent = `
          <div style="text-align:center; padding:38px 24px 16px;">
            <div style="margin-bottom:12px; display:flex; justify-content:center;">${SVGS.cameraCircle}</div>
            <div style="font-size:20px; font-weight:700; color:#f5f5f5; margin-bottom:6px;">Share photos</div>
            <div style="font-size:13px; color:#8b949e; line-height:1.4; max-width:250px; margin:0 auto 14px;">When you share photos, they will appear on your profile.</div>
             <button id="igShareFirstPhotoBtn" style="background:transparent; border:none; color:#0095f6; font-size:13.5px; font-weight:600; cursor:pointer;">Share your first photo</button>
          </div>
          ${onboardingHtml}
        `;
      } else {
        const emptyLabels = {
          reels: "Share your first reel with your followers.",
          reposts: "Posts you repost will appear here.",
          tagged: "When people tag you in photos, they'll appear here."
        };
        gridContent = `<div style="text-align:center; padding:52px 24px; color:#8b949e; font-size:13px;">${emptyLabels[activeTab]}</div>`;
      }
    } else {
      gridContent = `
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:2px;">
          ${mediaPosts.map((p) => `
            <div style="position:relative; aspect-ratio:3/4; background:#15181e; overflow:hidden;">
              <img src="${p.image}" style="width:100%; height:100%; object-fit:cover; display:block;">
              ${Array.isArray(p.carousel) && p.carousel.length > 1
                ? `<span style="position:absolute; top:7px; right:7px; color:#fff; font-size:13px; text-shadow:0 1px 4px #000;">❐</span>`
                : ""
              }
            </div>
          `).join("")}
        </div>
      `;
    }

    // Discover people strip when +👤 is toggled
    const otherUsers = (typeof users !== "undefined" && Array.isArray(users))
      ? users.filter((u) => u.handle.replace(/^@/, "").toLowerCase() !== handle.toLowerCase())
      : [];
    const discoverHtml = showDiscoverStrip ? `
      <div style="padding:0 0 14px 16px;">
        <div style="font-size:12.5px; font-weight:700; color:#f5f5f5; margin-bottom:8px;">Discover people</div>
        <div style="display:flex; gap:8px; overflow-x:auto; padding-right:16px; scrollbar-width:none;">
          ${otherUsers.slice(0, 8).map((u) => {
            const isFol = followingList.includes(u.handle);
            return `
              <div style="flex:0 0 130px; background:#12151a; border:1px solid #22262c; border-radius:10px; padding:12px 10px; text-align:center;">
                <div style="width:48px; height:48px; border-radius:50%; background:#22262c; color:#fff; font-weight:700; font-size:18px; display:flex; align-items:center; justify-content:center; margin:0 auto 6px;">${u.handle.replace("@", "")[0].toUpperCase()}</div>
                <strong style="font-size:12.5px; color:#fff; display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${u.handle.replace("@", "")}</strong>
                <span style="font-size:10.5px; color:#8b949e; display:block; margin:2px 0 8px;">Suggested for you</span>
                <button data-disc-fol="${u.handle}" style="width:100%; padding:6px 0; border-radius:7px; border:none; background:${isFol ? "#22262c" : "#0095f6"}; color:#fff; font-size:12px; font-weight:600; cursor:pointer;">${isFol ? "Following" : "Follow"}</button>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    ` : "";

    root.innerHTML = `
      <!-- Top Bar -->
      <div style="display:flex; align-items:center; justify-content:space-between; padding:12px 16px 8px; position:sticky; top:0; background:#0b0d10; z-index:20;">
        <button id="igProfCreateBtn" style="background:transparent; border:none; color:#fff; padding:2px; cursor:pointer; display:flex;">${SVGS.plus}</button>

        <div id="igProfUserDropdown" style="display:flex; align-items:center; gap:5px; cursor:pointer;">
          ${prefs.isPrivate ? `<span style="color:#fff; display:flex;">${SVGS.lock}</span>` : ""}
          <strong style="font-size:18px; font-weight:700; color:#fff; letter-spacing:-0.2px;">${handle}</strong>
          <span style="color:#fff; display:flex;">${SVGS.chevronDown}</span>
        </div>

        <div style="display:flex; align-items:center; gap:16px;">
          <button id="igProfThreadsBtn" style="background:transparent; border:none; color:#fff; padding:2px; cursor:pointer; display:flex;">${SVGS.threads}</button>
          <button id="igProfHamburgerBtn" style="background:transparent; border:none; color:#fff; padding:4px; cursor:pointer; display:flex;">${SVGS.menu}</button>
        </div>
      </div>

      <!-- DP + Note Bubble + Real Stats -->
      <div style="display:flex; align-items:center; padding:18px 16px 8px; gap:18px;">
        <div style="position:relative; width:84px; height:84px; flex-shrink:0;">
          <div id="igProfNoteBubble" style="position:absolute; top:-20px; left:50%; transform:translateX(-50%); background:#262a30; color:${noteText ? "#f5f5f5" : "#8b949e"}; font-size:10.5px; line-height:1.2; padding:5px 9px; border-radius:14px; min-width:56px; max-width:88px; text-align:center; box-shadow:0 4px 12px rgba(0,0,0,0.45); cursor:pointer; z-index:5; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
            ${noteText || "Note..."}
            <div style="position:absolute; bottom:-4px; left:18px; width:8px; height:8px; background:#262a30; border-radius:50%;"></div>
          </div>

          <div id="igProfDpTap" style="width:84px; height:84px; border-radius:50%; overflow:hidden; border:1.5px solid #262a30; cursor:pointer;">
            ${dpHtml}
          </div>

          <div id="igProfDpPlusBadge" style="position:absolute; bottom:0; right:0; width:24px; height:24px; border-radius:50%; background:#ffffff; color:#0b0d10; border:2.5px solid #0b0d10; display:flex; align-items:center; justify-content:center; font-size:16px; font-weight:800; cursor:pointer;">+</div>
        </div>

        <div style="flex:1;">
          ${displayName ? `<div id="igProfDisplayName" style="font-size:14px; font-weight:600; color:#fff; margin-bottom:8px; cursor:pointer;">${displayName}</div>` : ""}
          <div style="display:flex; justify-content:space-between; max-width:225px;">
            <div>
              <div style="font-size:16px; font-weight:700; color:#fff;">${allPosts.length}</div>
              <div style="font-size:12.5px; color:#e6edf3;">posts</div>
            </div>
            <div>
              <div style="font-size:16px; font-weight:700; color:#fff;">${followersList.length}</div>
              <div style="font-size:12.5px; color:#e6edf3;">followers</div>
            </div>
            <div>
              <div style="font-size:16px; font-weight:700; color:#fff;">${followingList.length}</div>
              <div style="font-size:12.5px; color:#e6edf3;">following</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bio & External Link (Only shown if user added them) -->
      ${(savedProf.bio || bioLink) ? `
        <div style="padding:2px 16px 10px;">
          ${savedProf.bio ? `<div style="font-size:13px; color:#e6edf3; margin-bottom:4px;">${savedProf.bio}</div>` : ""}
          ${bioLink ? `<div id="igProfBioLinkRow" style="display:inline-flex; align-items:center; gap:5px; color:#7ab8ff; font-size:13px; font-weight:500; cursor:pointer;">${SVGS.link}<span>${bioLink}</span></div>` : ""}
        </div>
      ` : `<div style="height:6px;"></div>`}

      <!-- Edit profile | Share profile | +👤 Buttons -->
      <div style="display:grid; grid-template-columns:1fr 1fr 36px; gap:6px; padding:0 16px 12px;">
        <button id="igExactEditBtn" style="padding:7px 0; border-radius:8px; border:none; background:#22262c; color:#fff; font-size:13px; font-weight:600; cursor:pointer;">Edit profile</button>
        <button id="igExactShareBtn" style="padding:7px 0; border-radius:8px; border:none; background:#22262c; color:#fff; font-size:13px; font-weight:600; cursor:pointer;">Share profile</button>
        <button id="igExactDiscoverBtn" style="border-radius:8px; border:none; background:${showDiscoverStrip ? "#363c46" : "#22262c"}; color:#fff; display:flex; align-items:center; justify-content:center; cursor:pointer;">${SVGS.addPerson}</button>
      </div>

      ${discoverHtml}

      <!-- Story Highlights Row (Starts clean with only + New for new accounts) -->
      <div style="display:flex; gap:14px; overflow-x:auto; padding:2px 16px 14px; scrollbar-width:none;">
        <div id="igExactNewHlBtn" style="flex:0 0 auto; width:64px; display:flex; flex-direction:column; align-items:center; cursor:pointer;">
          <div style="width:62px; height:62px; border-radius:50%; border:1.5px solid #30363d; display:flex; align-items:center; justify-content:center; color:#fff; font-size:24px; font-weight:300;">+</div>
          <span style="font-size:11.5px; color:#e6edf3; margin-top:5px;">New</span>
        </div>

        ${highlights.map((h) => `
          <div style="flex:0 0 auto; width:64px; display:flex; flex-direction:column; align-items:center;">
            <div style="width:62px; height:62px; border-radius:50%; padding:2px; border:1.5px solid #30363d; display:flex; align-items:center; justify-content:center; overflow:hidden;">
              <img src="${h.image}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">
            </div>
            <span style="font-size:12px; color:#e6edf3; margin-top:5px; max-width:62px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${h.title}</span>
          </div>
        `).join("")}
      </div>

      <!-- 4-Tab Icon Bar -->
      <div style="display:grid; grid-template-columns:1fr 1fr 1fr 1fr; border-bottom:1px solid #1e2229;">
        ${[
          { key: "grid", svg: SVGS.grid },
          { key: "reels", svg: SVGS.reels },
          { key: "reposts", svg: SVGS.repost },
          { key: "tagged", svg: SVGS.tagged }
        ].map((t) => `
          <button data-ig-ptab="${t.key}" style="padding:10px 0; background:transparent; border:none; border-bottom:2px solid ${activeTab === t.key ? "#ffffff" : "transparent"}; color:${activeTab === t.key ? "#ffffff" : "#7d8590"}; display:flex; align-items:center; justify-content:center; cursor:pointer;">
            ${t.svg}
          </button>
        `).join("")}
      </div>

      <!-- Grid or Fresh Instagram Empty State -->
      <div>${gridContent}</div>
    `;

    // Bind events cleanly without re-render interruption
    document.getElementById("igProfNoteBubble").onclick = () => {
      const next = prompt("Share a thought (Note):", noteText);
      if (next !== null) {
        setStore(`igUserNote_${handle}`, next.trim().slice(0, 45));
        renderExactInstagramProfile(true);
      }
    };

    const triggerDp = () => pickNewProfilePhoto(() => renderExactInstagramProfile(true));
    document.getElementById("igProfDpTap").onclick = triggerDp;
    document.getElementById("igProfDpPlusBadge").onclick = triggerDp;

    document.getElementById("igExactEditBtn").onclick = () => {
      openIgEditProfileModal(() => renderExactInstagramProfile(true));
    };

    document.getElementById("igExactShareBtn").onclick = () => {
      const url = window.location.origin + window.location.pathname;
      if (navigator.share) navigator.share({ title: `${fullHandle} on ZYLOOP`, url }).catch(() => {});
      else alert("Share your ZYLOOP profile link:\n" + url);
    };

    document.getElementById("igExactDiscoverBtn").onclick = () => {
      showDiscoverStrip = !showDiscoverStrip;
      renderExactInstagramProfile(true);
    };

    const openCreate = () => {
      const origPlus = document.getElementById("navAdd") || Array.from(document.querySelectorAll("button")).find((b) => b.textContent.trim() === "+");
      if (origPlus) origPlus.click();
    };
    document.getElementById("igProfCreateBtn").onclick = openCreate;
    const firstPhotoBtn = document.getElementById("igShareFirstPhotoBtn");
    if (firstPhotoBtn) firstPhotoBtn.onclick = openCreate;

    document.getElementById("igProfUserDropdown").onclick = () => {
      const sw = document.getElementById("zyloopAccSwitchBtn");
      if (sw) sw.click();
    };

    document.getElementById("igProfHamburgerBtn").onclick = () => {
      const settingsPage = document.getElementById("zyloopMasterSettingsPage");
      if (settingsPage) {
        settingsPage.style.display = "flex";
      }
    };

    document.getElementById("igExactNewHlBtn").onclick = () => {
      const hlInp = document.getElementById("newHighlightInput");
      if (hlInp) hlInp.click();
    };

    // Onboarding quick action buttons
    const obDp = document.getElementById("onboardAddDpBtn");
    if (obDp) obDp.onclick = triggerDp;
    const obBio = document.getElementById("onboardAddBioBtn");
    if (obBio) obBio.onclick = () => openIgEditProfileModal(() => renderExactInstagramProfile(true));
    const obFind = document.getElementById("onboardFindPeopleBtn");
    if (obFind) obFind.onclick = () => {
      showDiscoverStrip = true;
      renderExactInstagramProfile(true);
    };

    root.querySelectorAll("[data-disc-fol]").forEach((btn) => {
      btn.onclick = () => {
        const target = btn.getAttribute("data-disc-fol");
        let list = JSON.parse(getStore(`zyloopFollowing_${fullHandle}`, "[]"));
        if (list.includes(target)) list = list.filter((x) => x !== target);
        else list.push(target);
        setStore(`zyloopFollowing_${fullHandle}`, JSON.stringify(list));
        if (typeof toggleFollowUser === "function") toggleFollowUser(target);
        renderExactInstagramProfile(true);
      };
    });

    root.querySelectorAll("[data-ig-ptab]").forEach((btn) => {
      btn.onclick = () => {
        activeTab = btn.getAttribute("data-ig-ptab");
        renderExactInstagramProfile(true);
      };
    });
  }

  function updateNavDpThumb() {
    const profBtn = document.getElementById("navProfile");
    if (!profBtn) return;
    const handle = getHandle();
    const savedProf = JSON.parse(getStore(`zyloopProfile_@${handle}`, "{}"));
    profBtn.innerHTML = savedProf.dp
      ? `<img src="${savedProf.dp}" style="width:26px; height:26px; border-radius:50%; object-fit:cover; border:1.5px solid #fff;">`
      : `<div style="width:26px; height:26px; border-radius:50%; overflow:hidden; border:1.5px solid #fff;">${SVGS.defaultAvatar}</div>`;
  }

  // 3. EXACT INSTAGRAM BOTTOM NAVIGATION BAR
  function upgradeBottomBarToExactIg() {
    const nav = document.querySelector("nav, .bottom-nav");
    if (!nav || nav.dataset.exactIgNavDone) return;
    nav.dataset.exactIgNavDone = "1";

    const homeBtn = document.getElementById("navHome");
    const searchBtn = document.getElementById("navSearch");
    const addBtn = document.getElementById("navAdd");
    const reelsBtn = document.getElementById("navReels");
    const profBtn = document.getElementById("navProfile");

    if (homeBtn) homeBtn.innerHTML = SVGS.home;
    if (reelsBtn) reelsBtn.innerHTML = SVGS.reels;
    if (searchBtn) searchBtn.innerHTML = SVGS.search;
    updateNavDpThumb();

    if (addBtn) {
      addBtn.innerHTML = `
        <div style="position:relative; display:inline-flex;">
          ${SVGS.dm}
          <span style="position:absolute; top:-4px; right:-6px; background:#ff3040; color:#fff; font-size:10px; font-weight:700; min-width:16px; height:16px; border-radius:10px; display:flex; align-items:center; justify-content:center; padding:0 4px;">2</span>
        </div>
      `;
      addBtn.onclick = (e) => {
        e.stopImmediatePropagation();
        const msgBtn = document.querySelector("#openMessagesBtn, header button:last-child");
        if (msgBtn) msgBtn.click();
      };
    }

    // Exact Instagram bottom bar order: Home | Reels | DM | Search | Profile
    [homeBtn, reelsBtn, addBtn, searchBtn, profBtn].forEach((b) => {
      if (b) {
        nav.appendChild(b);
        b.addEventListener("click", () => setTimeout(() => renderExactInstagramProfile(true), 40));
      }
    });
  }

  setTimeout(() => {
    upgradeBottomBarToExactIg();
    renderExactInstagramProfile(true);
  }, 450);

  if (typeof renderFeed === "function") {
    const origRenderFeed = renderFeed;
    renderFeed = function () {
      origRenderFeed.apply(this, arguments);
      renderExactInstagramProfile(false);
    };
  }
})();
// =========================================================================
// ZYLOOP NATIVE INSTAGRAM RUNTIME ENGINE (60FPS TRANSITIONS, SCROLL MEMORY, LIVE USER SYNC)
// =========================================================================
(function () {
  // 1) NATIVE APP FEEL CSS (NO TEXT-SELECT POPUPS, 60FPS SLIDE ANIMATIONS, TAP FEEDBACK)
  let engineStyle = document.getElementById("zyloopNativeEngineCss");
  if (!engineStyle) {
    engineStyle = document.createElement("style");
    engineStyle.id = "zyloopNativeEngineCss";
    document.head.appendChild(engineStyle);
  }
  engineStyle.textContent = `
    html, body {
      overscroll-behavior-y: contain !important;
      overflow-x: hidden !important;
      -webkit-tap-highlight-color: transparent !important;
      scroll-behavior: smooth !important;
    }
    button, nav, .bottom-nav, header, .top-bar, .post-header, #igPixelPerfectProfile {
      -webkit-user-select: none !important;
      user-select: none !important;
      -webkit-touch-callout: none !important;
    }
    input, textarea {
      -webkit-user-select: text !important;
      user-select: text !important;
    }
    button:active {
      transform: scale(0.94) !important;
      opacity: 0.78 !important;
      transition: transform 0.08s ease, opacity 0.08s ease !important;
    }
    @keyframes igSlideInRight {
      from { transform: translateX(100%); opacity: 0.6; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes igSlideUpSheet {
      from { transform: translateY(100%); }
      to { transform: translateY(0); }
    }
    #zyloopMasterSettingsPage,
    #zyloopSubSettingPage,
    #igExactEditProfileModal,
    #zyloopOtherUserProfileModal,
    #zyloopFollowListSheet,
    #zyloopYourActivityModal,
    #zyloopSharedMediaModal,
    #zyloopAudioPageModal {
      animation: igSlideInRight 0.22s cubic-bezier(0.22, 1, 0.36, 1) !important;
      will-change: transform !important;
    }
    #igCommentsSheetBody {
      animation: igSlideUpSheet 0.24s cubic-bezier(0.22, 1, 0.36, 1) !important;
      will-change: transform !important;
    }
  `;

  // 2) INSTAGRAM TAB SCROLL MEMORY + TAP HOME TO SCROLL TOP & REFRESH
  const tabScrollPos = { home: 0, search: 0, reels: 0, profile: 0 };
  let activeNavKey = "home";

  function bindSmoothTabEngine() {
    const navMap = [
      { key: "home", el: document.getElementById("navHome") },
      { key: "search", el: document.getElementById("navSearch") },
      { key: "reels", el: document.getElementById("navReels") },
      { key: "profile", el: document.getElementById("navProfile") }
    ];

    navMap.forEach(({ key, el }) => {
      if (!el || el.dataset.engineTabBound) return;
      el.dataset.engineTabBound = "1";

      el.addEventListener("click", () => {
        if (activeNavKey === key && key === "home") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          if (typeof renderFeed === "function") setTimeout(renderFeed, 220);
          return;
        }
        tabScrollPos[activeNavKey] = window.scrollY;
        activeNavKey = key;
        setTimeout(() => {
          window.scrollTo({ top: tabScrollPos[key] || 0, behavior: "instant" });
        }, 30);
      }, true);
    });
  }

  // 3) REAL-TIME MULTI-USER DIRECTORY & FOLLOWERS SYNC FOR ALL NEW DOWNLOADS
  function syncCurrentUserToCloud() {
    if (typeof db === "undefined" || !db) return;
    if (typeof currentUser === "undefined" || !currentUser) return;

    const cleanHandle = currentUser.startsWith("@") ? currentUser : "@" + currentUser;
    const rawName = cleanHandle.replace(/^@/, "");
    const prof = JSON.parse(localStorage.getItem(`zyloopProfile_${cleanHandle}`) || "{}");
    const displayName = localStorage.getItem(`igDisplayName_${rawName}`) || rawName;

    db.collection("zyloop_users").doc(cleanHandle.toLowerCase()).set({
      handle: cleanHandle,
      name: displayName,
      bio: prof.bio || "",
      dp: prof.dp || "",
      updatedAt: Date.now()
    }, { merge: true }).catch(() => {});
  }

  function startRealtimeUsersAndFollowListener() {
    if (typeof db === "undefined" || !db) return;

    // Listen to all registered users so new downloads appear in Search & Discover live
    db.collection("zyloop_users").limit(60).onSnapshot((snap) => {
      if (typeof users === "undefined" || !Array.isArray(users)) return;
      snap.forEach((doc) => {
        const d = doc.data();
        if (!d || !d.handle) return;
        const idx = users.findIndex((u) => u.handle.toLowerCase() === d.handle.toLowerCase());
        if (idx === -1) {
          users.push({ handle: d.handle, bio: d.bio || "ZYLOOP Member", dp: d.dp || "" });
        } else {
          users[idx].bio = d.bio || users[idx].bio;
          if (d.dp) users[idx].dp = d.dp;
        }
      });
    }, () => {});

    // Listen to live followers/following updates for current user
    if (typeof currentUser !== "undefined" && currentUser) {
      const cleanHandle = currentUser.startsWith("@") ? currentUser : "@" + currentUser;
      db.collection("zyloop_follows").doc(cleanHandle.toLowerCase()).onSnapshot((doc) => {
        if (!doc.exists) return;
        const data = doc.data() || {};
        if (Array.isArray(data.followers)) {
          localStorage.setItem(`zyloopFollowers_${cleanHandle}`, JSON.stringify(data.followers));
        }
        if (Array.isArray(data.following)) {
          localStorage.setItem(`zyloopFollowing_${cleanHandle}`, JSON.stringify(data.following));
        }
      }, () => {});
    }
  }

  // Sync follow actions to Firestore in real time so target user's follower count updates live
  if (typeof toggleFollowUser === "function") {
    const origToggleFollow = toggleFollowUser;
    toggleFollowUser = function (targetHandle) {
      origToggleFollow.apply(this, arguments);
      if (typeof db === "undefined" || !db || typeof currentUser === "undefined" || !currentUser) return;

      const me = currentUser.startsWith("@") ? currentUser : "@" + currentUser;
      const target = targetHandle.startsWith("@") ? targetHandle : "@" + targetHandle;
      const myFollowing = JSON.parse(localStorage.getItem(`zyloopFollowing_${me}`) || "[]");
      const nowFollowing = myFollowing.includes(target);

      db.collection("zyloop_follows").doc(me.toLowerCase()).set({
        following: myFollowing
      }, { merge: true }).catch(() => {});

      const targetRef = db.collection("zyloop_follows").doc(target.toLowerCase());
      targetRef.get().then((doc) => {
        let fList = (doc.exists && Array.isArray(doc.data().followers)) ? doc.data().followers : [];
        if (nowFollowing && !fList.includes(me)) fList.push(me);
        if (!nowFollowing) fList = fList.filter((x) => x !== me);
        targetRef.set({ followers: fList }, { merge: true }).catch(() => {});
      }).catch(() => {});
    };
  }

  // 4) OPTIMIZE ALL IMAGES FOR SMOOTH 60FPS SCROLLING
  function optimizeImagesAsync() {
    document.querySelectorAll("img").forEach((img) => {
      if (!img.hasAttribute("loading")) img.setAttribute("loading", "lazy");
      if (!img.hasAttribute("decoding")) img.setAttribute("decoding", "async");
    });
  }

  setTimeout(() => {
    bindSmoothTabEngine();
    syncCurrentUserToCloud();
    startRealtimeUsersAndFollowListener();
    optimizeImagesAsync();
  }, 700);

  if (typeof renderFeed === "function") {
    const prevRender = renderFeed;
    renderFeed = function () {
      prevRender.apply(this, arguments);
      optimizeImagesAsync();
    };
  }
})();
  
// DIRECT ☰ MENU OPENER (WORKS EVEN IF SETTINGS.JS IS CACHED)
(function () {
  function openSettingsNow(e) {
    const btn = e.target && e.target.closest("#igProfHamburgerBtn, #igTopMenuBtn, #igMenuDrawerBtn");
    if (!btn) return;
    e.stopPropagation();

    if (typeof window.openZyloopMasterSettings === "function") {
      window.openZyloopMasterSettings();
      return;
    }

    const existing = document.getElementById("zyloopMasterSettingsPage");
    if (existing) {
      existing.style.display = "flex";
      return;
    }

    // Direct fallback full Settings and Activity screen
    const page = document.createElement("div");
    page.id = "zyloopMasterSettingsPage";
    page.style.cssText = "position:fixed; inset:0; background:#0b0d10; z-index:10005; display:flex; flex-direction:column; overflow-y:auto; color:#f5f5f5;";
    const groups = [
      { h: "How you use ZYLOOP", items: ["Saved", "Archive", "Your activity", "Notifications", "Time management", "ZYLOOP for tablets"] },
      { h: "Subscriptions", items: ["ZYLOOP Plus", "Meta One"] },
      { h: "Who can see your content", items: ["Profile privacy", "Close Friends", "Crossposting", "Blocked", "Story, live and location", "Activity in Friends feed"] },
      { h: "How others can interact with you", items: ["Messages and story replies", "Tags and mentions", "Comments", "Sharing", "Avatar interactions", "Restricted", "Limit interactions", "Hidden Words", "Follow and invite friends"] },
      { h: "What you see", items: ["Favorites", "Muted", "Content preferences", "Like and share counts"] },
      { h: "Your app and media", items: ["Device permissions", "Archiving and downloading", "Accessibility", "Language and translations", "Data usage and media quality", "App website permissions"] },
      { h: "Family Center", items: ["Supervision for Teen Accounts"] },
      { h: "Your insights and tools", items: ["Profile type and tools"] },
      { h: "Your orders and fundraisers", items: ["Orders and payments"] },
      { h: "More info and support", items: ["Help", "Privacy Center", "Profile status", "About"] },
      { h: "Also from ZYLOOP", items: ["ZYLOOP AI", "Threads", "Edits", "More from ZYLOOP"] }
    ];

    page.innerHTML = `
      <div style="display:flex; align-items:center; gap:16px; padding:14px 16px; position:sticky; top:0; background:#0b0d10; border-bottom:1px solid #16191e; z-index:10;">
        <button id="fbCloseSettingsBtn" style="background:transparent; border:none; color:#fff; font-size:20px; cursor:pointer;">←</button>
        <strong style="font-size:18px;">Settings and activity</strong>
      </div>
      ${groups.map((g) => `
        <div style="border-bottom:6px solid #13161b; padding:8px 0;">
          <div style="padding:8px 16px 6px; font-size:12.5px; font-weight:700; color:#8b949e;">${g.h}</div>
          ${g.items.map((label) => `
            <div data-fb-item="${label}" style="display:flex; align-items:center; justify-content:space-between; padding:13px 16px; cursor:pointer;">
              <span style="font-size:14.5px; color:#f5f5f5;">${label}</span>
              <span style="color:#7d8590; font-size:16px;">›</span>
            </div>
          `).join("")}
        </div>
      `).join("")}
      <div style="padding:14px 16px 36px;">
        <div style="font-size:12.5px; font-weight:700; color:#8b949e; margin-bottom:12px;">Login</div>
        <div id="fbAddProfBtn" style="font-size:14.5px; font-weight:600; color:#3897f0; padding:10px 0; cursor:pointer;">Add profile</div>
        <div id="fbLogoutBtn" style="font-size:14.5px; font-weight:600; color:#f85149; padding:10px 0; cursor:pointer;">Log out</div>
      </div>
    `;
    document.body.appendChild(page);
    document.getElementById("fbCloseSettingsBtn").onclick = () => { page.style.display = "none"; };
    document.getElementById("fbAddProfBtn").onclick = () => {
      page.style.display = "none";
      document.getElementById("zyloopAccSwitchBtn")?.click();
    };
    document.getElementById("fbLogoutBtn").onclick = () => {
      page.style.display = "none";
      Array.from(document.querySelectorAll("button")).find((b) => b.textContent.trim() === "Log Out")?.click();
    };
  }

  document.addEventListener("click", openSettingsNow, true);
})();

