// ZYLOOP PRO.JS — FINAL 10 AUTHENTIC INSTAGRAM FEATURES:
// 1. Close Friends Only Feed Posts (💚 Green Star Badge)
// 2. Pinch-to-Zoom on Feed Photos
// 3. Grid Long-Press "Peek" Preview (Profile & Explore)
// 4. Story Stickers: Emoji Slider (🔥), Link Sticker (🔗), Countdown Timer (⏳)
// 5. Reels Player Polish: Double-Tap Heart Burst, Sound Toggle (🔊/🔇) & Progress Bar
// 6. DM @silent Messages & Saved Quick Replies (⚡)
// 7. Chat Shared Media & Links Gallery
// 8. Private Account Follow Requests (Confirm / Delete)
// 9. Hidden Words Comment Filter
// 10. Account Status & Request Verification (☑️)

(function () {
  function proToast(msg) {
    let t = document.getElementById("zyloopToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "zyloopToast";
      t.style.cssText = "position:fixed; bottom:76px; left:50%; transform:translateX(-50%); background:#262626; color:#fff; padding:9px 16px; border-radius:20px; font-size:13px; z-index:10000; opacity:0; transition:opacity 0.25s ease; pointer-events:none; white-space:nowrap;";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = "1";
    clearTimeout(t._tm);
    t._tm = setTimeout(() => { t.style.opacity = "0"; }, 2200);
  }

  function meHandle() {
    return (typeof currentUser !== "undefined" && currentUser) ? currentUser : "@jagadeesh";
  }

  function loadPref(k, def) {
    try {
      const v = typeof safeGet === "function" ? safeGet(k) : localStorage.getItem(k);
      return v !== null && v !== undefined ? v : def;
    } catch (e) {
      return def;
    }
  }

  function savePref(k, v) {
    try {
      if (typeof safeSet === "function") safeSet(k, v);
      else localStorage.setItem(k, v);
    } catch (e) {}
  }

  // =========================================================================
  // 1) CLOSE FRIENDS ONLY FEED POSTS (💚 GREEN STAR BADGE)
  // =========================================================================
  let nextPostIsCloseFriends = false;

  function setupCloseFriendsAudienceToggle() {
    const anchor = document.getElementById("zyloopDraftsActionRow") || document.getElementById("zyloopCarouselTriggerBtn")?.parentNode;
    if (!anchor || document.getElementById("zyloopAudienceToggleBtn")) return;

    const audBtn = document.createElement("button");
    audBtn.type = "button";
    audBtn.id = "zyloopAudienceToggleBtn";
    audBtn.textContent = "🌐 Audience: Everyone";
    audBtn.style.cssText = "width:100%; margin-top:8px; padding:8px 12px; border-radius:10px; border:1px solid #363636; background:#141416; color:#fff; font-size:12.5px; font-weight:600; cursor:pointer;";

    audBtn.onclick = () => {
      nextPostIsCloseFriends = !nextPostIsCloseFriends;
      audBtn.textContent = nextPostIsCloseFriends ? "💚 Audience: Close Friends Only" : "🌐 Audience: Everyone";
      audBtn.style.borderColor = nextPostIsCloseFriends ? "#22c55e" : "#363636";
      audBtn.style.background = nextPostIsCloseFriends ? "#0f2418" : "#141416";
      audBtn.style.color = nextPostIsCloseFriends ? "#4ade80" : "#fff";
    };

    anchor.appendChild(audBtn);
  }

  function applyCloseFriendsPostBadges() {
    if (typeof feed === "undefined" || !feed) return;
    const cfMap = JSON.parse(loadPref("zyloopCfPostsMap", "{}"));
    const me = meHandle();

    // Auto-tag newly created post if Close Friends audience was active
    if (nextPostIsCloseFriends && typeof posts !== "undefined" && Array.isArray(posts) && posts.length > 0) {
      const latest = posts[0];
      if (latest && latest.user === me && !cfMap[latest.id]) {
        cfMap[latest.id] = me;
        savePref("zyloopCfPostsMap", JSON.stringify(cfMap));
        nextPostIsCloseFriends = false;
        const audBtn = document.getElementById("zyloopAudienceToggleBtn");
        if (audBtn) {
          audBtn.textContent = "🌐 Audience: Everyone";
          audBtn.style.borderColor = "#363636";
          audBtn.style.background = "#141416";
          audBtn.style.color = "#fff";
        }
      }
    }

    feed.querySelectorAll(".post").forEach((card) => {
      const postId = card.dataset.postId;
      if (!postId) return;
      const owner = cfMap[postId];
      if (!owner) return;

      const ownerCfList = JSON.parse(loadPref(`zyloopCloseFriends_${owner}`, "[]"));
      if (owner !== me && !ownerCfList.includes(me)) {
        card.style.display = "none";
        return;
      }

      const header = card.querySelector(".post-header");
      if (header && !header.querySelector(".ig-cf-star-pill")) {
        const badge = document.createElement("span");
        badge.className = "ig-cf-star-pill";
        badge.textContent = "💚 Close Friends";
        badge.style.cssText = "background:#14532d; color:#4ade80; font-size:10px; font-weight:700; padding:2px 7px; border-radius:10px; margin-left:6px;";
        const dots = header.querySelector(".ig-three-dots-btn");
        if (dots) header.insertBefore(badge, dots);
        else header.appendChild(badge);
      }
    });
  }

  // =========================================================================
  // 2) PINCH-TO-ZOOM ON FEED PHOTOS (SNAP-BACK LIKE INSTAGRAM)
  // =========================================================================
  function bindPinchToZoomOnPhotos() {
    if (typeof feed === "undefined" || !feed) return;
    feed.querySelectorAll(".post-img").forEach((img) => {
      if (img.dataset.pinchBound) return;
      img.dataset.pinchBound = "1";

      let startDist = 0;
      let startMid = { x: 0, y: 0 };
      let activePinch = false;

      const getDist = (t1, t2) => Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const getMid = (t1, t2) => ({ x: (t1.clientX + t2.clientX) / 2, y: (t1.clientY + t2.clientY) / 2 });

      img.addEventListener("touchstart", (e) => {
        if (e.touches.length === 2) {
          activePinch = true;
          startDist = getDist(e.touches[0], e.touches[1]);
          startMid = getMid(e.touches[0], e.touches[1]);
          img.style.transition = "none";
          img.style.position = "relative";
          img.style.zIndex = "999";
        }
      }, { passive: true });

      img.addEventListener("touchmove", (e) => {
        if (!activePinch || e.touches.length !== 2) return;
        e.preventDefault();
        const curDist = getDist(e.touches[0], e.touches[1]);
        const curMid = getMid(e.touches[0], e.touches[1]);
        const scale = Math.min(3.2, Math.max(1, curDist / (startDist || 1)));
        const dx = curMid.x - startMid.x;
        const dy = curMid.y - startMid.y;
        img.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
      }, { passive: false });

      const resetZoom = () => {
        if (!activePinch) return;
        activePinch = false;
        img.style.transition = "transform 0.22s ease";
        img.style.transform = "translate(0px, 0px) scale(1)";
        setTimeout(() => { img.style.zIndex = ""; }, 230);
      };

      img.addEventListener("touchend", resetZoom);
      img.addEventListener("touchcancel", resetZoom);
    });
  }

  // =========================================================================
  // 3) GRID LONG-PRESS "PEEK" PREVIEW (PROFILE & EXPLORE GRIDS)
  // =========================================================================
  function openGridPeekModal(postObj) {
    let peek = document.getElementById("zyloopGridPeekModal");
    if (!peek) {
      peek = document.createElement("div");
      peek.id = "zyloopGridPeekModal";
      peek.style.cssText = "position:fixed; inset:0; background:rgba(0,0,0,0.78); backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px); z-index:9999; display:none; align-items:center; justify-content:center; padding:18px;";
      document.body.appendChild(peek);
      peek.onclick = (e) => { if (e.target === peek) peek.style.display = "none"; };
    }

    peek.innerHTML = `
      <div style="width:100%; max-width:340px; background:#1c1c1e; border-radius:16px; overflow:hidden; box-shadow:0 16px 40px rgba(0,0,0,0.8);">
        <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 12px;">
          <strong style="font-size:13.5px; color:#fff;">${postObj.user || "@zyloop"}</strong>
          <button onclick="document.getElementById('zyloopGridPeekModal').style.display='none'" style="background:transparent; border:none; color:#a8a8a8; font-size:16px;">✕</button>
        </div>
        <img src="${postObj.image}" style="width:100%; aspect-ratio:1/1; object-fit:cover; display:block;">
        <div style="padding:10px 12px; font-size:12.5px; color:#e4e4e7;">${postObj.caption || ""}</div>
        <div style="display:flex; justify-content:space-around; padding:10px 0; border-top:1px solid #2c2c2e;">
          <button onclick="if(typeof toggleLike==='function') toggleLike(${postObj.id}); this.textContent='❤️ Liked';" style="background:transparent; border:none; color:#fff; font-size:13px; font-weight:600;">🤍 Like</button>
          <button onclick="document.getElementById('zyloopGridPeekModal').style.display='none'; if(typeof openUserProfileModal==='function') openUserProfileModal('${postObj.user}');" style="background:transparent; border:none; color:#0095f6; font-size:13px; font-weight:600;">View Profile</button>
        </div>
      </div>
    `;
    peek.style.display = "flex";
  }

  function bindGridLongPressPeek() {
    const containers = [document.getElementById("zyloopExactIgProfile"), document.getElementById("zyloopIgExploreGrid")];
    containers.forEach((box) => {
      if (!box) return;
      box.querySelectorAll("img").forEach((img) => {
        if (img.dataset.peekBound) return;
        img.dataset.peekBound = "1";
        let pressTimer = null;

        const startPress = () => {
          pressTimer = setTimeout(() => {
            const match = (typeof posts !== "undefined" && Array.isArray(posts))
              ? posts.find((p) => p.image === img.src)
              : null;
            openGridPeekModal(match || { id: Date.now(), user: meHandle(), image: img.src, caption: "" });
          }, 420);
        };
        const cancelPress = () => clearTimeout(pressTimer);

        img.addEventListener("touchstart", startPress, { passive: true });
        img.addEventListener("touchend", cancelPress);
        img.addEventListener("touchmove", cancelPress);
        img.addEventListener("mousedown", startPress);
        img.addEventListener("mouseup", cancelPress);
      });
    });
  }

  // =========================================================================
  // 4) STORY STICKERS: EMOJI SLIDER (🔥), LINK STICKER (🔗), COUNTDOWN (⏳)
  // =========================================================================
  let pendingStickers = { slider: null, link: null, countdown: null };

  const proStudioObs = new MutationObserver(() => {
    const studio = document.getElementById("zyloopStoryStudioModal");
    if (!studio || studio.style.display === "none") return;
    const qaBtn = document.getElementById("addStoryQaStickerBtn");
    if (!qaBtn || !qaBtn.parentNode || document.getElementById("addStorySliderBtn")) return;

    const row = qaBtn.parentNode;
    row.style.flexWrap = "wrap";

    const mkBtn = (id, label, onClick) => {
      const b = document.createElement("button");
      b.id = id;
      b.textContent = label;
      b.style.cssText = "background:#1c1c1e; border:1px solid #363636; color:#fff; padding:5px 10px; border-radius:14px; font-size:11.5px; font-weight:600; cursor:pointer;";
      b.onclick = onClick;
      row.appendChild(b);
      return b;
    };

    mkBtn("addStorySliderBtn", "🔥 Slider", () => {
      const q = prompt("Emoji Slider question:", "How's this vibe?");
      if (!q) return;
      const em = prompt("Pick slider emoji (e.g., 🔥, ❤️, 😍, 💯):", "🔥") || "🔥";
      pendingStickers.slider = { question: q.trim(), emoji: em.trim() };
      proToast("Emoji Slider added! 🔥");
    });

    mkBtn("addStoryLinkBtn", "🔗 Link", () => {
      const url = prompt("Enter URL (e.g., https://youtube.com):", "https://");
      if (!url || url.trim().length < 5) return;
      const lbl = prompt("Sticker label:", "WATCH NOW") || "VISIT LINK";
      pendingStickers.link = { url: url.trim(), label: lbl.trim().toUpperCase() };
      proToast("Link Sticker added! 🔗");
    });

    mkBtn("addStoryTimerBtn", "⏳ Timer", () => {
      const title = prompt("Countdown title (e.g., New Edit Drop 🎬):", "New Drop");
      if (!title) return;
      const hrs = Number(prompt("Hours from now (e.g., 2):", "2")) || 2;
      pendingStickers.countdown = { title: title.trim(), targetTs: Date.now() + hrs * 3600 * 1000 };
      proToast("Countdown Sticker added! ⏳");
    });

    const pubBtn = document.getElementById("publishEditedStoryBtn");
    if (pubBtn && !pubBtn.dataset.proStickersHooked) {
      pubBtn.dataset.proStickersHooked = "1";
      pubBtn.addEventListener("click", () => {
        setTimeout(() => {
          if (!pendingStickers.slider && !pendingStickers.link && !pendingStickers.countdown) return;
          const list = JSON.parse(loadPref("zyloopStories", "[]"));
          if (list.length > 0) {
            list[0].proStickers = { ...pendingStickers };
            savePref("zyloopStories", JSON.stringify(list));
            if (typeof db !== "undefined" && db) {
              db.collection("zyloop_stories").doc(String(list[0].id)).set({ proStickers: list[0].proStickers }, { merge: true }).catch(() => {});
            }
          }
          pendingStickers = { slider: null, link: null, countdown: null };
        }, 160);
      });
    }
  });
  proStudioObs.observe(document.body, { childList: true, subtree: true });

  // Render interactive Slider, Link, & Countdown in Story Viewer
  if (typeof window.openZyloopStory === "function") {
    const prevStoryFn = window.openZyloopStory;
    window.openZyloopStory = function (storyId) {
      prevStoryFn.apply(this, arguments);
      const viewer = document.getElementById("zyloopStoryViewer");
      if (!viewer) return;

      const oldWrap = document.getElementById("igProStickersContainer");
      if (oldWrap) oldWrap.remove();

      const allStories = JSON.parse(loadPref("zyloopStories", "[]"));
      const story = allStories.find((s) => String(s.id) === String(storyId));
      const st = story?.proStickers;
      if (!st) return;

      const wrap = document.createElement("div");
      wrap.id = "igProStickersContainer";
      wrap.style.cssText = "width:88%; max-width:340px; display:flex; flex-direction:column; gap:8px; margin-top:8px;";

      if (st.slider) {
        const sDiv = document.createElement("div");
        sDiv.style.cssText = "background:#fff; color:#111; border-radius:14px; padding:10px 14px; text-align:center;";
        sDiv.innerHTML = `
          <div style="font-size:13px; font-weight:700; margin-bottom:6px;">${st.slider.question}</div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:18px;">${st.slider.emoji}</span>
            <input type="range" min="0" max="100" value="75" style="flex:1; accent-color:#ec4899;">
            <strong class="slider-pct" style="font-size:12px; color:#ec4899;">75%</strong>
          </div>
        `;
        const rng = sDiv.querySelector("input");
        const pct = sDiv.querySelector(".slider-pct");
        rng.oninput = () => { pct.textContent = rng.value + "%"; };
        rng.onchange = () => proToast(`Voted ${rng.value}% ${st.slider.emoji}`);
        wrap.appendChild(sDiv);
      }

      if (st.link) {
        const lBtn = document.createElement("a");
        lBtn.href = st.link.url.startsWith("http") ? st.link.url : "https://" + st.link.url;
        lBtn.target = "_blank";
        lBtn.rel = "noopener noreferrer";
        lBtn.style.cssText = "align-self:center; background:#ffffff; color:#0095f6; font-size:12.5px; font-weight:800; padding:7px 14px; border-radius:12px; text-decoration:none; box-shadow:0 4px 12px rgba(0,0,0,0.4);";
        lBtn.textContent = `🔗 ${st.link.label}`;
        wrap.appendChild(lBtn);
      }

      if (st.countdown) {
        const remMs = Math.max(0, st.countdown.targetTs - Date.now());
        const hrs = Math.floor(remMs / 3600000);
        const mins = Math.floor((remMs % 3600000) / 60000);
        const cDiv = document.createElement("div");
        cDiv.style.cssText = "background:linear-gradient(135deg,#1e1b4b,#4c1d95); border:1px solid #6d28d9; color:#fff; border-radius:14px; padding:10px 14px; display:flex; justify-content:space-between; align-items:center;";
        cDiv.innerHTML = `
          <div>
            <div style="font-size:11px; color:#c4b5fd; font-weight:700;">⏳ ${st.countdown.title.toUpperCase()}</div>
            <div style="font-size:16px; font-weight:800; margin-top:2px;">${hrs}h ${mins}m left</div>
          </div>
          <button style="background:#fff; color:#111; border:none; padding:6px 10px; border-radius:10px; font-size:11.5px; font-weight:700; cursor:pointer;">🔔 Remind me</button>
        `;
        cDiv.querySelector("button").onclick = function () {
          this.textContent = "✓ Reminder On";
          proToast("We'll notify you when countdown ends! 🔔");
        };
        wrap.appendChild(cDiv);
      }

      viewer.appendChild(wrap);
    };
  }

  // =========================================================================
  // 5) REELS PLAYER POLISH (DOUBLE-TAP HEART BURST + SOUND MUTE + PROGRESS)
  // =========================================================================
  const reelsObs = new MutationObserver(() => {
    const overlay = document.getElementById("zyloopReelsOverlay");
    if (!overlay || overlay.style.display !== "block" || overlay.dataset.proPolished) return;
    overlay.dataset.proPolished = "1";

    let muted = false;
    const muteBtn = document.createElement("button");
    muteBtn.textContent = "🔊";
    muteBtn.style.cssText = "position:fixed; top:14px; right:14px; z-index:9999; background:rgba(20,20,30,0.75); border:1px solid #444; color:#fff; width:36px; height:36px; border-radius:50%; font-size:16px; cursor:pointer;";
    muteBtn.onclick = () => {
      muted = !muted;
      muteBtn.textContent = muted ? "🔇" : "🔊";
      overlay.querySelectorAll("video, audio").forEach((m) => { m.muted = muted; });
      proToast(muted ? "Audio muted 🔇" : "Audio on 🔊");
    };
    overlay.appendChild(muteBtn);

    // Double-tap heart burst on each reel slide
    Array.from(overlay.children).forEach((slide) => {
      if (slide.tagName !== "DIV") return;
      let lastTap = 0;
      slide.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") return;
        const now = Date.now();
        if (now - lastTap < 300) {
          const heart = document.createElement("div");
          heart.textContent = "❤️";
          heart.style.cssText = "position:absolute; left:50%; top:50%; transform:translate(-50%,-50%) scale(0.4); font-size:84px; pointer-events:none; transition:transform 0.35s ease, opacity 0.45s ease; opacity:1; z-index:20;";
          slide.appendChild(heart);
          requestAnimationFrame(() => { heart.style.transform = "translate(-50%,-50%) scale(1.25)"; });
          setTimeout(() => { heart.style.opacity = "0"; }, 380);
          setTimeout(() => heart.remove(), 800);
          const likeB = slide.querySelector("button");
          if (likeB) likeB.click();
        }
        lastTap = now;
      });
    });
  });
  reelsObs.observe(document.body, { attributes: true, subtree: true, attributeFilter: ["style"] });

  // =========================================================================
  // 6) DM @SILENT MESSAGES & SAVED QUICK REPLIES (⚡) + SHARED MEDIA GALLERY
  // =========================================================================
  function setupDmQuickRepliesAndMedia() {
    const inp = document.getElementById("chatTextInput");
    if (inp && inp.parentNode && !document.getElementById("zyloopQuickReplyBtn")) {
      const qrBtn = document.createElement("button");
      qrBtn.id = "zyloopQuickReplyBtn";
      qrBtn.type = "button";
      qrBtn.textContent = "⚡";
      qrBtn.title = "Saved Quick Replies & @silent";
      qrBtn.style.cssText = "background:#1e1e2e; border:1px solid #35354f; color:#facc15; border-radius:50%; width:36px; height:36px; font-size:15px; cursor:pointer; flex-shrink:0;";
      inp.parentNode.insertBefore(qrBtn, inp);

      qrBtn.onclick = () => {
        let pop = document.getElementById("zyloopQuickReplyPopover");
        if (pop) {
          pop.remove();
          return;
        }
        const me = meHandle();
        const savedQrs = JSON.parse(loadPref(`zyloopQuickReplies_${me}`, '["Bro free-aa irukkiya? 📞","Edit link anuppu bro 🎬","Semma mass-aa irukku 🔥"]'));

        pop = document.createElement("div");
        pop.id = "zyloopQuickReplyPopover";
        pop.style.cssText = "position:fixed; bottom:66px; left:12px; right:12px; background:#1c1c1e; border:1px solid #363636; border-radius:14px; padding:10px; z-index:9999; box-shadow:0 8px 25px rgba(0,0,0,0.75);";
        pop.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <strong style="font-size:12.5px; color:#fff;">⚡ Quick Replies & Commands</strong>
            <button id="addQrShortcutBtn" style="background:#0095f6; border:none; color:#fff; padding:3px 9px; border-radius:8px; font-size:11px; font-weight:600;">+ New</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            <button data-qr-fill="@silent " style="text-align:left; padding:7px 10px; border-radius:8px; border:none; background:#262629; color:#38bdf8; font-size:12.5px;">🔕 @silent (Send message without notification)</button>
            ${savedQrs.map((q) => `<button data-qr-fill="${q}" style="text-align:left; padding:7px 10px; border-radius:8px; border:none; background:#262629; color:#fff; font-size:12.5px;">${q}</button>`).join("")}
          </div>
        `;
        document.body.appendChild(pop);

        pop.querySelectorAll("[data-qr-fill]").forEach((b) => {
          b.onclick = () => {
            inp.value = b.getAttribute("data-qr-fill");
            pop.remove();
            inp.focus();
          };
        });

        document.getElementById("addQrShortcutBtn").onclick = () => {
          const next = prompt("Enter new Quick Reply phrase:");
          if (!next || !next.trim()) return;
          savedQrs.unshift(next.trim());
          savePref(`zyloopQuickReplies_${me}`, JSON.stringify(savedQrs));
          pop.remove();
          proToast("Quick reply saved ⚡");
        };
      };
    }

    // Shared Media Gallery button in Active Chat Header
    const activeName = document.getElementById("activeChatName");
    if (activeName && activeName.parentNode && !document.getElementById("zyloopSharedMediaBtn")) {
      const mBtn = document.createElement("button");
      mBtn.id = "zyloopSharedMediaBtn";
      mBtn.textContent = "🖼️ Media";
      mBtn.style.cssText = "background:#1c1c1e; border:1px solid #363636; color:#fff; padding:3px 8px; border-radius:10px; font-size:10px; cursor:pointer; margin-left:6px;";
      activeName.parentNode.appendChild(mBtn);

      mBtn.onclick = () => {
        if (typeof currentChatUser === "undefined" || !currentChatUser) return;
        const msgs = (typeof chats !== "undefined" && Array.isArray(chats[currentChatUser])) ? chats[currentChatUser] : [];
        const photos = msgs.filter((m) => (m.text || "").includes("[DM_PHOTO]")).map((m) => m.text.split("[DM_PHOTO]")[1].trim());
        const links = msgs.filter((m) => (m.text || "").includes("http")).map((m) => m.text);

        let modal = document.getElementById("zyloopSharedMediaModal");
        if (!modal) {
          modal = document.createElement("div");
          modal.id = "zyloopSharedMediaModal";
          modal.style.cssText = "position:fixed; inset:0; background:#000; z-index:9999; display:flex; flex-direction:column; overflow-y:auto;";
          document.body.appendChild(modal);
        }
        modal.innerHTML = `
          <div style="display:flex; align-items:center; gap:12px; padding:12px 14px; border-bottom:1px solid #1f1f1f;">
            <button onclick="document.getElementById('zyloopSharedMediaModal').style.display='none'" style="background:transparent; border:none; color:#fff; font-size:20px;">←</button>
            <strong style="font-size:16px; color:#fff;">Shared Media with ${currentChatUser}</strong>
          </div>
          <div style="padding:12px 14px; font-size:12px; color:#8e8e93; font-weight:600;">PHOTOS (${photos.length})</div>
          ${photos.length === 0
            ? `<p style="text-align:center; color:#666; font-size:13px; padding:16px;">No photos shared in this chat yet.</p>`
            : `<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:2px;">${photos.map((src) => `<img src="${src}" style="width:100%; aspect-ratio:1/1; object-fit:cover;">`).join("")}</div>`
          }
          <div style="padding:16px 14px 8px; font-size:12px; color:#8e8e93; font-weight:600;">LINKS (${links.length})</div>
          <div style="padding:0 14px;">${links.length === 0 ? `<p style="color:#666; font-size:13px;">No links shared yet.</p>` : links.map((l) => `<div style="padding:8px 0; border-bottom:1px solid #1a1a1a; font-size:12.5px; color:#38bdf8; word-break:break-all;">${l}</div>`).join("")}</div>
        `;
        modal.style.display = "flex";
      };
    }
  }

  // Format @silent bubbles cleanly in DM
  if (typeof renderChatMessages === "function") {
    const prevDmRender = renderChatMessages;
    renderChatMessages = function () {
      prevDmRender.apply(this, arguments);
      setupDmQuickRepliesAndMedia();
      const box = document.getElementById("chatMessages") || document.querySelector(".chat-messages");
      if (!box) return;
      Array.from(box.children).forEach((bubble) => {
        const txt = bubble.textContent || "";
        if (txt.startsWith("@silent ")) {
          bubble.innerHTML = `<div style="font-size:10px; opacity:0.75; margin-bottom:2px;">🔕 Sent silently</div><div>${txt.replace("@silent ", "")}</div>`;
        }
      });
    };
  }

  // =========================================================================
  // 7) PRIVATE ACCOUNT FOLLOW REQUESTS (CONFIRM / DELETE) IN ACTIVITY
  // =========================================================================
  function injectFollowRequestsInActivity() {
    const modal = document.getElementById("zyloopNotifModal");
    const listBox = document.getElementById("zyloopNotifList");
    if (!modal || !listBox || document.getElementById("zyloopFollowReqQueue")) return;

    const me = meHandle();
    const reqKey = `zyloopFollowRequests_${me}`;
    let reqs = JSON.parse(loadPref(reqKey, '["@karthik_editz","@sneha_vibes"]'));

    const box = document.createElement("div");
    box.id = "zyloopFollowReqQueue";
    box.style.cssText = "background:#141416; border:1px solid #2c2c2e; border-radius:12px; padding:10px; margin-bottom:12px;";

    const renderReqRows = () => {
      if (reqs.length === 0) {
        box.style.display = "none";
        return;
      }
      box.style.display = "block";
      box.innerHTML = `
        <div style="font-size:12px; font-weight:700; color:#fff; margin-bottom:8px;">Follow requests (${reqs.length})</div>
        ${reqs.map((h) => `
          <div style="display:flex; align-items:center; justify-content:space-between; padding:6px 0;">
            <strong style="font-size:13px; color:#fff;">${h}</strong>
            <div style="display:flex; gap:6px;">
              <button data-req-confirm="${h}" style="background:#0095f6; border:none; color:#fff; padding:5px 11px; border-radius:7px; font-size:12px; font-weight:600; cursor:pointer;">Confirm</button>
              <button data-req-del="${h}" style="background:#262629; border:none; color:#ccc; padding:5px 10px; border-radius:7px; font-size:12px; cursor:pointer;">Delete</button>
            </div>
          </div>
        `).join("")}
      `;

      box.querySelectorAll("[data-req-confirm]").forEach((b) => {
        b.onclick = () => {
          const target = b.getAttribute("data-req-confirm");
          reqs = reqs.filter((x) => x !== target);
          savePref(reqKey, JSON.stringify(reqs));
          renderReqRows();
          proToast(`Approved ${target}'s follow request ✅`);
        };
      });

      box.querySelectorAll("[data-req-del]").forEach((b) => {
        b.onclick = () => {
          const target = b.getAttribute("data-req-del");
          reqs = reqs.filter((x) => x !== target);
          savePref(reqKey, JSON.stringify(reqs));
          renderReqRows();
        };
      });
    };

    listBox.parentNode.insertBefore(box, listBox);
    renderReqRows();
  }

   // =========================================================================
  // 8) HIDDEN WORDS FILTER + ACCOUNT STATUS + REQUEST VERIFICATION (☑️)
  // =========================================================================
  function filterHiddenWordsInComments() {
    const me = meHandle();
    const raw = loadPref(`zyloopHiddenWords_${me}`, "spam,fake,hate");
    const words = raw.split(",").map((w) => w.trim().toLowerCase()).filter(Boolean);
    if (words.length === 0) return;

    const drawerList = document.getElementById("igDrawerCommentsList");
    if (drawerList) {
      Array.from(drawerList.children).forEach((row) => {
        const txt = row.textContent.toLowerCase();
        if (words.some((w) => txt.includes(w))) {
          row.style.display = "none";
        }
      });
    }
  }

  function injectSettingsProItems() {
    const sheet = document.getElementById("zyloopIgSettingsSheet");
    if (!sheet || sheet.querySelector(".ig-pro-settings-added")) return;
    const listBox = sheet.querySelector("div[style*='flex-direction:column']");
    if (!listBox) return;

    const me = meHandle();
    const mkMenuRow = (label, fn) => {
      const b = document.createElement("button");
      b.className = "ig-pro-settings-added";
      b.textContent = label;
      b.style.cssText = "text-align:left; padding:10px 12px; border-radius:10px; border:none; background:#1c1c2b; color:#fff; font-size:14px; cursor:pointer;";
      b.onclick = () => {
        sheet.classList.add("hidden");
        fn();
      };
      listBox.insertBefore(b, listBox.lastElementChild);
    };

    mkMenuRow("🤬 Hidden Words", () => {
      const cur = loadPref(`zyloopHiddenWords_${me}`, "spam,fake,hate");
      const next = prompt("Hide comments containing these words (comma separated):", cur);
      if (next === null) return;
      savePref(`zyloopHiddenWords_${me}`, next.trim());
      proToast("Hidden words updated 🛡️");
    });

    mkMenuRow("🛡️ Account Status", () => {
      alert(
        `🛡️ Account Status (${me})\n\n` +
        `✅ Community Guidelines: No violations\n` +
        `✅ Content Visibility: Eligible for Explore & Reels\n` +
        `✅ Creator Features: All unlocked`
      );
    });

    mkMenuRow("☑️ Request Verification", () => {
      const fullName = prompt("Full Legal Name:", "Jagadeesh E");
      if (!fullName) return;
      const cat = prompt("Category (Creator / Video Editor / Gamer / Public Figure):", "Creator");
      if (!cat) return;
      savePref(`zyloopVerified_${me}`, "true");
      proToast("Verified Badge Activated! ☑️");
      if (typeof renderFeed === "function") renderFeed();
    });
  }

  if (typeof renderFeed === "function") {
    const prevFeedRender = renderFeed;
    renderFeed = function () {
      prevFeedRender.apply(this, arguments);
      applyCloseFriendsPostBadges();
      bindPinchToZoomOnPhotos();
      bindGridLongPressPeek();
    };
  }

  setInterval(filterHiddenWordsInComments, 900);

  setTimeout(() => {
    setupCloseFriendsAudienceToggle();
    applyCloseFriendsPostBadges();
    bindPinchToZoomOnPhotos();
    bindGridLongPressPeek();
    injectFollowRequestsInActivity();
    injectSettingsProItems();
  }, 2200);
})();


