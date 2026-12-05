// ZYLOOP 1:1 EXACT INSTAGRAM PROFILE & NAVIGATION CLONE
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
    home: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1V9.5z"/></svg>`,
    dm: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    search: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7.5"/><line x1="20.5" y1="20.5" x2="16.35" y2="16.35"/></svg>`
  };

  function getHandle() {
    if (typeof currentUser !== "undefined" && currentUser) return currentUser.replace(/^@/, "");
    return "jagadeeshe";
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

  // 2. FIND PROFILE CONTAINER RELIABLY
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

  let activeTab = "grid"; // grid | reels | reposts | tagged

  function renderExactInstagramProfile() {
    const container = findProfileScreenContainer();
    if (!container) return;

    // Hide old ZYLOOP header when Profile tab is active so IG Profile top bar sits cleanly at top
    const topHeader = document.querySelector("header, .top-bar, .app-header");
    const isProfileVisible = getComputedStyle(container).display !== "none" && !container.classList.contains("hidden");
    if (topHeader) {
      topHeader.style.display = isProfileVisible ? "none" : "";
    }

    // Hide legacy children inside profile container
    Array.from(container.children).forEach((ch) => {
      if (ch.id !== "igPixelPerfectProfile") ch.style.display = "none";
    });

    let root = document.getElementById("igPixelPerfectProfile");
    if (!root) {
      root = document.createElement("div");
      root.id = "igPixelPerfectProfile";
      root.style.cssText = "width:100%; min-height:100vh; background:#0b0d10; padding-bottom:72px;";
      container.appendChild(root);
    }

    const handle = getHandle();
    const fullHandle = "@" + handle;
    const savedProf = JSON.parse(getStore(`zyloopProfile_${fullHandle}`, "{}"));
    const noteText = getStore(`igUserNote_${handle}`, "Keep the music coming...");
    const displayName = getStore(`igDisplayName_${handle}`, "❤️");
    const bioLink = getStore(`igBioLink_${handle}`, "youtube.com/@CAPCUT_EFXX");
    const highlights = JSON.parse(getStore(`zyloopHighlights_${fullHandle}`, "[]"));
    const allPosts = (typeof posts !== "undefined" && Array.isArray(posts))
      ? posts.filter((p) => p.user && p.user.replace(/^@/, "").toLowerCase() === handle.toLowerCase())
      : [];
    const mediaPosts = allPosts.filter((p) => p.image);

    const dpHtml = savedProf.dp
      ? `<img src="${savedProf.dp}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">`
      : `<div style="width:100%; height:100%; border-radius:50%; background:linear-gradient(135deg,#1f2937,#111827); display:flex; align-items:center; justify-content:center; font-size:30px; font-weight:700; color:#fff;">${handle[0].toUpperCase()}</div>`;

    // Sample highlights fallback so it looks rich right away, plus user's own highlights
    const displayHighlights = highlights.length > 0
      ? highlights
      : [
          { title: "🫀", image: "" },
          { title: "🚀", image: "" },
          { title: "🕊️", image: "" }
        ];

    let gridContent = "";
    if (mediaPosts.length === 0) {
      const emptyLabels = {
        grid: "Share photos to fill your 3-column grid",
        reels: "No reels shared yet",
        reposts: "No reposts yet",
        tagged: "Photos you're tagged in will appear here"
      };
      gridContent = `<div style="text-align:center; padding:48px 20px; color:#7d8590; font-size:13px;">${emptyLabels[activeTab]}</div>`;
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

    root.innerHTML = `
      <!-- Top Bar: + | 🔒 username ⌄ | @ ☰ -->
      <div style="display:flex; align-items:center; justify-content:space-between; padding:12px 16px 8px; position:sticky; top:0; background:#0b0d10; z-index:20;">
        <button id="igProfCreateBtn" style="background:transparent; border:none; color:#fff; padding:2px; cursor:pointer; display:flex;">${SVGS.plus}</button>

        <div id="igProfUserDropdown" style="display:flex; align-items:center; gap:5px; cursor:pointer;">
          <span style="color:#fff; display:flex;">${SVGS.lock}</span>
          <strong style="font-size:18px; font-weight:700; color:#fff; letter-spacing:-0.2px;">${handle}</strong>
          <span style="color:#fff; display:flex;">${SVGS.chevronDown}</span>
        </div>

        <div style="display:flex; align-items:center; gap:16px;">
          <button id="igProfThreadsBtn" style="background:transparent; border:none; color:#fff; padding:2px; cursor:pointer; display:flex;">${SVGS.threads}</button>
          <button id="igProfHamburgerBtn" style="background:transparent; border:none; color:#fff; padding:2px; cursor:pointer; display:flex;">${SVGS.menu}</button>
        </div>
      </div>

      <!-- DP with Floating Note Bubble + Right Name & Stats -->
      <div style="display:flex; align-items:center; padding:18px 16px 8px; gap:18px;">
        <div style="position:relative; width:84px; height:84px; flex-shrink:0;">
          <!-- Floating Note Bubble -->
          <div id="igProfNoteBubble" style="position:absolute; top:-22px; left:50%; transform:translateX(-50%); background:#262a30; color:#e6edf3; font-size:10.5px; line-height:1.2; padding:5px 9px; border-radius:14px; width:86px; text-align:center; box-shadow:0 4px 12px rgba(0,0,0,0.5); cursor:pointer; z-index:5;">
            ${noteText}
            <div style="position:absolute; bottom:-4px; left:22px; width:8px; height:8px; background:#262a30; border-radius:50%;"></div>
          </div>

          <!-- Circular DP -->
          <div id="igProfDpTap" style="width:84px; height:84px; border-radius:50%; overflow:hidden; border:1.5px solid #262a30; cursor:pointer;">
            ${dpHtml}
          </div>

          <!-- White + Badge -->
          <div id="igProfDpPlusBadge" style="position:absolute; bottom:0; right:0; width:24px; height:24px; border-radius:50%; background:#ffffff; color:#0b0d10; border:2.5px solid #0b0d10; display:flex; align-items:center; justify-content:center; font-size:16px; font-weight:800; cursor:pointer;">+</div>
        </div>

        <!-- Display Name + Stats -->
        <div style="flex:1;">
          <div id="igProfDisplayName" style="font-size:14px; font-weight:600; color:#fff; margin-bottom:8px; cursor:pointer;">${displayName}</div>
          <div style="display:flex; justify-content:space-between; max-width:225px;">
            <div>
              <div style="font-size:16px; font-weight:700; color:#fff;">${allPosts.length}</div>
              <div style="font-size:12.5px; color:#e6edf3;">posts</div>
            </div>
            <div>
              <div style="font-size:16px; font-weight:700; color:#fff;">128</div>
              <div style="font-size:12.5px; color:#e6edf3;">followers</div>
            </div>
            <div>
              <div style="font-size:16px; font-weight:700; color:#fff;">84</div>
              <div style="font-size:12.5px; color:#e6edf3;">following</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bio & Blue Link -->
      <div style="padding:2px 16px 12px;">
        <div style="font-size:13px; color:#e6edf3; margin-bottom:4px;">${savedProf.bio || "Owner of ZYLOOP"}</div>
        <div id="igProfBioLinkRow" style="display:inline-flex; align-items:center; gap:5px; color:#7ab8ff; font-size:13px; font-weight:500; cursor:pointer;">
          ${SVGS.link}
          <span>${bioLink}</span>
        </div>
      </div>

      <!-- Edit profile | Share profile | +👤 Buttons -->
      <div style="display:grid; grid-template-columns:1fr 1fr 36px; gap:6px; padding:0 16px 14px;">
        <button id="igExactEditBtn" style="padding:7px 0; border-radius:8px; border:none; background:#22262c; color:#fff; font-size:13px; font-weight:600; cursor:pointer;">Edit profile</button>
        <button id="igExactShareBtn" style="padding:7px 0; border-radius:8px; border:none; background:#22262c; color:#fff; font-size:13px; font-weight:600; cursor:pointer;">Share profile</button>
        <button id="igExactDiscoverBtn" style="border-radius:8px; border:none; background:#22262c; color:#fff; display:flex; align-items:center; justify-content:center; cursor:pointer;">${SVGS.addPerson}</button>
      </div>

      <!-- Story Highlights Row -->
      <div style="display:flex; gap:14px; overflow-x:auto; padding:2px 16px 14px; scrollbar-width:none;">
        <div id="igExactNewHlBtn" style="flex:0 0 auto; width:64px; display:flex; flex-direction:column; align-items:center; cursor:pointer;">
          <div style="width:62px; height:62px; border-radius:50%; border:1.5px solid #30363d; display:flex; align-items:center; justify-content:center; color:#fff; font-size:24px; font-weight:300;">+</div>
          <span style="font-size:11.5px; color:#e6edf3; margin-top:5px;">New</span>
        </div>

        ${displayHighlights.map((h) => `
          <div style="flex:0 0 auto; width:64px; display:flex; flex-direction:column; align-items:center;">
            <div style="width:62px; height:62px; border-radius:50%; padding:2px; border:1.5px solid #30363d; display:flex; align-items:center; justify-content:center; overflow:hidden;">
              ${h.image
                ? `<img src="${h.image}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">`
                : `<div style="width:100%; height:100%; border-radius:50%; background:#161b22;"></div>`
              }
            </div>
            <span style="font-size:12px; color:#e6edf3; margin-top:5px; max-width:62px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${h.title}</span>
          </div>
        `).join("")}
      </div>

      <!-- 4-Tab Icon Bar (Grid | Reels | Reposts | Tagged) -->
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

      <!-- 3-Column Photo Grid -->
      <div>${gridContent}</div>
    `;

    // Bind interactive actions
    document.getElementById("igProfNoteBubble").onclick = () => {
      const next = prompt("Share a thought (Note):", noteText);
      if (next !== null && next.trim()) {
        setStore(`igUserNote_${handle}`, next.trim().slice(0, 45));
        renderExactInstagramProfile();
      }
    };

    document.getElementById("igProfDisplayName").onclick = () => {
      const next = prompt("Edit display name / emoji:", displayName);
      if (next !== null) {
        setStore(`igDisplayName_${handle}`, next.trim() || handle);
        renderExactInstagramProfile();
      }
    };

    document.getElementById("igProfBioLinkRow").onclick = () => {
      const next = prompt("Edit bio link:", bioLink);
      if (next !== null && next.trim()) {
        setStore(`igBioLink_${handle}`, next.trim());
        renderExactInstagramProfile();
      }
    };

    const triggerDpUpload = () => {
      const inp = document.getElementById("editDpInput");
      if (inp) inp.click();
      else document.getElementById("igExactEditBtn").click();
    };
    document.getElementById("igProfDpTap").onclick = triggerDpUpload;
    document.getElementById("igProfDpPlusBadge").onclick = triggerDpUpload;

    document.getElementById("igExactEditBtn").onclick = () => {
      const origEdit = Array.from(container.querySelectorAll("button")).find((b) => b.textContent.trim() === "Edit Profile");
      if (origEdit) origEdit.click();
    };

    document.getElementById("igExactShareBtn").onclick = () => {
      const url = window.location.href;
      if (navigator.share) navigator.share({ title: `${fullHandle} on ZYLOOP`, url }).catch(() => {});
      else alert("Profile link: " + url);
    };

    document.getElementById("igProfCreateBtn").onclick = () => {
      const origPlus = Array.from(document.querySelectorAll("button")).find((b) => b.textContent.trim() === "+");
      if (origPlus) origPlus.click();
    };

    document.getElementById("igProfUserDropdown").onclick = () => {
      const sw = document.getElementById("zyloopAccSwitchBtn");
      if (sw) sw.click();
    };

    document.getElementById("igProfHamburgerBtn").onclick = () => {
      const sheet = document.getElementById("zyloopIgSettingsSheet");
      if (sheet) {
        sheet.classList.remove("hidden");
      } else {
        const origLogout = Array.from(container.querySelectorAll("button")).find((b) => b.textContent.trim() === "Log Out");
        if (origLogout && confirm("Log out of ZYLOOP?")) origLogout.click();
      }
    };

    document.getElementById("igExactNewHlBtn").onclick = () => {
      const hlInp = document.getElementById("newHighlightInput");
      if (hlInp) hlInp.click();
    };

    root.querySelectorAll("[data-ig-ptab]").forEach((btn) => {
      btn.onclick = () => {
        activeTab = btn.getAttribute("data-ig-ptab");
        renderExactInstagramProfile();
      };
    });
  }

  // 3. EXACT INSTAGRAM BOTTOM NAVIGATION BAR (Home | Reels | DM | Search | DP)
  function upgradeBottomBarToExactIg() {
    const nav = document.querySelector("nav, .bottom-nav");
    if (!nav || nav.dataset.exactIgNavDone) return;
    const btns = Array.from(nav.querySelectorAll("button"));
    if (btns.length < 4) return;
    nav.dataset.exactIgNavDone = "1";

    const homeBtn = btns.find((b) => b.textContent.toLowerCase().includes("home")) || btns[0];
    const searchBtn = btns.find((b) => b.textContent.toLowerCase().includes("search")) || btns[1];
    const createBtn = btns.find((b) => b.textContent.trim() === "+") || btns[2];
    const reelsBtn = btns.find((b) => b.textContent.toLowerCase().includes("reel")) || btns[3];
    const profBtn = btns.find((b) => b.textContent.toLowerCase().includes("profil")) || btns[4];

    const handle = getHandle();
    const savedProf = JSON.parse(getStore(`zyloopProfile_@${handle}`, "{}"));
    const dpThumb = savedProf.dp
      ? `<img src="${savedProf.dp}" style="width:26px; height:26px; border-radius:50%; object-fit:cover; border:1.5px solid #fff;">`
      : `<div style="width:26px; height:26px; border-radius:50%; background:#22262c; border:1.5px solid #fff; color:#fff; font-size:12px; font-weight:700; display:flex; align-items:center; justify-content:center;">${handle[0].toUpperCase()}</div>`;

    if (homeBtn) homeBtn.innerHTML = SVGS.home;
    if (reelsBtn) reelsBtn.innerHTML = SVGS.reels;
    if (searchBtn) searchBtn.innerHTML = SVGS.search;
    if (profBtn) profBtn.innerHTML = dpThumb;

    // Turn center + button into Instagram DM paper-plane icon with red badge, matching Screenshot 2
    if (createBtn) {
      createBtn.innerHTML = `
        <div style="position:relative; display:inline-flex;">
          ${SVGS.dm}
          <span style="position:absolute; top:-4px; right:-6px; background:#ff3040; color:#fff; font-size:10px; font-weight:700; min-width:16px; height:16px; border-radius:10px; display:flex; align-items:center; justify-content:center; padding:0 4px;">2</span>
        </div>
      `;
      createBtn.onclick = (e) => {
        e.stopImmediatePropagation();
        const msgBtn = document.querySelector("#openMessagesBtn, header button:last-child");
        if (msgBtn) msgBtn.click();
      };
    }

    // Reorder bottom nav to exact Instagram order: Home | Reels | DM | Search | Profile
    [homeBtn, reelsBtn, createBtn, searchBtn, profBtn].forEach((b) => {
      if (b) {
        nav.appendChild(b);
        b.addEventListener("click", () => setTimeout(renderExactInstagramProfile, 40));
      }
    });
  }

  setInterval(() => {
    upgradeBottomBarToExactIg();
    renderExactInstagramProfile();
  }, 600);
})();
