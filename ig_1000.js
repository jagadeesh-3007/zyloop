// ZYLOOP IG_1000.JS — 1000% PIXEL-PERFECT INSTAGRAM HOME, STORIES, DM NOTES, EXPLORE & CREATE
(function () {
  const IG_ICONS = {
    heart: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    heartFill: `<svg width="24" height="24" viewBox="0 0 24 24" fill="#ff3040" stroke="#ff3040" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    comment: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    share: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    bookmark: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    bookmarkFill: `<svg width="24" height="24" viewBox="0 0 24 24" fill="#ffffff" stroke="#ffffff" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    messenger: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><polyline points="8 12 11 9.5 13 12 16 9.5"/></svg>`,
    camera: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8b949e" stroke-width="1.9" stroke-linecap="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    plus: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="5"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
    reelsSmall: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="4"/><polygon points="10 8.5 16 12 10 15.5 10 8.5" fill="#ffffff" stroke="none"/></svg>`,
    verified: `<svg width="14" height="14" viewBox="0 0 24 24" fill="#0095f6"><path d="M12 2l2.9 2.1 3.5-.3 1.1 3.3 3.1 1.7-.8 3.4.8 3.4-3.1 1.7-1.1 3.3-3.5-.3L12 22l-2.9-2.1-3.5.3-1.1-3.3-3.1-1.7.8-3.4-.8-3.4 3.1-1.7 1.1-3.3 3.5.3L12 2zm-1.4 13.4l5.6-5.6-1.4-1.4-4.2 4.2-2.1-2.1-1.4 1.4 3.5 3.5z"/></svg>`
  };

  function getMe() {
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

  // =========================================================================
  // 1) GLOBAL 100% INSTAGRAM #0B0D10 OLED SKIN (OVERRIDES ALL LEGACY STYLES)
  // =========================================================================
  let skin = document.getElementById("ig1000GlobalSkin");
  if (!skin) {
    skin = document.createElement("style");
    skin.id = "ig1000GlobalSkin";
    document.head.appendChild(skin);
  }
  skin.textContent = `
    body, .app-container, main, section, .modal-card, .chat-room, #feed {
      background: #0b0d10 !important;
      color: #f5f5f5 !important;
    }
    .post {
      background: #0b0d10 !important;
      border: none !important;
      border-bottom: 1px solid #16191f !important;
      border-radius: 0 !important;
      margin: 0 0 6px 0 !important;
      padding: 0 0 10px 0 !important;
      box-shadow: none !important;
    }
    .post-header {
      padding: 10px 12px !important;
      background: #0b0d10 !important;
    }
    .post-img {
      border-radius: 0 !important;
      width: 100% !important;
      max-height: 520px !important;
      object-fit: cover !important;
    }
    #zyloopStoriesBar {
      background: #0b0d10 !important;
      border-bottom: 1px solid #16191f !important;
      padding: 10px 12px 12px !important;
      gap: 14px !important;
    }
    .ig-rainbow-ring {
      background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%) !important;
      padding: 2.5px !important;
      border-radius: 50% !important;
    }
    .ig-seen-ring {
      background: #2b303a !important;
      padding: 2px !important;
      border-radius: 50% !important;
    }
    @keyframes igProgressFill {
      from { width: 0%; }
      to { width: 100%; }
    }
  `;

  // =========================================================================
  // 2) AUTHENTIC INSTAGRAM HOME TOP HEADER (ZYLOOP ▾ | + | ♡ | MESSENGER)
  // =========================================================================
  function upgradeHomeTopHeader() {
    const header = document.querySelector("header, .top-bar, .app-header");
    if (!header || header.dataset.ig1000HeaderDone) return;
    header.dataset.ig1000HeaderDone = "1";

    header.style.cssText = "display:flex; align-items:center; justify-content:space-between; padding:10px 14px; background:#0b0d10; border-bottom:1px solid #16191f; position:sticky; top:0; z-index:40;";

    header.innerHTML = `
      <div id="ig1000HomeLogoBtn" style="display:flex; align-items:center; gap:5px; cursor:pointer;">
        <span style="font-family:'Brush Script MT','Segoe Script',cursive,sans-serif; font-size:26px; font-weight:700; letter-spacing:0.4px; color:#ffffff;">ZYLOOP</span>
        <span style="font-size:13px; color:#fff; margin-top:2px;">▾</span>
      </div>

      <div style="display:flex; align-items:center; gap:18px;">
        <button id="ig1000HeaderPlusBtn" title="Create" style="background:transparent; border:none; color:#fff; padding:2px; display:flex; cursor:pointer;">${IG_ICONS.plus}</button>
        <button id="ig1000HeaderHeartBtn" title="Notifications" style="position:relative; background:transparent; border:none; color:#fff; padding:2px; display:flex; cursor:pointer;">
          ${IG_ICONS.heart}
          <span style="position:absolute; top:1px; right:0px; width:8px; height:8px; border-radius:50%; background:#ff3040; border:1.5px solid #0b0d10;"></span>
        </button>
        <button id="ig1000HeaderDmBtn" title="Messages" style="position:relative; background:transparent; border:none; color:#fff; padding:2px; display:flex; cursor:pointer;">
          ${IG_ICONS.messenger}
          <span style="position:absolute; top:-4px; right:-6px; background:#ff3040; color:#fff; font-size:10px; font-weight:700; min-width:16px; height:16px; border-radius:10px; display:flex; align-items:center; justify-content:center; padding:0 4px;">2</span>
        </button>
      </div>
    `;

    document.getElementById("ig1000HomeLogoBtn").onclick = (e) => {
      e.stopPropagation();
      const menu = document.getElementById("zyloopFeedFilterMenu");
      if (menu) menu.style.display = menu.style.display === "flex" ? "none" : "flex";
    };

    document.getElementById("ig1000HeaderPlusBtn").onclick = openInstagramCreateSheet;
    document.getElementById("ig1000HeaderHeartBtn").onclick = () => {
      const notifModal = document.getElementById("zyloopNotifModal");
      if (notifModal) notifModal.classList.remove("hidden");
    };
    document.getElementById("ig1000HeaderDmBtn").onclick = () => {
      const dmBtn = document.getElementById("navAdd");
      if (dmBtn) dmBtn.click();
    };
  }

  // =========================================================================
  // 3) INSTAGRAM "CREATE" BOTTOM SHEET (REEL | POST | STORY | LIVE)
  // =========================================================================
  function openInstagramCreateSheet() {
    let sheet = document.getElementById("ig1000CreateBottomSheet");
    if (!sheet) {
      sheet = document.createElement("div");
      sheet.id = "ig1000CreateBottomSheet";
      sheet.style.cssText = "position:fixed; inset:0; background:rgba(0,0,0,0.68); z-index:10010; display:none; flex-direction:column; justify-content:flex-end;";
      document.body.appendChild(sheet);
      sheet.onclick = (e) => { if (e.target === sheet) sheet.style.display = "none"; };
    }

    sheet.innerHTML = `
      <div style="background:#1c1f26; border-top-left-radius:18px; border-top-right-radius:18px; padding:10px 0 24px; color:#f5f5f5;">
        <div style="width:36px; height:4px; background:#484f58; border-radius:4px; margin:0 auto 10px;"></div>
        <div style="text-align:center; font-size:15px; font-weight:700; padding-bottom:10px; border-bottom:1px solid #2b303a;">Create</div>

        <div data-create-opt="reel" style="display:flex; align-items:center; gap:14px; padding:14px 18px; border-bottom:1px solid #262a33; cursor:pointer;">
          <span style="font-size:20px;">🎬</span>
          <span style="font-size:15px; font-weight:500;">Reel</span>
        </div>
        <div data-create-opt="post" style="display:flex; align-items:center; gap:14px; padding:14px 18px; border-bottom:1px solid #262a33; cursor:pointer;">
          <span style="font-size:20px;">⊞</span>
          <span style="font-size:15px; font-weight:500;">Post</span>
        </div>
        <div data-create-opt="story" style="display:flex; align-items:center; gap:14px; padding:14px 18px; border-bottom:1px solid #262a33; cursor:pointer;">
          <span style="font-size:20px;">⭕</span>
          <span style="font-size:15px; font-weight:500;">Story</span>
        </div>
        <div data-create-opt="live" style="display:flex; align-items:center; gap:14px; padding:14px 18px; cursor:pointer;">
          <span style="font-size:20px;">📡</span>
          <span style="font-size:15px; font-weight:500;">Live</span>
        </div>
      </div>
    `;

    sheet.style.display = "flex";
    sheet.querySelectorAll("[data-create-opt]").forEach((row) => {
      row.onclick = () => {
        const mode = row.getAttribute("data-create-opt");
        sheet.style.display = "none";
        if (mode === "story") {
          const sInp = document.getElementById("zyloopStoryInput") || document.getElementById("storyFileInput");
          if (sInp) sInp.click();
        } else if (mode === "live") {
          document.getElementById("zyloopGoLiveTile")?.click();
        } else {
          const createSection = document.querySelector("#createSection, .create-post-card, #postCaption")?.closest("section, div");
          if (createSection) {
            createSection.classList.remove("hidden");
            createSection.style.display = "block";
            createSection.scrollIntoView({ behavior: "smooth" });
          }
        }
      };
    });
  }

  // =========================================================================
  // 4) FEED POST CARDS 1:1 INSTAGRAM POLISH + RAINBOW STORY RINGS
  // =========================================================================
  function polishStoriesAndFeedCards() {
    const me = getMe();
    const fullMe = "@" + me;
    const myProf = JSON.parse(getStore(`zyloopProfile_${fullMe}`, "{}"));
    const savedList = JSON.parse(getStore(`zyloopSaved_${fullMe}`, "[]"));
    const prefs = JSON.parse(getStore(`zyloopFullPrefs_${me}`, "{}"));

    // Rainbow rings on Stories bar
    const sBar = document.getElementById("zyloopStoriesBar");
    if (sBar) {
      Array.from(sBar.children).forEach((tile, idx) => {
        const ring = tile.querySelector("div");
        if (!ring || tile.id === "zyloopGoLiveTile") return;
        if (idx === 0) {
          ring.style.background = "#1c2026";
          ring.style.border = "1.5px solid #30363d";
        } else {
          ring.classList.add("ig-rainbow-ring");
        }
      });
    }

    // Feed Post cards 1:1 styling
    if (typeof feed === "undefined" || !feed) return;
    feed.querySelectorAll(".post").forEach((card) => {
      const postId = Number(card.dataset.postId);
      if (!postId) return;
      const postObj = (typeof posts !== "undefined" && Array.isArray(posts)) ? posts.find((p) => p.id === postId) : null;
      if (!postObj) return;

      // Upgrade action buttons to crisp Instagram SVGs
      const actionsRow = card.querySelector(".post-actions, .ig-actions-row");
      if (actionsRow && !actionsRow.dataset.ig1000Icons) {
        actionsRow.dataset.ig1000Icons = "1";
        actionsRow.style.cssText = "display:flex; align-items:center; justify-content:space-between; padding:10px 12px 6px;";
        const isSaved = savedList.some((s) => s.id === postId);

        actionsRow.innerHTML = `
          <div style="display:flex; align-items:center; gap:16px;">
            <button class="ig1000-like-btn" style="background:transparent; border:none; color:${postObj.liked ? "#ff3040" : "#ffffff"}; padding:0; display:flex; cursor:pointer;">
              ${postObj.liked ? IG_ICONS.heartFill : IG_ICONS.heart}
            </button>
            <button class="ig1000-cmt-btn" style="background:transparent; border:none; color:#ffffff; padding:0; display:flex; cursor:pointer;">
              ${IG_ICONS.comment}
            </button>
            <button class="ig1000-share-btn" style="background:transparent; border:none; color:#ffffff; padding:0; display:flex; cursor:pointer;">
              ${IG_ICONS.share}
            </button>
          </div>
          <button class="ig1000-save-btn" style="background:transparent; border:none; color:#ffffff; padding:0; display:flex; cursor:pointer;">
            ${isSaved ? IG_ICONS.bookmarkFill : IG_ICONS.bookmark}
          </button>
        `;

        actionsRow.querySelector(".ig1000-like-btn").onclick = () => {
          if (typeof toggleLike === "function") toggleLike(postId);
        };
        actionsRow.querySelector(".ig1000-cmt-btn").onclick = () => {
          const oldCmt = card.querySelector(".ig-svg-comment-btn") || card.querySelector("button");
          if (oldCmt) oldCmt.click();
        };
        actionsRow.querySelector(".ig1000-share-btn").onclick = () => {
          const oldShare = card.querySelector(".ig-svg-share-btn");
          if (oldShare) oldShare.click();
          else if (navigator.share) navigator.share({ title: `${postObj.user} on ZYLOOP`, text: postObj.caption || "" }).catch(() => {});
        };
        actionsRow.querySelector(".ig1000-save-btn").onclick = function () {
          let curSaved = JSON.parse(getStore(`zyloopSaved_${fullMe}`, "[]"));
          const exists = curSaved.some((s) => s.id === postId);
          if (exists) {
            curSaved = curSaved.filter((s) => s.id !== postId);
            this.innerHTML = IG_ICONS.bookmark;
          } else {
            curSaved.unshift({ id: postId, image: postObj.image || "", caption: postObj.caption || "", user: postObj.user });
            this.innerHTML = IG_ICONS.bookmarkFill;
          }
          setStore(`zyloopSaved_${fullMe}`, JSON.stringify(curSaved));
        };
      }

      // Add inline "Add a comment..." mini bar like Instagram
      if (!card.querySelector(".ig1000-inline-cmt")) {
        const mini = document.createElement("div");
        mini.className = "ig1000-inline-cmt";
        mini.style.cssText = "display:flex; align-items:center; gap:8px; padding:4px 12px 2px;";
        mini.innerHTML = `
          <div style="width:22px; height:22px; border-radius:50%; background:#22262c; overflow:hidden; display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:700; color:#fff; flex-shrink:0;">
            ${myProf.dp ? `<img src="${myProf.dp}" style="width:100%; height:100%; object-fit:cover;">` : me[0].toUpperCase()}
          </div>
          <input type="text" placeholder="Add a comment..." style="flex:1; background:transparent; border:none; color:#f5f5f5; font-size:12.5px; outline:none;">
          <button style="background:transparent; border:none; color:#0095f6; font-size:12px; font-weight:600; display:none; cursor:pointer;">Post</button>
        `;
        const inp = mini.querySelector("input");
        const postBtn = mini.querySelector("button");
        inp.oninput = () => { postBtn.style.display = inp.value.trim() ? "inline-block" : "none"; };
        const submitInlineCmt = () => {
          const val = inp.value.trim();
          if (!val) return;
          if (!Array.isArray(postObj.comments)) postObj.comments = [];
          postObj.comments.push({ user: fullMe, text: val });
          setStore("zyloopPosts", JSON.stringify(posts));
          if (typeof db !== "undefined" && db) {
            db.collection("posts").doc(String(postId)).set({ comments: postObj.comments }, { merge: true }).catch(() => {});
          }
          inp.value = "";
          postBtn.style.display = "none";
          if (typeof renderFeed === "function") renderFeed();
        };
        postBtn.onclick = submitInlineCmt;
        inp.onkeydown = (e) => { if (e.key === "Enter") submitInlineCmt(); };
        card.appendChild(mini);
      }

      // Respect Like Count visibility setting
      const likedRow = card.querySelector(".ig-liked-by-row");
      if (likedRow && prefs.hideLikeCounts) likedRow.style.display = "none";
    });
  }

  // =========================================================================
  // 5) HOLD-TO-PAUSE STORY VIEWER WITH PROGRESS BAR & QUICK EMOJI REACTIONS
  // =========================================================================
  function upgradeStoryViewerExperience() {
    const viewer = document.getElementById("zyloopStoryViewer");
    if (!viewer || viewer.dataset.ig1000StoryDone) return;
    viewer.dataset.ig1000StoryDone = "1";

    const obs = new MutationObserver(() => {
      if (viewer.style.display === "none") return;
      if (viewer.querySelector(".ig1000-story-prog")) return;

      // Add top 5-second progress bar
      const progTrack = document.createElement("div");
      progTrack.className = "ig1000-story-prog";
      progTrack.style.cssText = "width:100%; max-width:410px; height:2.5px; background:rgba(255,255,255,0.28); border-radius:4px; overflow:hidden; margin-bottom:8px;";
      progTrack.innerHTML = `<div class="ig1000-prog-fill" style="height:100%; background:#ffffff; animation:igProgressFill 5.5s linear forwards;"></div>`;
      viewer.insertBefore(progTrack, viewer.firstChild);

      const fill = progTrack.querySelector(".ig1000-prog-fill");
      const img = viewer.querySelector("img");
      if (img) {
        img.addEventListener("touchstart", () => {
          fill.style.animationPlayState = "paused";
        }, { passive: true });
        img.addEventListener("touchend", () => {
          fill.style.animationPlayState = "running";
        }, { passive: true });
      }

      // Bottom Instagram Story Reply Pill + Quick Reactions
      if (!viewer.querySelector(".ig1000-story-footer")) {
        const footer = document.createElement("div");
        footer.className = "ig1000-story-footer";
        footer.style.cssText = "width:100%; max-width:410px; margin-top:12px; display:flex; flex-direction:column; gap:8px;";
        footer.innerHTML = `
          <div style="display:flex; justify-content:space-around; font-size:22px;">
              ${["😂", "😮", "😍", "🔥", "👏"].map((em) => `<span data-sreact="${em}" style="cursor:pointer;">${em}</span>`).join("")}
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <input type="text" placeholder="Send message" style="flex:1; background:transparent; border:1px solid rgba(255,255,255,0.45); border-radius:22px; padding:9px 15px; color:#fff; font-size:14px; outline:none;">
            <button class="ig1000-story-heart" style="background:transparent; border:none; color:#fff; display:flex; cursor:pointer;">${IG_ICONS.heart}</button>
          </div>
        `;
        viewer.appendChild(footer);

        footer.querySelector(".ig1000-story-heart").onclick = function () {
          this.innerHTML = IG_ICONS.heartFill;
        };
        footer.querySelectorAll("[data-sreact]").forEach((el) => {
          el.onclick = () => {
            el.style.transform = "scale(1.45)";
            setTimeout(() => { el.style.transform = "scale(1)"; }, 250);
          };
        });
      }
    });
    obs.observe(viewer, { attributes: true, childList: true });
  }

  // =========================================================================
  // 6) INSTAGRAM DM INBOX WITH TOP "NOTES" TRAY & CAMERA ICONS
  // =========================================================================
  function upgradeDmInboxWithNotesTray() {
    if (typeof chatList === "undefined" || !chatList || !chatList.parentNode) return;
    const parent = chatList.parentNode;

    if (!document.getElementById("ig1000DmTopSuite")) {
      const me = getMe();
      const fullMe = "@" + me;
      const myProf = JSON.parse(getStore(`zyloopProfile_${fullMe}`, "{}"));
      const myNote = getStore(`igUserNote_${me}`, "");
      const friendList = (typeof users !== "undefined" && Array.isArray(users))
        ? users.filter((u) => u.handle.toLowerCase() !== fullMe.toLowerCase()).slice(0, 7)
        : [];

      const suite = document.createElement("div");
      suite.id = "ig1000DmTopSuite";
      suite.style.cssText = "background:#0b0d10; padding-top:8px;";
      suite.innerHTML = `
        <!-- Ask ZYLOOP AI or Search Bar -->
        <div style="padding:0 14px 12px;">
          <div style="background:#1c2026; border-radius:20px; padding:9px 14px; display:flex; align-items:center; gap:8px; color:#8b949e; font-size:14px;">
            <span>🔍</span>
            <input id="ig1000DmSearchInp" type="text" placeholder="Ask ZYLOOP AI or Search" style="flex:1; background:transparent; border:none; color:#fff; font-size:14px; outline:none;">
          </div>
        </div>

        <!-- Horizontal Notes Tray -->
        <div style="display:flex; gap:14px; overflow-x:auto; padding:18px 14px 12px; scrollbar-width:none;">
          <!-- Your Note -->
          <div id="ig1000MyDmNoteTile" style="flex:0 0 72px; display:flex; flex-direction:column; align-items:center; position:relative; cursor:pointer;">
            <div style="position:absolute; top:-16px; background:#262a30; color:${myNote ? "#fff" : "#8b949e"}; font-size:10.5px; padding:4px 8px; border-radius:12px; max-width:74px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; box-shadow:0 3px 10px rgba(0,0,0,0.45);">
              ${myNote || "Note..."}
            </div>
            <div style="width:60px; height:60px; border-radius:50%; background:#1c2026; border:1.5px solid #2b303a; overflow:hidden; display:flex; align-items:center; justify-content:center; font-size:22px; font-weight:700; color:#fff;">
              ${myProf.dp ? `<img src="${myProf.dp}" style="width:100%; height:100%; object-fit:cover;">` : me[0].toUpperCase()}
            </div>
            <span style="font-size:11px; color:#8b949e; margin-top:5px;">Your note</span>
          </div>

          ${friendList.map((u, idx) => {
            const sampleNotes = ["Listening 🎧", "Editing 🎬", "Online 🔥", "Vibes ✨", "Free now?"];
            return `
              <div onclick="if(typeof openChatRoom==='function') openChatRoom('${u.handle}')" style="flex:0 0 72px; display:flex; flex-direction:column; align-items:center; position:relative; cursor:pointer;">
                <div style="position:absolute; top:-16px; background:#262a30; color:#e6edf3; font-size:10.5px; padding:4px 8px; border-radius:12px; max-width:74px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                  ${sampleNotes[idx % sampleNotes.length]}
                </div>
                <div style="position:relative; width:60px; height:60px; border-radius:50%; background:#1c2026; border:1.5px solid #2b303a; display:flex; align-items:center; justify-content:center; font-size:20px; font-weight:700; color:#fff;">
                  ${u.handle.replace("@", "")[0].toUpperCase()}
                  <span style="position:absolute; bottom:1px; right:1px; width:13px; height:13px; border-radius:50%; background:#22c55e; border:2.5px solid #0b0d10;"></span>
                </div>
                <span style="font-size:11px; color:#e6edf3; margin-top:5px; max-width:68px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${u.handle.replace("@", "")}</span>
              </div>
            `;
          }).join("")}
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 16px 8px;">
          <strong style="font-size:15px; color:#fff;">Messages</strong>
          <span style="font-size:13px; color:#0095f6; font-weight:600;">Requests</span>
        </div>
      `;

      parent.insertBefore(suite, parent.firstChild);

      document.getElementById("ig1000MyDmNoteTile").onclick = () => {
        const next = prompt("Share a 24h Note:", myNote);
        if (next !== null) {
          setStore(`igUserNote_${me}`, next.trim().slice(0, 45));
          suite.remove();
          upgradeDmInboxWithNotesTray();
        }
      };

      document.getElementById("ig1000DmSearchInp").oninput = function () {
        const q = this.value.toLowerCase().trim();
        Array.from(chatList.children).forEach((row) => {
          row.style.display = row.textContent.toLowerCase().includes(q) ? "" : "none";
        });
      };
    }

    // Add right-side Camera icon to each DM chat row
    Array.from(chatList.children).forEach((row) => {
      if (row.querySelector(".ig1000-dm-cam")) return;
      const cam = document.createElement("span");
      cam.className = "ig1000-dm-cam";
      cam.innerHTML = IG_ICONS.camera;
      cam.style.cssText = "padding:4px 6px; display:flex; align-items:center;";
      row.appendChild(cam);
    });
  }

  // =========================================================================
  // 7) INSTAGRAM EXPLORE ASYMMETRICAL MOSAIC GRID (SEARCH TAB)
  // =========================================================================
  function upgradeExploreMosaicGrid() {
    const grid = document.getElementById("zyloopIgExploreGrid");
    if (!grid || grid.dataset.ig1000Mosaic) return;
    grid.dataset.ig1000Mosaic = "1";

    grid.style.gridAutoRows = "122px";
    Array.from(grid.children).forEach((tile, idx) => {
      // Every 3rd and 8th tile spans 2 rows vertically like real Instagram Explore
      if (idx % 6 === 2 || idx % 6 === 3) {
        tile.style.gridRow = "span 2";
        const badge = document.createElement("span");
        badge.innerHTML = IG_ICONS.reelsSmall;
        badge.style.cssText = "position:absolute; top:8px; right:8px; z-index:4; filter:drop-shadow(0 1px 4px #000);";
        tile.appendChild(badge);
      }
    });
  }

  setTimeout(() => {
    upgradeHomeTopHeader();
    polishStoriesAndFeedCards();
    upgradeStoryViewerExperience();
    upgradeDmInboxWithNotesTray();
    upgradeExploreMosaicGrid();
  }, 600);

  if (typeof renderFeed === "function") {
    const prevFeed = renderFeed;
    renderFeed = function () {
      prevFeed.apply(this, arguments);
      polishStoriesAndFeedCards();
    };
  }

  const dmNav = document.getElementById("navAdd");
  if (dmNav) dmNav.addEventListener("click", () => setTimeout(upgradeDmInboxWithNotesTray, 80));

  const searchNav = document.getElementById("navSearch");
  if (searchNav) searchNav.addEventListener("click", () => setTimeout(upgradeExploreMosaicGrid, 100));
})();