// =========================================================================
// 9) CHAT SHARED MEDIA & LINKS GALLERY (DM HEADER BUTTON + FULL GRID)
// =========================================================================
(function () {
  function getCurUser() {
    return (typeof currentUser !== "undefined" && currentUser) ? currentUser : "@jagadeesh";
  }

  function openChatSharedMediaModal(targetUser) {
    const peer = targetUser || (typeof currentChatUser !== "undefined" ? currentChatUser : "");
    if (!peer) return;

    const msgs = (typeof chats !== "undefined" && Array.isArray(chats[peer])) ? chats[peer] : [];
    const photos = msgs
      .filter((m) => (m.text || "").includes("[DM_PHOTO]"))
      .map((m) => m.text.split("[DM_PHOTO]")[1].trim());
    const links = msgs
      .filter((m) => !(m.text || "").includes("[DM_PHOTO]") && /(https?:\/\/|Shared @)/i.test(m.text || ""))
      .map((m) => m.text);

    let modal = document.getElementById("zyloopSharedMediaModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "zyloopSharedMediaModal";
      modal.style.cssText = "position:fixed; inset:0; background:#000000; z-index:9999; display:flex; flex-direction:column; overflow-y:auto;";
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; padding:12px 14px; border-bottom:1px solid #1f1f1f; position:sticky; top:0; background:#000;">
        <div style="display:flex; align-items:center; gap:12px;">
          <button id="closeSharedMediaBtn" style="background:transparent; border:none; color:#fff; font-size:20px; cursor:pointer;">←</button>
          <div>
            <strong style="font-size:15.5px; color:#fff; display:block;">Shared Media & Links</strong>
            <span style="font-size:11.5px; color:#8e8e93;">Chat with ${peer}</span>
          </div>
        </div>
      </div>

      <div style="padding:12px 14px 8px; font-size:12px; color:#a8a8a8; font-weight:700; letter-spacing:0.5px;">
        PHOTOS (${photos.length})
      </div>
      ${photos.length === 0
        ? `<div style="text-align:center; padding:26px 14px; color:#666; font-size:13px; border-bottom:1px solid #161616;">No photos shared with ${peer} yet.</div>`
        : `<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:2px; padding-bottom:12px; border-bottom:1px solid #161616;">
            ${photos.map((src) => `<img src="${src}" style="width:100%; aspect-ratio:1/1; object-fit:cover; display:block;">`).join("")}
          </div>`
      }

      <div style="padding:14px 14px 8px; font-size:12px; color:#a8a8a8; font-weight:700; letter-spacing:0.5px;">
        SHARED POSTS & LINKS (${links.length})
      </div>
      <div style="padding:0 14px 24px;">
        ${links.length === 0
          ? `<div style="text-align:center; padding:22px 0; color:#666; font-size:13px;">No links or posts shared yet.</div>`
          : links.map((txt) => `
              <div style="background:#141418; border:1px solid #26262c; border-radius:10px; padding:10px 12px; margin-bottom:8px; font-size:13px; color:#38bdf8; word-break:break-word;">
                🔗 ${txt}
              </div>
            `).join("")
        }
      </div>
    `;

    modal.style.display = "flex";
    document.getElementById("closeSharedMediaBtn").onclick = () => {
      modal.style.display = "none";
    };
  }

  function ensureSharedMediaHeaderBtn() {
    const nameEl = (typeof activeChatName !== "undefined" && activeChatName)
      ? activeChatName
      : document.getElementById("activeChatName");
    if (!nameEl || !nameEl.parentNode || document.getElementById("zyloopSharedMediaBtn")) return;

    const btn = document.createElement("button");
    btn.id = "zyloopSharedMediaBtn";
    btn.type = "button";
    btn.textContent = "🖼️ Media";
    btn.style.cssText = "background:#1c1c1e; border:1px solid #363636; color:#fff; padding:3px 9px; border-radius:10px; font-size:10.5px; font-weight:600; cursor:pointer; margin-left:6px;";
    btn.onclick = (e) => {
      e.stopPropagation();
      openChatSharedMediaModal();
    };
    nameEl.parentNode.appendChild(btn);
  }

  if (typeof openChatRoom === "function") {
    const origOpenRoom = openChatRoom;
    openChatRoom = function () {
      origOpenRoom.apply(this, arguments);
      setTimeout(ensureSharedMediaHeaderBtn, 50);
    };
  }
  setInterval(ensureSharedMediaHeaderBtn, 1200);

  // =========================================================================
  // 10) ACCOUNT STATUS & REQUEST VERIFICATION (☑️) IN PROFILE ☰ MENU
  // =========================================================================
  function openAccountStatusModal() {
    const me = getCurUser();
    let modal = document.getElementById("zyloopAccountStatusModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "zyloopAccountStatusModal";
      modal.style.cssText = "position:fixed; inset:0; background:#000000; z-index:9999; display:flex; flex-direction:column; overflow-y:auto;";
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div style="display:flex; align-items:center; gap:12px; padding:12px 14px; border-bottom:1px solid #1f1f1f;">
        <button id="closeAccStatusBtn" style="background:transparent; border:none; color:#fff; font-size:20px; cursor:pointer;">←</button>
        <strong style="font-size:16px; color:#fff;">Account status</strong>
      </div>

      <div style="text-align:center; padding:24px 18px 16px;">
        <div style="width:64px; height:64px; border-radius:50%; background:#052e16; border:2px solid #22c55e; color:#4ade80; font-size:28px; display:flex; align-items:center; justify-content:center; margin:0 auto 12px;">✓</div>
        <strong style="font-size:17px; color:#fff; display:block;">${me}</strong>
        <p style="font-size:13px; color:#a8a8a8; margin-top:6px; line-height:1.4;">Your account is in good standing. You haven't posted anything that goes against our Community Guidelines.</p>
      </div>

      <div style="padding:8px 16px; display:flex; flex-direction:column; gap:10px;">
        <div style="background:#141418; border:1px solid #26262c; border-radius:12px; padding:12px 14px; display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong style="font-size:13.5px; color:#fff; display:block;">Removed content</strong>
            <span style="font-size:12px; color:#8e8e93;">No posts or loops removed</span>
          </div>
          <span style="color:#22c55e; font-weight:700;">✅</span>
        </div>

        <div style="background:#141418; border:1px solid #26262c; border-radius:12px; padding:12px 14px; display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong style="font-size:13.5px; color:#fff; display:block;">What can be recommended</strong>
            <span style="font-size:12px; color:#8e8e93;">Eligible for Explore & Reels</span>
          </div>
          <span style="color:#22c55e; font-weight:700;">✅</span>
        </div>

        <div style="background:#141418; border:1px solid #26262c; border-radius:12px; padding:12px 14px; display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong style="font-size:13.5px; color:#fff; display:block;">Features you can use</strong>
            <span style="font-size:12px; color:#8e8e93;">Live, Polls, Reels & DMs unlocked</span>
          </div>
          <span style="color:#22c55e; font-weight:700;">✅</span>
        </div>
      </div>
    `;

    modal.style.display = "flex";
    document.getElementById("closeAccStatusBtn").onclick = () => {
      modal.style.display = "none";
    };
  }

  function openRequestVerificationModal() {
    const me = getCurUser();
    let modal = document.getElementById("zyloopVerifyReqModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "zyloopVerifyReqModal";
      modal.style.cssText = "position:fixed; inset:0; background:#000000; z-index:9999; display:flex; flex-direction:column; overflow-y:auto;";
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div style="display:flex; align-items:center; gap:12px; padding:12px 14px; border-bottom:1px solid #1f1f1f;">
        <button id="closeVerifyReqBtn" style="background:transparent; border:none; color:#fff; font-size:20px; cursor:pointer;">←</button>
        <strong style="font-size:16px; color:#fff;">Request verification</strong>
      </div>

      <div style="padding:18px 16px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
          <strong style="font-size:16px; color:#fff;">Apply for ZYLOOP Verified</strong>
          <span style="font-size:16px;">☑️</span>
        </div>
        <p style="font-size:12.5px; color:#a8a8a8; line-height:1.4; margin-bottom:18px;">A verified badge next to your username confirms this is an authentic creator or public figure account.</p>

        <div style="font-size:12px; color:#8e8e93; font-weight:600; margin-bottom:6px;">Step 1: Confirm authenticity</div>
        <input id="verUsernameInp" type="text" value="${me}" readonly style="width:100%; background:#141418; border:1px solid #2c2c32; border-radius:10px; padding:10px 12px; color:#8e8e93; font-size:16px; margin-bottom:10px;">
        <input id="verFullNameInp" type="text" placeholder="Full legal name (e.g., Jagadeesh E)" style="width:100%; background:#141418; border:1px solid #2c2c32; border-radius:10px; padding:10px 12px; color:#fff; font-size:16px; margin-bottom:16px;">

        <div style="font-size:12px; color:#8e8e93; font-weight:600; margin-bottom:6px;">Step 2: Select category</div>
        <select id="verCategorySel" style="width:100%; background:#141418; border:1px solid #2c2c32; border-radius:10px; padding:10px 12px; color:#fff; font-size:16px; margin-bottom:20px;">
          <option value="Digital Creator">Digital Creator</option>
          <option value="Video Editor / Filmmaker">Video Editor / Filmmaker</option>
          <option value="Gamer / Streamer">Gamer / Streamer</option>
          <option value="Blogger / Influencer">Blogger / Influencer</option>
          <option value="Developer / Tech">Developer / Tech</option>
        </select>

        <button id="submitVerifyReqBtn" style="width:100%; padding:12px; border-radius:10px; border:none; background:#0095f6; color:#fff; font-size:14px; font-weight:700; cursor:pointer;">Submit & Activate Badge ☑️</button>
      </div>
    `;

    modal.style.display = "flex";
    document.getElementById("closeVerifyReqBtn").onclick = () => {
      modal.style.display = "none";
    };

    document.getElementById("submitVerifyReqBtn").onclick = () => {
      const fullName = document.getElementById("verFullNameInp").value.trim();
      if (!fullName) {
        alert("Please enter your Full Name first.");
        return;
      }
      try {
        if (typeof safeSet === "function") safeSet(`zyloopVerified_${me}`, "true");
        else localStorage.setItem(`zyloopVerified_${me}`, "true");
      } catch (e) {}
      modal.style.display = "none";
      if (typeof renderFeed === "function") renderFeed();
      alert(`☑️ Verified Badge Approved for ${me} (${fullName})!`);
    };
  }

  // Always inject into Profile ☰ Settings Sheet whenever ☰ is opened
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("#igTopMenuBtn, #igMenuDrawerBtn");
    if (!btn) return;
    setTimeout(() => {
      const sheet = document.getElementById("zyloopIgSettingsSheet");
      if (!sheet) return;
      const listBox = sheet.querySelector("div[style*='flex-direction:column']");
      if (!listBox || listBox.querySelector(".ig-sec10-menu-item")) return;

      const addRow = (text, handler) => {
        const b = document.createElement("button");
        b.className = "ig-sec10-menu-item";
        b.textContent = text;
        b.style.cssText = "text-align:left; padding:10px 12px; border-radius:10px; border:none; background:#1c1c2b; color:#fff; font-size:14px; cursor:pointer;";
        b.onclick = () => {
          sheet.classList.add("hidden");
          handler();
        };
        listBox.insertBefore(b, listBox.lastElementChild);
      };

      addRow("🛡️ Account Status", openAccountStatusModal);
      addRow("☑️ Request Verification", openRequestVerificationModal);
    }, 35);
  }, true);
})();

// 11. NATIVE MOBILE FINISH: FEED DOUBLE-TAP HEART + ANDROID BACK BUTTON + DEEP LINKS + SOUND/HAPTICS
(function () {
  function playSoftPopSound() {
    try {
      if (navigator.vibrate) navigator.vibrate(18);
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(840, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    } catch (e) {}
  }

  // 1) Classic Instagram Double-Tap Heart Burst on Feed Photos
  function bindFeedDoubleTapLikes() {
    if (typeof feed === "undefined" || !feed) return;
    feed.querySelectorAll(".post").forEach((card) => {
      const postId = Number(card.dataset.postId);
      const img = card.querySelector(".post-img");
      if (!postId || !img || img.dataset.dblTapBound) return;
      img.dataset.dblTapBound = "1";

      const wrap = img.parentElement;
      if (getComputedStyle(wrap).position === "static") wrap.style.position = "relative";

      let lastTapTs = 0;
      img.addEventListener("touchend", (e) => {
        if (e.touches && e.touches.length > 0) return;
        const now = Date.now();
        if (now - lastTapTs < 290) {
          playSoftPopSound();
          const burst = document.createElement("div");
          burst.textContent = "❤️";
          burst.style.cssText = "position:absolute; left:50%; top:50%; transform:translate(-50%,-50%) scale(0.3); font-size:86px; pointer-events:none; transition:transform 0.32s cubic-bezier(0.17,0.89,0.32,1.28), opacity 0.4s ease; opacity:1; z-index:25; filter:drop-shadow(0 6px 18px rgba(0,0,0,0.6));";
          wrap.appendChild(burst);
          requestAnimationFrame(() => { burst.style.transform = "translate(-50%,-50%) scale(1.25)"; });
          setTimeout(() => { burst.style.opacity = "0"; }, 360);
          setTimeout(() => burst.remove(), 760);

          const postObj = (typeof posts !== "undefined" && Array.isArray(posts)) ? posts.find((p) => p.id === postId) : null;
          if (postObj && !postObj.liked && typeof toggleLike === "function") {
            toggleLike(postId);
          }
        }
        lastTapTs = now;
      }, { passive: true });
    });
  }

  // 2) Android Hardware Back Button closes open modals/drawers cleanly
  function setupHardwareBackHandler() {
    if (window._zyloopBackBound) return;
    window._zyloopBackBound = true;
    history.pushState({ zyloopBase: true }, "");

    window.addEventListener("popstate", () => {
      const overlayIds = [
        "zyloopStoryViewer",
        "zyloopReelsOverlay",
        "zyloopIgCommentsDrawer",
        "zyloopIgSendDmSheet",
        "zyloopOtherUserProfileModal",
        "zyloopFollowListSheet",
        "zyloopLiveStreamModal",
        "zyloopIgQrModal",
        "zyloopYourActivityModal",
        "zyloopSharedMediaModal",
        "zyloopAudioPageModal",
        "zyloopGridPeekModal",
        "zyloopGroupRoomModal",
        "zyloopLikesListModal"
      ];

      let closedOne = false;
      for (const id of overlayIds) {
        const el = document.getElementById(id);
        if (el && el.style.display && el.style.display !== "none") {
          el.style.display = "none";
          closedOne = true;
          break;
        }
      }

      if (!closedOne) {
        document.querySelectorAll(".modal:not(.hidden)").forEach((m) => {
          m.classList.add("hidden");
          closedOne = true;
        });
      }

      history.pushState({ zyloopBase: true }, "");
    });
  }

  // 3) Deep Link Handler (?user=@handle or ?action=reels/dm/create)
  function handleLaunchQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const targetUser = params.get("user");
    const action = params.get("action");

    if (targetUser && typeof window.openUserProfileModal === "function") {
      setTimeout(() => window.openUserProfileModal(targetUser), 600);
    } else if (action === "reels") {
      document.getElementById("openReelsModeBtn")?.click();
    } else if (action === "dm" && typeof navBtns !== "undefined" && navBtns.messages) {
      navBtns.messages.click();
    } else if (action === "create") {
      const plusBtn = Array.from(document.querySelectorAll("button")).find((b) => b.dataset.igNavSvg === "1" && b.innerHTML.includes("rect x=\"3\""));
      if (plusBtn) plusBtn.click();
    }
  }

  if (typeof renderFeed === "function") {
    const prevFeedFn = renderFeed;
    renderFeed = function () {
      prevFeedFn.apply(this, arguments);
      bindFeedDoubleTapLikes();
    };
  }

  setTimeout(() => {
    bindFeedDoubleTapLikes();
    setupHardwareBackHandler();
    handleLaunchQueryParams();
  }, 2400);
})();
