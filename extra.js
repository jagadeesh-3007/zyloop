// ZYLOOP EXTRA PRO PACK:
// 1. Group Chat & Broadcast Channels
// 2. DM Voice Notes & Vanish Mode
// 3. Add Post to Loop (Story Reshare)
// 4. Pin Posts & Archive
// 5. Multi-Account Switcher
// 6. Pin Top Comment & Block User

(function () {
  const DAY_MS = 24 * 60 * 60 * 1000;

  function extToast(msg) {
    let t = document.getElementById("zyloopToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "zyloopToast";
      t.style.cssText = "position:fixed; bottom:76px; left:50%; transform:translateX(-50%); background:#1e1e2e; color:#fff; border:1px solid #3a3a52; padding:9px 16px; border-radius:20px; font-size:13px; z-index:10000; opacity:0; transition:opacity 0.25s ease; pointer-events:none; white-space:nowrap;";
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

  // =========================================================================
  // 1) BLOCK USER SYSTEM (Filters Feed, Stories & DMs)
  // =========================================================================
  function getBlockedUsers() {
    try {
      return JSON.parse(safeGet(`zyloopBlocked_${meHandle()}`) || "[]");
    } catch (e) {
      return [];
    }
  }

  function toggleBlockUser(targetHandle) {
    if (!targetHandle || targetHandle === meHandle()) return;
    let list = getBlockedUsers();
    if (list.includes(targetHandle)) {
      list = list.filter((h) => h !== targetHandle);
      extToast(`Unblocked ${targetHandle} ✅`);
    } else {
      if (!confirm(`Block ${targetHandle}? Their posts and messages will be hidden.`)) return;
      list.push(targetHandle);
      extToast(`Blocked ${targetHandle} 🚫`);
    }
    safeSet(`zyloopBlocked_${meHandle()}`, JSON.stringify(list));
    if (typeof renderFeed === "function") renderFeed();
    if (typeof renderChatList === "function") renderChatList();
  }

  // =========================================================================
  // 2) GROUP CHAT & BROADCAST CHANNELS
  // =========================================================================
  let groupsList = [];
  let activeGroupObj = null;
  let unsubGroupMsgs = null;

  function loadLocalGroups() {
    try {
      groupsList = JSON.parse(safeGet("zyloopGroups") || "[]");
    } catch (e) {
      groupsList = [];
    }
  }

  function saveLocalGroups() {
    safeSet("zyloopGroups", JSON.stringify(groupsList));
  }

  function openGroupChannelRoom(group) {
    activeGroupObj = group;
    let modal = document.getElementById("zyloopGroupRoomModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "zyloopGroupRoomModal";
      modal.style.cssText = "position:fixed; inset:0; background:#0b0b12; z-index:9995; display:flex; flex-direction:column;";
      document.body.appendChild(modal);
    }

    const isBroadcast = group.type === "broadcast";
    const canSend = !isBroadcast || group.owner === meHandle();

    modal.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; padding:12px 14px; background:#141422; border-bottom:1px solid #26263a;">
        <div style="display:flex; align-items:center; gap:10px;">
          <button id="closeGroupRoomBtn" style="background:#232336; border:none; color:#fff; padding:6px 11px; border-radius:10px; font-size:14px;">←</button>
          <div>
            <strong style="color:#fff; font-size:15px;">${isBroadcast ? "📢" : "👥"} ${group.name}</strong>
            <div style="font-size:11px; color:#9e9eb8;">${isBroadcast ? "Broadcast Channel • Owner: " + group.owner : "Group Chat • " + (group.members || []).length + " members"}</div>
          </div>
        </div>
      </div>
      <div id="zyloopGroupMsgsBox" style="flex:1; overflow-y:auto; padding:14px; display:flex; flex-direction:column; gap:8px;"></div>
      ${canSend ? `
        <div style="display:flex; gap:8px; padding:10px 12px; background:#141422; border-top:1px solid #26263a;">
          <input id="zyloopGroupMsgInput" type="text" placeholder="${isBroadcast ? "Send broadcast update..." : "Message group..."}" style="flex:1; padding:10px 14px; border-radius:20px; border:1px solid #2e2e44; background:#0d0d16; color:#fff; font-size:13px;">
          <button id="zyloopGroupSendBtn" class="neon-btn" style="padding:10px 16px; border-radius:20px; font-size:13px;">Send</button>
        </div>
      ` : `<div style="padding:12px; text-align:center; font-size:12px; color:#888; background:#141422; border-top:1px solid #26263a;">📢 Only ${group.owner} can post in this Broadcast Channel.</div>`}
    `;
    modal.style.display = "flex";

    document.getElementById("closeGroupRoomBtn").onclick = () => {
      modal.style.display = "none";
      if (unsubGroupMsgs) {
        unsubGroupMsgs();
        unsubGroupMsgs = null;
      }
    };

    const msgBox = document.getElementById("zyloopGroupMsgsBox");
    const renderGrpMsgs = (arr) => {
      const blocked = getBlockedUsers();
      const visible = arr.filter((m) => !blocked.includes(m.sender));
      msgBox.innerHTML = visible.length === 0
        ? `<p style="color:#777; font-size:13px; text-align:center; margin-top:20px;">No messages yet. Start the vibe!</p>`
        : visible.map((m) => {
            const mine = m.sender === meHandle();
            return `
              <div style="align-self:${mine ? "flex-end" : "flex-start"}; max-width:78%; background:${mine ? "linear-gradient(135deg,#9333ea,#ec4899)" : "#1c1c2c"}; color:#fff; padding:9px 13px; border-radius:14px; font-size:13px;">
                ${!mine ? `<div style="font-size:10px; color:#a5b4fc; font-weight:600; margin-bottom:2px;">${m.sender}</div>` : ""}
                <div>${m.text}</div>
              </div>
            `;
          }).join("");
      msgBox.scrollTop = msgBox.scrollHeight;
    };

    const localKey = `zyloopGrpMsgs_${group.id}`;
    renderGrpMsgs(JSON.parse(safeGet(localKey) || "[]"));

    if (unsubGroupMsgs) unsubGroupMsgs();
    if (typeof db !== "undefined" && db) {
      unsubGroupMsgs = db.collection("zyloop_groups").doc(String(group.id)).collection("messages")
        .orderBy("createdAt", "asc")
        .onSnapshot((snap) => {
          const live = [];
          snap.forEach((d) => live.push(d.data()));
          safeSet(localKey, JSON.stringify(live));
          renderGrpMsgs(live);
        });
    }

    const sendBtn = document.getElementById("zyloopGroupSendBtn");
    const inp = document.getElementById("zyloopGroupMsgInput");
    if (sendBtn && inp) {
      const sendGrp = () => {
        const txt = inp.value.trim();
        if (!txt) return;
        inp.value = "";
        const msgObj = { sender: meHandle(), text: txt, createdAt: Date.now() };
        const cur = JSON.parse(safeGet(localKey) || "[]");
        cur.push(msgObj);
        safeSet(localKey, JSON.stringify(cur));
        renderGrpMsgs(cur);
        if (typeof db !== "undefined" && db) {
          db.collection("zyloop_groups").doc(String(group.id)).collection("messages").add(msgObj).catch(() => {});
        }
      };
      sendBtn.onclick = sendGrp;
      inp.onkeydown = (e) => { if (e.key === "Enter") sendGrp(); };
    }
  }

  function renderGroupsAndChannelsBar() {
    if (typeof chatList === "undefined" || !chatList || !chatList.parentNode) return;
    let sec = document.getElementById("zyloopGroupsSection");
    if (!sec) {
      sec = document.createElement("div");
      sec.id = "zyloopGroupsSection";
      sec.style.cssText = "padding:8px 12px; border-bottom:1px solid #222234; margin-bottom:6px;";
      chatList.parentNode.insertBefore(sec, chatList);
    }

    sec.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <span style="font-size:11px; color:#9e9eb8; font-weight:600;">GROUPS & CHANNELS</span>
        <div style="display:flex; gap:6px;">
          <button id="newBroadcastBtn" style="background:#1c1c2e; border:1px solid #2e2e44; color:#fff; padding:4px 9px; border-radius:12px; font-size:11px; cursor:pointer;">+ Broadcast 📢</button>
          <button id="newGroupChatBtn" class="neon-btn" style="padding:4px 10px; border-radius:12px; font-size:11px;">+ Group 👥</button>
        </div>
      </div>
      <div style="display:flex; gap:8px; overflow-x:auto; scrollbar-width:none;">
        ${groupsList.length === 0
          ? `<span style="font-size:12px; color:#777;">Create a Group Chat or Broadcast Channel for your squad!</span>`
          : groupsList.map((g, i) => `
              <button data-grp-idx="${i}" style="flex:0 0 auto; background:#181826; border:1px solid ${g.type === "broadcast" ? "#ec489966" : "#06b6d466"}; color:#fff; padding:7px 12px; border-radius:14px; font-size:12px; cursor:pointer;">
                ${g.type === "broadcast" ? "📢" : "👥"} ${g.name}
              </button>
            `).join("")
        }
      </div>
    `;

    document.getElementById("newGroupChatBtn").onclick = () => {
      const name = prompt("Group Name (e.g., College Squad, Edits Gang):");
      if (!name || !name.trim()) return;
      const g = { id: String(Date.now()), name: name.trim(), type: "group", owner: meHandle(), members: [meHandle()], createdAt: Date.now() };
      groupsList.unshift(g);
      saveLocalGroups();
      renderGroupsAndChannelsBar();
      if (typeof db !== "undefined" && db) db.collection("zyloop_groups").doc(g.id).set(g).catch(() => {});
      extToast("Group created! 👥");
    };

    document.getElementById("newBroadcastBtn").onclick = () => {
      const name = prompt("Broadcast Channel Name (e.g., Jagadeesh Updates):");
      if (!name || !name.trim()) return;
      const g = { id: String(Date.now()), name: name.trim(), type: "broadcast", owner: meHandle(), members: [meHandle()], createdAt: Date.now() };
      groupsList.unshift(g);
      saveLocalGroups();
      renderGroupsAndChannelsBar();
      if (typeof db !== "undefined" && db) db.collection("zyloop_groups").doc(g.id).set(g).catch(() => {});
      extToast("Broadcast Channel live! 📢");
    };

    sec.querySelectorAll("[data-grp-idx]").forEach((btn) => {
      btn.onclick = () => openGroupChannelRoom(groupsList[Number(btn.getAttribute("data-grp-idx"))]);
    });
  }

  loadLocalGroups();
  if (typeof db !== "undefined" && db) {
    db.collection("zyloop_groups").onSnapshot((snap) => {
      const merged = [];
      snap.forEach((d) => { if (d.data()?.name) merged.push({ ...d.data(), id: String(d.id) }); });
      if (merged.length > 0) {
        groupsList = merged.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        saveLocalGroups();
        renderGroupsAndChannelsBar();
      }
    });
  }

  // =========================================================================
  // 3) DM VOICE NOTES (🎤) + VANISH MODE (👻) + BLOCK USER BUTTON
  // =========================================================================
  let vanishActive = false;
  let mediaRecorder = null;
  let audioChunks = [];

  function setupDmVoiceAndVanish() {
    if (typeof chatTextInput === "undefined" || !chatTextInput || !chatTextInput.parentNode) return;

    // Voice Note Mic Button
    if (!document.getElementById("zyloopVoiceNoteBtn")) {
      const micBtn = document.createElement("button");
      micBtn.id = "zyloopVoiceNoteBtn";
      micBtn.type = "button";
      micBtn.textContent = "🎤";
      micBtn.title = "Tap to Record / Stop Voice Note";
      micBtn.style.cssText = "background:#1e1e2e; border:1px solid #35354f; color:#fff; border-radius:50%; width:38px; height:38px; font-size:16px; cursor:pointer; flex-shrink:0;";
      chatTextInput.parentNode.insertBefore(micBtn, chatTextInput);

      micBtn.onclick = async () => {
        if (mediaRecorder && mediaRecorder.state === "recording") {
          mediaRecorder.stop();
          micBtn.textContent = "🎤";
          micBtn.style.background = "#1e1e2e";
          return;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          audioChunks = [];
          mediaRecorder = new MediaRecorder(stream);
          mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) audioChunks.push(e.data); };
          mediaRecorder.onstop = () => {
            stream.getTracks().forEach((tr) => tr.stop());
            const blob = new Blob(audioChunks, { type: "audio/webm" });
            const reader = new FileReader();
            reader.onloadend = () => {
              const audioDataUrl = reader.result;
              if (!currentChatUser) return;
              const voiceTag = `[VOICE_NOTE]${audioDataUrl}`;
              if (!chats[currentChatUser]) chats[currentChatUser] = [];
              chats[currentChatUser].push({ from: "me", text: voiceTag });
              if (typeof renderChatMessages === "function") renderChatMessages();
              if (typeof db !== "undefined" && db && !vanishActive) {
                const roomId = [meHandle().toLowerCase(), currentChatUser.toLowerCase()].sort().join("__");
                db.collection("chats").doc(roomId).collection("messages").add({
                  sender: meHandle(),
                  receiver: currentChatUser,
                  text: voiceTag,
                  createdAt: Date.now()
                }).catch(() => {});
              }
              extToast("Voice note sent! 🎤");
            };
            reader.readAsDataURL(blob);
          };
          mediaRecorder.start();
          micBtn.textContent = "⏹️";
          micBtn.style.background = "#dc2626";
          extToast("Recording... Tap ⏹️ to send");
        } catch (err) {
          extToast("Mic permission needed in Chrome settings 🎤");
        }
      };
    }

    // Vanish Mode & Block Button in Chat Header
    if (typeof activeChatName !== "undefined" && activeChatName && activeChatName.parentNode && !document.getElementById("zyloopVanishBtn")) {
      const ctrlRow = document.createElement("div");
      ctrlRow.style.cssText = "display:flex; gap:6px; margin-top:4px;";

      const vanishBtn = document.createElement("button");
      vanishBtn.id = "zyloopVanishBtn";
      vanishBtn.textContent = "👻 Vanish: OFF";
      vanishBtn.style.cssText = "background:#1e1e2e; border:1px solid #35354f; color:#ccc; padding:3px 8px; border-radius:10px; font-size:10px; cursor:pointer;";
      vanishBtn.onclick = () => {
        vanishActive = !vanishActive;
        vanishBtn.textContent = vanishActive ? "👻 Vanish: ON" : "👻 Vanish: OFF";
        vanishBtn.style.borderColor = vanishActive ? "#a855f7" : "#35354f";
        vanishBtn.style.color = vanishActive ? "#e879f9" : "#ccc";
        if (!vanishActive && currentChatUser) {
          chats[currentChatUser] = [];
          if (typeof renderChatMessages === "function") renderChatMessages();
          extToast("Vanish Mode turned off — messages cleared 👻");
        } else {
          extToast("👻 Vanish Mode ON — messages vanish on exit");
        }
      };

      const blkBtn = document.createElement("button");
      blkBtn.textContent = "🚫 Block";
      blkBtn.style.cssText = "background:#26161c; border:1px solid #7f1d1d; color:#fca5a5; padding:3px 8px; border-radius:10px; font-size:10px; cursor:pointer;";
      blkBtn.onclick = () => { if (currentChatUser) toggleBlockUser(currentChatUser); };

      ctrlRow.appendChild(vanishBtn);
      ctrlRow.appendChild(blkBtn);
      activeChatName.parentNode.appendChild(ctrlRow);
    }
  }

  // Render audio player inside DM bubbles if message starts with [VOICE_NOTE]
  if (typeof renderChatMessages === "function") {
    const prevRenderMsgs = renderChatMessages;
    renderChatMessages = function () {
      prevRenderMsgs.apply(this, arguments);
      const box = document.getElementById("chatMessages") || document.querySelector(".chat-messages");
      if (!box) return;
      Array.from(box.children).forEach((bubble) => {
        const txt = bubble.textContent || "";
        if (txt.includes("[VOICE_NOTE]")) {
          const src = txt.split("[VOICE_NOTE]")[1].trim();
          bubble.innerHTML = `<div style="font-size:11px; margin-bottom:4px;">🎤 Voice Note</div><audio controls src="${src}" style="height:30px; max-width:210px;"></audio>`;
        }
      });
    };
  }

  // =========================================================================
  // 4) ADD POST TO LOOP (🔁) + ARCHIVE OWN POST (🗄️) + PIN TOP COMMENT (📌)
  // =========================================================================
  function getArchivedIds() {
    try {
      return JSON.parse(safeGet(`zyloopArchived_${meHandle()}`) || "[]");
    } catch (e) {
      return [];
    }
  }

  function resharePostToLoop(postObj) {
    let imgData = postObj.image || "";
    if (!imgData) {
      const c = document.createElement("canvas");
      c.width = 540;
      c.height = 540;
      const ctx = c.getContext("2d");
      const grad = ctx.createLinearGradient(0, 0, 540, 540);
      grad.addColorStop(0, "#7e22ce");
      grad.addColorStop(1, "#ec4899");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 540, 540);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 26px sans-serif";
      ctx.fillText(postObj.user, 40, 220);
      ctx.font = "22px sans-serif";
      ctx.fillText((postObj.caption || "ZYLOOP Post").slice(0, 38), 40, 270);
      imgData = c.toDataURL("image/jpeg", 0.85);
    }

    const storyObj = {
      id: String(Date.now()),
      user: meHandle(),
      image: imgData,
      resharedFrom: postObj.user,
      createdAt: Date.now()
    };
    const raw = JSON.parse(safeGet("zyloopStories") || "[]");
    raw.unshift(storyObj);
    safeSet("zyloopStories", JSON.stringify(raw));
    if (typeof db !== "undefined" && db) {
      db.collection("zyloop_stories").doc(storyObj.id).set(storyObj).catch(() => {});
    }
    extToast(`🔁 Added ${postObj.user}'s post to your Loop!`);
    if (typeof renderFeed === "function") renderFeed();
  }

  function enhanceFeedWithExtraPack() {
    if (typeof feed === "undefined" || !feed) return;
    const blocked = getBlockedUsers();
    const archived = getArchivedIds();

    feed.querySelectorAll(".post").forEach((card) => {
      const likeBtn = card.querySelector('[onclick^="toggleLike("]');
      const match = likeBtn ? likeBtn.getAttribute("onclick").match(/toggleLike\((\d+)\)/) : null;
      const postId = match ? Number(match[1]) : null;
      const postObj = Array.isArray(posts) ? posts.find((p) => p.id === postId) : null;
      const author = postObj ? postObj.user : (card.querySelector(".post-header strong")?.textContent.trim() || "");

      // Hide blocked or archived posts
      if (blocked.includes(author) || (postId && archived.includes(postId))) {
        card.style.display = "none";
        return;
      }

      // Add "🔁 Add to Loop" button in extra actions
      const extraWrap = card.querySelector(".zyloop-extra-actions");
      if (extraWrap && postId && !extraWrap.querySelector(".zyloop-reloop-btn")) {
        const reloopBtn = document.createElement("button");
        reloopBtn.className = "zyloop-reloop-btn";
        reloopBtn.textContent = "🔁";
        reloopBtn.title = "Add Post to Your Loop";
        reloopBtn.style.cssText = "background:transparent; border:none; font-size:16px; cursor:pointer; padding:2px 4px;";
        reloopBtn.onclick = (e) => {
          e.stopPropagation();
          resharePostToLoop(postObj || {
            id: postId,
            user: author || "@zyloop",
            image: card.querySelector(".post-img")?.src || "",
            caption: card.querySelector(".post-caption, p")?.textContent || ""
          });
        };
        extraWrap.insertBefore(reloopBtn, extraWrap.firstChild);
      }

      // Add "🗄️ Archive" button on own posts
      const header = card.querySelector(".post-header") || card.firstElementChild;
      if (author === meHandle() && postId && header && !header.querySelector(".zyloop-arch-btn")) {
        const archBtn = document.createElement("button");
        archBtn.className = "zyloop-arch-btn";
        archBtn.textContent = "🗄️";
        archBtn.title = "Archive Post";
        archBtn.style.cssText = "background:transparent; border:none; font-size:15px; cursor:pointer; padding:4px 6px; opacity:0.85;";
        archBtn.onclick = (e) => {
          e.stopPropagation();
          const list = getArchivedIds();
          if (!list.includes(postId)) list.push(postId);
          safeSet(`zyloopArchived_${meHandle()}`, JSON.stringify(list));
          card.style.display = "none";
          extToast("Post moved to Archive 🗄️");
        };
        const editBtn = header.querySelector(".zyloop-edit-cap");
        if (editBtn) header.insertBefore(archBtn, editBtn);
        else header.appendChild(archBtn);
      }

      // Pin Top Comment on own posts
      if (author === meHandle() && postId) {
        const commentContainer = card.querySelector(".comments-list, .comments");
        const pinnedText = safeGet(`zyloopPinnedComment_${postId}`);
        if (commentContainer) {
          Array.from(commentContainer.children).forEach((cEl) => {
            if (pinnedText && cEl.textContent.includes(pinnedText)) {
              cEl.style.borderLeft = "2px solid #d946ef";
              cEl.style.paddingLeft = "6px";
              commentContainer.insertBefore(cEl, commentContainer.firstChild);
            }
            if (!cEl.querySelector(".zyloop-pin-c")) {
              const pinBtn = document.createElement("button");
              pinBtn.className = "zyloop-pin-c";
              pinBtn.textContent = "📌";
              pinBtn.title = "Pin Comment to Top";
              pinBtn.style.cssText = "background:transparent; border:none; font-size:11px; cursor:pointer; margin-left:6px;";
              pinBtn.onclick = (e) => {
                e.stopPropagation();
                const cleanTxt = cEl.textContent.replace(/[🤍❤️📌]/g, "").trim();
                safeSet(`zyloopPinnedComment_${postId}`, cleanTxt);
                commentContainer.insertBefore(cEl, commentContainer.firstChild);
                extToast("Comment pinned to top 📌");
              };
              cEl.appendChild(pinBtn);
            }
          });
        }
      }
    });
  }

  // =========================================================================
  // 5) MULTI-ACCOUNT SWITCHER (🔄) + PINNED GRID POSTS (📌) + ARCHIVE & BLOCKED VIEWER
  // =========================================================================
  function getSavedAccounts() {
    try {
      const list = JSON.parse(safeGet("zyloopSavedAccounts") || "[]");
      if (!list.includes(meHandle())) list.unshift(meHandle());
      return list;
    } catch (e) {
      return [meHandle()];
    }
  }

  function setupProfileExtraPack() {
    const profileInfo = document.querySelector(".profile-info");
    if (profileInfo) {
      const nameEl = profileInfo.querySelector("h2, h3");
      if (nameEl && !document.getElementById("zyloopAccSwitchBtn")) {
        const swBtn = document.createElement("button");
        swBtn.id = "zyloopAccSwitchBtn";
        swBtn.textContent = "🔄 Switch";
        swBtn.style.cssText = "margin-left:8px; background:#232336; border:1px solid #3a3a54; color:#fff; padding:3px 9px; border-radius:12px; font-size:11px; cursor:pointer; vertical-align:middle;";
        nameEl.appendChild(swBtn);

        const accModal = document.createElement("div");
        accModal.id = "zyloopAccModal";
        accModal.className = "modal hidden";
        accModal.innerHTML = `
          <div class="modal-card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <h3>🔄 Switch Account</h3>
              <button id="closeAccModalBtn" style="background:#262636; border:none; color:#fff; padding:5px 10px; border-radius:8px;">✕</button>
            </div>
            <div id="zyloopAccList"></div>
            <button id="addNewSwitchAccBtn" class="neon-btn" style="width:100%; padding:10px; margin-top:10px; font-size:13px;">+ Add / Switch Account</button>
          </div>
        `;
        document.body.appendChild(accModal);

        swBtn.onclick = () => {
          const list = getSavedAccounts();
          safeSet("zyloopSavedAccounts", JSON.stringify(list));
          const listEl = document.getElementById("zyloopAccList");
          listEl.innerHTML = list.map((acc) => `
            <div data-sw-acc="${acc}" style="display:flex; justify-content:space-between; align-items:center; padding:10px; border-bottom:1px solid #252536; cursor:pointer;">
              <strong style="color:#fff;">${acc}</strong>
              <span style="font-size:12px; color:${acc === meHandle() ? "#22c55e" : "#888"};">${acc === meHandle() ? "Active ●" : "Switch →"}</span>
            </div>
          `).join("");
          listEl.querySelectorAll("[data-sw-acc]").forEach((row) => {
            row.onclick = () => {
              const target = row.getAttribute("data-sw-acc");
              if (typeof applyUserSession === "function") applyUserSession(target);
              accModal.classList.add("hidden");
              extToast(`Switched to ${target} 🔄`);
            };
          });
          accModal.classList.remove("hidden");
        };
        document.getElementById("closeAccModalBtn").onclick = () => accModal.classList.add("hidden");
        document.getElementById("addNewSwitchAccBtn").onclick = () => {
          let handle = prompt("Enter username to add/switch (e.g., @capcut_efxx):");
          if (!handle || !handle.trim()) return;
          handle = handle.trim().startsWith("@") ? handle.trim() : "@" + handle.trim();
          const list = getSavedAccounts();
          if (!list.includes(handle)) list.push(handle);
          safeSet("zyloopSavedAccounts", JSON.stringify(list));
          if (typeof applyUserSession === "function") applyUserSession(handle);
          accModal.classList.add("hidden");
          extToast(`Switched to ${handle} 🔄`);
        };
      }
    }

    // Archive & Blocked Manager Buttons on Profile
    if (typeof logoutBtn !== "undefined" && logoutBtn && logoutBtn.parentNode && !document.getElementById("zyloopArchiveViewBtn")) {
      const row = document.createElement("div");
      row.style.cssText = "display:flex; gap:8px; justify-content:center; margin-top:8px; flex-wrap:wrap;";

      const archViewBtn = document.createElement("button");
      archViewBtn.id = "zyloopArchiveViewBtn";
      archViewBtn.textContent = "🗄️ Archive";
      archViewBtn.style.cssText = "padding:8px 12px; font-size:12px; border-radius:10px; border:1px solid #2e2e44; background:#1c1c2b; color:#fff; cursor:pointer;";

      const blkViewBtn = document.createElement("button");
      blkViewBtn.id = "zyloopBlockedViewBtn";
      blkViewBtn.textContent = "🛡️ Blocked";
      blkViewBtn.style.cssText = "padding:8px 12px; font-size:12px; border-radius:10px; border:1px solid #2e2e44; background:#1c1c2b; color:#fff; cursor:pointer;";

      archViewBtn.onclick = () => {
        const archIds = getArchivedIds();
        if (archIds.length === 0) {
          extToast("No archived posts yet 🗄️");
          return;
        }
        if (confirm(`You have ${archIds.length} archived post(s). Restore all back to feed?`)) {
          safeSet(`zyloopArchived_${meHandle()}`, "[]");
          if (typeof renderFeed === "function") renderFeed();
          extToast("All archived posts restored! ✅");
        }
      };

      blkViewBtn.onclick = () => {
        const list = getBlockedUsers();
        if (list.length === 0) {
          extToast("No blocked users 🛡️");
          return;
        }
        const target = prompt(`Blocked users: ${list.join(", ")}\nType a username to unblock:`);
        if (target && list.includes(target.trim())) {
          toggleBlockUser(target.trim());
        }
      };

      row.appendChild(archViewBtn);
      row.appendChild(blkViewBtn);
      logoutBtn.parentNode.appendChild(row);
    }

    // Pin Posts in 3-Column Grid (Tap any grid photo to Pin/Unpin to top)
    const gridWrap = document.getElementById("zyloopProfilePhotoGrid");
    if (gridWrap) {
      const pinnedIds = JSON.parse(safeGet(`zyloopPinnedGrid_${meHandle()}`) || "[]");
      const myPosts = Array.isArray(posts) ? posts.filter((p) => p.user === meHandle() && p.image && !getArchivedIds().includes(p.id)) : [];
      if (myPosts.length > 0) {
        const sorted = [
          ...myPosts.filter((p) => pinnedIds.includes(p.id)),
          ...myPosts.filter((p) => !pinnedIds.includes(p.id))
        ];
        gridWrap.innerHTML = `
          <div style="font-size:11px; color:#9e9eb8; margin-bottom:8px; font-weight:600;">MY POSTS GRID (${sorted.length}) • Tap to 📌 Pin</div>
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:4px;">
            ${sorted.map((p) => {
              const isPin = pinnedIds.includes(p.id);
              return `
                <div data-pin-post="${p.id}" style="position:relative; cursor:pointer;">
                  <img src="${p.image}" style="width:100%; aspect-ratio:1/1; object-fit:cover; border-radius:6px; display:block;">
                  ${isPin ? `<span style="position:absolute; top:4px; right:4px; background:rgba(0,0,0,0.7); border-radius:6px; padding:1px 4px; font-size:11px;">📌</span>` : ""}
                </div>
              `;
            }).join("")}
          </div>
        `;
        gridWrap.querySelectorAll("[data-pin-post]").forEach((el) => {
          el.onclick = () => {
            const id = Number(el.getAttribute("data-pin-post"));
            let pins = JSON.parse(safeGet(`zyloopPinnedGrid_${meHandle()}`) || "[]");
            if (pins.includes(id)) {
              pins = pins.filter((x) => x !== id);
              extToast("Unpinned from grid");
            } else {
              if (pins.length >= 3) pins.pop();
              pins.unshift(id);
              extToast("Pinned to top of Profile 📌");
            }
            safeSet(`zyloopPinnedGrid_${meHandle()}`, JSON.stringify(pins));
            setupProfileExtraPack();
          };
        });
      }
    }
  }

  if (typeof renderFeed === "function") {
    const prevFeedFn = renderFeed;
    renderFeed = function () {
      prevFeedFn.apply(this, arguments);
      enhanceFeedWithExtraPack();
      setupProfileExtraPack();
    };
  }

  setTimeout(() => {
    renderGroupsAndChannelsBar();
    setupDmVoiceAndVanish();
    enhanceFeedWithExtraPack();
    setupProfileExtraPack();
  }, 550);
})();

// 10. MOBILE ZOOM LOCK + COMPACT INSTAGRAM PROFILE LAYOUT
(function () {
  // 1) Global Mobile Viewport & Auto-Zoom Fix
  let lockStyle = document.getElementById("zyloopMobileLockCss");
  if (!lockStyle) {
    lockStyle = document.createElement("style");
    lockStyle.id = "zyloopMobileLockCss";
    document.head.appendChild(lockStyle);
  }
  lockStyle.textContent = `
    html, body {
      max-width: 100vw !important;
      overflow-x: hidden !important;
      touch-action: pan-y;
      -webkit-text-size-adjust: 100% !important;
    }
    * {
      box-sizing: border-box !important;
    }
    .app-container, main, section, header, nav, .bottom-nav, .feed, .post, #profileScreen, .profile-screen {
      max-width: 100vw !important;
      overflow-x: hidden !important;
    }
    /* Prevents Android Chrome from zooming in when tapping any text box */
    input, textarea, select {
      font-size: 16px !important;
    }
    .post-img, img, video {
      max-width: 100% !important;
    }
    /* Hide old stretched desktop-style button rows on Profile */
    .profile-header, .profile-info {
      max-width: 100% !important;
      flex-wrap: wrap !important;
    }
  `;

  // 2) Build Compact Instagram-Style Mobile Profile Header
  function buildInstaMobileProfile() {
    const profileAvatar = document.querySelector(".profile-avatar");
    const profileStats = document.querySelector(".profile-stats");
    const profileInfo = document.querySelector(".profile-info");
    if (!profileAvatar || !profileStats) return;

    const profileRoot = profileStats.parentElement;
    if (!profileRoot) return;

    // Hide old stretched button rows safely (keep them in DOM so clicks still work)
    if (typeof logoutBtn !== "undefined" && logoutBtn && logoutBtn.parentNode) {
      Array.from(logoutBtn.parentNode.children).forEach((el) => {
        if (el.tagName === "BUTTON" || el.querySelector("button")) {
          el.style.display = "none";
        }
      });
    }
    const oldHeader = profileAvatar.closest(".profile-header");
    if (oldHeader && oldHeader !== profileRoot) {
      oldHeader.style.display = "none";
    }
    if (profileInfo && profileInfo !== profileRoot) {
      profileInfo.style.display = "none";
    }
    profileStats.style.display = "none";

    // Extract current stats & profile info
    const statBoxes = profileStats.children;
    const postsCount = statBoxes[0] ? (statBoxes[0].querySelector("strong, span, h3, h4")?.textContent || "0") : "0";
    const followersCount = statBoxes[1] ? (statBoxes[1].querySelector("strong, span, h3, h4")?.textContent || "130") : "130";
    const followingCount = statBoxes[2] ? (statBoxes[2].querySelector("strong, span, h3, h4")?.textContent || "2") : "2";

    const me = (typeof currentUser !== "undefined" && currentUser) ? currentUser : "@jagadeesh";
    const savedProf = JSON.parse(safeGet(`zyloopProfile_${me}`) || "{}");
    const bioText = savedProf.bio || "ZYLOOP Creator ✨";
    const isVerified = safeGet(`zyloopVerified_${me}`) !== "false";

    let instaCard = document.getElementById("zyloopInstaProfileCard");
    if (!instaCard) {
      instaCard = document.createElement("div");
      instaCard.id = "zyloopInstaProfileCard";
      instaCard.style.cssText = "width:100%; padding:10px 14px 6px; background:transparent;";
      profileRoot.insertBefore(instaCard, profileRoot.firstChild);
    }

    const avatarHtml = savedProf.dp
      ? `<img src="${savedProf.dp}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">`
      : `<span style="font-size:26px; font-weight:700; color:#fff;">${me.replace("@", "")[0].toUpperCase()}</span>`;

    instaCard.innerHTML = `
      <!-- Top Username & Menu Bar -->
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <div style="display:flex; align-items:center; gap:6px; min-width:0;">
          <strong style="font-size:17px; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${me}</strong>
          <span id="igVerifyToggle" style="font-size:14px; cursor:pointer;">${isVerified ? "☑️" : ""}</span>
          <button id="igSwitchAccBtn" style="background:#1e1e2e; border:1px solid #32324a; color:#ddd; font-size:11px; padding:2px 8px; border-radius:10px; cursor:pointer;">▾ Switch</button>
        </div>
        <button id="igMenuDrawerBtn" style="background:transparent; border:none; color:#fff; font-size:22px; cursor:pointer; padding:2px 6px; line-height:1;">☰</button>
      </div>

      <!-- Avatar + 3 Stats Row (Exact Instagram Mobile Proportion) -->
      <div style="display:flex; align-items:center; justify-content:space-between; gap:14px; margin-bottom:10px;">
        <div style="width:74px; height:74px; border-radius:50%; padding:2px; background:linear-gradient(135deg,#a855f7,#ec4899); flex-shrink:0;">
          <div style="width:100%; height:100%; border-radius:50%; background:#141422; display:flex; align-items:center; justify-content:center; overflow:hidden; border:2px solid #0b0b12;">
            ${avatarHtml}
          </div>
        </div>
        <div style="flex:1; display:flex; justify-content:space-around; text-align:center;">
          <div>
            <div style="font-size:16px; font-weight:700; color:#fff;">${postsCount}</div>
            <div style="font-size:12px; color:#a0a0b8;">Posts</div>
          </div>
          <div>
            <div style="font-size:16px; font-weight:700; color:#fff;">${followersCount}</div>
            <div style="font-size:12px; color:#a0a0b8;">Followers</div>
          </div>
          <div>
            <div style="font-size:16px; font-weight:700; color:#fff;">${followingCount}</div>
            <div style="font-size:12px; color:#a0a0b8;">Following</div>
          </div>
        </div>
      </div>

      <!-- Left-Aligned Bio -->
      <div style="margin-bottom:12px;">
        <div style="font-size:13px; color:#e4e4f2; line-height:1.35;">${bioText}</div>
      </div>

      <!-- 2 Clean Instagram Pill Buttons (50% / 50%) -->
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:6px;">
        <button id="igEditProfileBtn" style="padding:8px 0; border-radius:8px; border:none; background:#232334; color:#fff; font-size:13px; font-weight:600; cursor:pointer;">Edit profile</button>
        <button id="igSavedPostsBtn" style="padding:8px 0; border-radius:8px; border:none; background:#232334; color:#fff; font-size:13px; font-weight:600; cursor:pointer;">Saved 🔖</button>
      </div>
    `;

    // Wire buttons to existing modals
    document.getElementById("igSwitchAccBtn").onclick = () => {
      const btn = document.getElementById("zyloopAccSwitchBtn");
      if (btn) btn.click();
    };

    document.getElementById("igEditProfileBtn").onclick = () => {
      const editBtn = Array.from(document.querySelectorAll("button")).find((b) => b.textContent.trim() === "Edit Profile");
      if (editBtn) editBtn.click();
    };

    document.getElementById("igSavedPostsBtn").onclick = () => {
      const sBtn = document.getElementById("zyloopSavedBtn");
      if (sBtn) sBtn.click();
    };

    // Instagram Bottom-Sheet Settings Menu (☰)
    let menuSheet = document.getElementById("zyloopIgSettingsSheet");
    if (!menuSheet) {
      menuSheet = document.createElement("div");
      menuSheet.id = "zyloopIgSettingsSheet";
      menuSheet.className = "modal hidden";
      menuSheet.innerHTML = `
        <div class="modal-card" style="width:92%; max-width:360px; padding:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; border-bottom:1px solid #26263a; padding-bottom:8px;">
            <strong style="font-size:15px;">Settings & Activity</strong>
            <button id="closeIgSheetBtn" style="background:#262636; border:none; color:#fff; padding:4px 9px; border-radius:8px;">✕</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button data-trigger="zyloopThemeBtn" style="text-align:left; padding:10px 12px; border-radius:10px; border:none; background:#1c1c2b; color:#fff; font-size:14px;">🎨 App Themes</button>
            <button data-trigger="zyloopPrivacyBtn" style="text-align:left; padding:10px 12px; border-radius:10px; border:none; background:#1c1c2b; color:#fff; font-size:14px;">🔒 Account Privacy (Public / Private)</button>
            <button data-trigger="zyloopCfManageBtn" style="text-align:left; padding:10px 12px; border-radius:10px; border:none; background:#1c1c2b; color:#4ade80; font-size:14px;">💚 Close Friends</button>
            <button data-trigger="zyloopArchiveViewBtn" style="text-align:left; padding:10px 12px; border-radius:10px; border:none; background:#1c1c2b; color:#fff; font-size:14px;">🗄️ Archive</button>
            <button data-trigger="zyloopBlockedViewBtn" style="text-align:left; padding:10px 12px; border-radius:10px; border:none; background:#1c1c2b; color:#fff; font-size:14px;">🛡️ Blocked Accounts</button>
            <button id="igLogoutTrigger" style="text-align:left; padding:10px 12px; border-radius:10px; border:none; background:#2a151b; color:#f87171; font-size:14px; font-weight:600;">🚪 Log Out</button>
          </div>
        </div>
      `;
      document.body.appendChild(menuSheet);

      document.getElementById("closeIgSheetBtn").onclick = () => menuSheet.classList.add("hidden");
      menuSheet.querySelectorAll("[data-trigger]").forEach((item) => {
        item.onclick = () => {
          menuSheet.classList.add("hidden");
          const target = document.getElementById(item.getAttribute("data-trigger"));
          if (target) target.click();
        };
      });
      document.getElementById("igLogoutTrigger").onclick = () => {
        menuSheet.classList.add("hidden");
        if (typeof logoutBtn !== "undefined" && logoutBtn) logoutBtn.click();
      };
    }

    document.getElementById("igMenuDrawerBtn").onclick = () => menuSheet.classList.remove("hidden");

    // Edge-to-edge 2px Instagram grid gap
    const gridWrap = document.getElementById("zyloopProfilePhotoGrid");
    if (gridWrap) {
      gridWrap.style.margin = "8px 0 0 0";
      const gridBox = gridWrap.querySelector("div[style*='grid-template-columns']");
      if (gridBox) {
        gridBox.style.gap = "2px";
        gridBox.querySelectorAll("img").forEach((img) => { img.style.borderRadius = "0px"; });
      }
    }
  }

  if (typeof navBtns !== "undefined" && navBtns.profile) {
    navBtns.profile.addEventListener("click", () => setTimeout(buildInstaMobileProfile, 80));
  }
  setTimeout(buildInstaMobileProfile, 700);
})();
      
// 11. 1:1 INSTAGRAM EXACT UI CLONE (PROFILE TABS, CLEAN POSTS, EXPLORE GRID, STORY TIMER, DP NAV)
(function () {
  function igToast(msg) {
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

  function getMe() {
    return (typeof currentUser !== "undefined" && currentUser) ? currentUser : "@jagadeesh";
  }

  // =========================================================================
  // 1) GLOBAL INSTAGRAM DARK STYLING & EDGE-TO-EDGE FEED CARDS
  // =========================================================================
  let igCss = document.getElementById("zyloopIgCloneCss");
  if (!igCss) {
    igCss = document.createElement("style");
    igCss.id = "zyloopIgCloneCss";
    document.head.appendChild(igCss);
  }
  igCss.textContent = `
    .post {
      border-radius: 0 !important;
      border-left: none !important;
      border-right: none !important;
      border-top: none !important;
      border-bottom: 1px solid #1f1f2e !important;
      margin: 0 0 8px 0 !important;
      padding: 10px 0 12px 0 !important;
    }
    .post-header {
      padding: 0 12px 8px 12px !important;
    }
    .post-img {
      width: 100% !important;
      border-radius: 0 !important;
      margin: 0 !important;
      display: block !important;
    }
    .post-caption, .post > p {
      padding: 4px 12px 0 12px !important;
      font-size: 13.5px !important;
    }
    /* Hide scattered legacy buttons; replaced by clean Instagram ••• menu */
    .zyloop-del-post, .zyloop-edit-cap, .zyloop-arch-btn, .zyloop-reloop-btn {
      display: none !important;
    }
  `;

  // =========================================================================
  // 2) CLEAN INSTAGRAM POST HEADER & ••• OPTIONS SHEET
  // =========================================================================
  function ensurePostOptionsSheet() {
    let sheet = document.getElementById("zyloopIgPostSheet");
    if (sheet) return sheet;
    sheet = document.createElement("div");
    sheet.id = "zyloopIgPostSheet";
    sheet.className = "modal hidden";
    sheet.innerHTML = `
      <div class="modal-card" style="width:90%; max-width:340px; padding:12px; border-radius:16px;">
        <div style="width:36px; height:4px; background:#3a3a52; border-radius:4px; margin:0 auto 12px;"></div>
        <div id="igPostSheetActions" style="display:flex; flex-direction:column; gap:8px;"></div>
        <button id="closeIgPostSheetBtn" style="width:100%; margin-top:10px; padding:10px; border-radius:10px; border:none; background:#232334; color:#fff; font-size:13px;">Cancel</button>
      </div>
    `;
    document.body.appendChild(sheet);
    document.getElementById("closeIgPostSheetBtn").onclick = () => sheet.classList.add("hidden");
    return sheet;
  }

  function polishFeedPostsLikeIg() {
    if (typeof feed === "undefined" || !feed) return;
    const sheet = ensurePostOptionsSheet();

    feed.querySelectorAll(".post").forEach((card) => {
      const header = card.querySelector(".post-header") || card.firstElementChild;
      if (!header) return;

      // Add Instagram ••• button on right of header
      if (!header.querySelector(".ig-three-dots-btn")) {
        header.style.display = "flex";
        header.style.alignItems = "center";

        const dotsBtn = document.createElement("button");
        dotsBtn.className = "ig-three-dots-btn";
        dotsBtn.textContent = "•••";
        dotsBtn.style.cssText = "margin-left:auto; background:transparent; border:none; color:#e4e4f0; font-size:14px; letter-spacing:1px; cursor:pointer; padding:4px 8px;";

        dotsBtn.onclick = (e) => {
          e.stopPropagation();
          const actionsBox = document.getElementById("igPostSheetActions");
          actionsBox.innerHTML = "";

          const items = [
            { label: "🔁 Add post to your Loop", sel: ".zyloop-reloop-btn", color: "#fff" },
            { label: "↗️ Share post link", sel: 'button[title="Share Post"]', color: "#fff" },
            { label: "🔖 Save / Unsave post", sel: 'button[title="Save Post"], button[title="Saved"]', color: "#fff" },
            { label: "✏️ Edit caption", sel: ".zyloop-edit-cap", color: "#fff" },
            { label: "🗄️ Archive post", sel: ".zyloop-arch-btn", color: "#fff" },
            { label: "🗑️ Delete post", sel: ".zyloop-del-post", color: "#f87171" }
          ];

          items.forEach((it) => {
            const targetBtn = card.querySelector(it.sel);
            if (!targetBtn) return;
            const b = document.createElement("button");
            b.textContent = it.label;
            b.style.cssText = `text-align:left; padding:11px 14px; border-radius:10px; border:none; background:#1c1c2b; color:${it.color}; font-size:14px; cursor:pointer;`;
            b.onclick = () => {
              sheet.classList.add("hidden");
              targetBtn.click();
            };
            actionsBox.appendChild(b);
          });

          sheet.classList.remove("hidden");
        };

        header.appendChild(dotsBtn);
      }

      // Pad action bar cleanly on left & right
      const likeBtn = card.querySelector('[onclick^="toggleLike("]');
      if (likeBtn && likeBtn.parentElement) {
        likeBtn.parentElement.style.padding = "8px 12px 2px 12px";
      }
    });
  }

  // =========================================================================
  // 3) EXACT INSTAGRAM PROFILE (HIDES 4 BUTTON ROWS, ADDS 3-TAB GRID SWITCHER)
  // =========================================================================
  let activeProfileSubTab = "posts"; // "posts" | "reels" | "saved"

  function renderExactIgProfile() {
    if (typeof logoutBtn === "undefined" || !logoutBtn) return;
    // Find the main Profile screen section containing logoutBtn
    const profileScreen = logoutBtn.closest("section, .screen, .view, #profileScreen") || logoutBtn.parentElement?.parentElement;
    if (!profileScreen) return;

    // Hide all legacy profile children except our Instagram wrapper
    Array.from(profileScreen.children).forEach((child) => {
      if (child.id !== "zyloopExactIgProfile") {
        child.style.display = "none";
      }
    });

    const me = getMe();
    const savedProf = JSON.parse(safeGet(`zyloopProfile_${me}`) || "{}");
    const bioText = savedProf.bio || "Owner of ZYLOOP";
    const isVerified = safeGet(`zyloopVerified_${me}`) !== "false";
    const highlights = JSON.parse(safeGet(`zyloopHighlights_${me}`) || "[]");
    const archivedIds = JSON.parse(safeGet(`zyloopArchived_${me}`) || "[]");
    const pinnedIds = JSON.parse(safeGet(`zyloopPinnedGrid_${me}`) || "[]");
    const savedPosts = JSON.parse(safeGet(`zyloopSaved_${me}`) || "[]");
    const followingList = JSON.parse(safeGet(`zyloopFollowing_${me}`) || '["@arjun","@priya"]');

    const allMyPosts = Array.isArray(posts)
      ? posts.filter((p) => p.user === me && !archivedIds.includes(p.id))
      : [];
    const sortedMyPosts = [
      ...allMyPosts.filter((p) => pinnedIds.includes(p.id)),
      ...allMyPosts.filter((p) => !pinnedIds.includes(p.id))
    ];

    let igRoot = document.getElementById("zyloopExactIgProfile");
    if (!igRoot) {
      igRoot = document.createElement("div");
      igRoot.id = "zyloopExactIgProfile";
      igRoot.style.cssText = "width:100%; padding-bottom:24px;";
      profileScreen.appendChild(igRoot);
    }

    const avatarHtml = savedProf.dp
      ? `<img src="${savedProf.dp}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">`
      : `<span style="font-size:28px; font-weight:700; color:#fff;">${me.replace("@", "")[0].toUpperCase()}</span>`;

    // Build grid items based on active sub-tab
    let gridHtml = "";
    if (activeProfileSubTab === "posts") {
      const media = sortedMyPosts.filter((p) => p.image);
      gridHtml = media.length === 0
        ? `<div style="text-align:center; padding:36px 16px; color:#888; font-size:13px;">📷 No posts yet. Tap <strong>+</strong> below to share your first photo!</div>`
        : `<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:2px;">
            ${media.map((p) => `
              <div data-ig-pin="${p.id}" style="position:relative; aspect-ratio:1/1; background:#141420; cursor:pointer;">
                <img src="${p.image}" style="width:100%; height:100%; object-fit:cover; display:block;">
                ${pinnedIds.includes(p.id) ? `<span style="position:absolute; top:5px; right:5px; background:rgba(0,0,0,0.65); border-radius:6px; padding:1px 5px; font-size:11px;">📌</span>` : ""}
              </div>
            `).join("")}
          </div>`;
    } else if (activeProfileSubTab === "reels") {
      const media = sortedMyPosts.filter((p) => p.image);
      gridHtml = media.length === 0
        ? `<div style="text-align:center; padding:36px 16px; color:#888; font-size:13px;">🎬 No Reels yet.</div>`
        : `<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:2px;">
            ${media.map((p) => `
              <div onclick="document.getElementById('openReelsModeBtn')?.click()" style="position:relative; aspect-ratio:9/14; background:#141420; cursor:pointer;">
                <img src="${p.image}" style="width:100%; height:100%; object-fit:cover; display:block;">
                <span style="position:absolute; bottom:5px; left:6px; font-size:11px; color:#fff; text-shadow:0 1px 4px #000;">▶ ${p.likes || 1}</span>
              </div>
            `).join("")}
          </div>`;
    } else {
      gridHtml = savedPosts.length === 0
        ? `<div style="text-align:center; padding:36px 16px; color:#888; font-size:13px;">🔖 No saved posts yet. Tap 🔖 on any post in your feed!</div>`
        : `<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:2px;">
            ${savedPosts.map((s) => `
              <div style="position:relative; aspect-ratio:1/1; background:#141420;">
                ${s.image ? `<img src="${s.image}" style="width:100%; height:100%; object-fit:cover; display:block;">` : `<div style="padding:8px; font-size:11px; color:#ccc;">${s.caption}</div>`}
              </div>
            `).join("")}
          </div>`;
    }

    igRoot.innerHTML = `
      <!-- Top Bar -->
      <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 14px;">
        <div id="igTopUserSwitch" style="display:flex; align-items:center; gap:5px; cursor:pointer;">
          <strong style="font-size:18px; color:#fff;">${me}</strong>
          ${isVerified ? `<span style="font-size:14px;">☑️</span>` : ""}
          <span style="font-size:13px; color:#aaa;">▾</span>
        </div>
        <div style="display:flex; align-items:center; gap:14px;">
          <button id="igTopCreateBtn" style="background:transparent; border:none; color:#fff; font-size:22px; cursor:pointer; line-height:1;">⊞</button>
          <button id="igTopMenuBtn" style="background:transparent; border:none; color:#fff; font-size:22px; cursor:pointer; line-height:1;">☰</button>
        </div>
      </div>

      <!-- Avatar & Stats -->
      <div style="display:flex; align-items:center; justify-content:space-between; padding:4px 16px 10px; gap:16px;">
        <div style="width:78px; height:78px; border-radius:50%; padding:2.5px; background:linear-gradient(45deg,#f59e0b,#ec4899,#a855f7); flex-shrink:0;">
          <div style="width:100%; height:100%; border-radius:50%; background:#0b0b12; display:flex; align-items:center; justify-content:center; overflow:hidden; border:2px solid #0b0b12;">
            ${avatarHtml}
          </div>
        </div>
        <div style="flex:1; display:flex; justify-content:space-around; text-align:center;">
          <div>
            <div style="font-size:17px; font-weight:700; color:#fff;">${allMyPosts.length}</div>
            <div style="font-size:12px; color:#b0b0c5;">posts</div>
          </div>
          <div>
            <div style="font-size:17px; font-weight:700; color:#fff;">${128 + followingList.length}</div>
            <div style="font-size:12px; color:#b0b0c5;">followers</div>
          </div>
          <div>
            <div style="font-size:17px; font-weight:700; color:#fff;">${followingList.length}</div>
            <div style="font-size:12px; color:#b0b0c5;">following</div>
          </div>
        </div>
      </div>

      <!-- Bio -->
      <div style="padding:0 16px 12px;">
        <div style="font-size:13.5px; color:#f0f0fa; line-height:1.35;">${bioText}</div>
      </div>

      <!-- 2 Clean Instagram Pill Buttons -->
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; padding:0 14px 14px;">
        <button id="igPillEditBtn" style="padding:8px 0; border-radius:8px; border:none; background:#262636; color:#fff; font-size:13px; font-weight:600; cursor:pointer;">Edit profile</button>
        <button id="igPillShareBtn" style="padding:8px 0; border-radius:8px; border:none; background:#262636; color:#fff; font-size:13px; font-weight:600; cursor:pointer;">Share profile</button>
      </div>

      <!-- Story Highlights Strip -->
      <div style="display:flex; gap:14px; overflow-x:auto; padding:0 14px 14px; scrollbar-width:none;">
        <div id="igAddHighlightBtn" style="flex:0 0 auto; width:60px; display:flex; flex-direction:column; align-items:center; cursor:pointer;">
          <div style="width:56px; height:56px; border-radius:50%; border:1.5px solid #44445e; display:flex; align-items:center; justify-content:center; font-size:22px; color:#fff;">+</div>
          <span style="font-size:11px; color:#ccc; margin-top:4px;">New</span>
        </div>
        ${highlights.map((h, idx) => `
          <div data-ig-hl="${idx}" style="flex:0 0 auto; width:60px; display:flex; flex-direction:column; align-items:center; cursor:pointer;">
            <div style="width:56px; height:56px; border-radius:50%; padding:2px; background:#3a3a52;">
              <img src="${h.image}" style="width:100%; height:100%; object-fit:cover; border-radius:50%; border:2px solid #0b0b12;">
            </div>
            <span style="font-size:11px; color:#e2e2f0; margin-top:4px; max-width:58px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${h.title}</span>
          </div>
        `).join("")}
      </div>

      <!-- 3-Tab Icon Bar (Posts Grid | Reels | Saved) -->
      <div style="display:grid; grid-template-columns:1fr 1fr 1fr; border-top:1px solid #222234; border-bottom:1px solid #222234;">
        <button data-ig-tab="posts" style="padding:10px 0; background:transparent; border:none; border-bottom:2px solid ${activeProfileSubTab === "posts" ? "#fff" : "transparent"}; color:${activeProfileSubTab === "posts" ? "#fff" : "#777"}; font-size:18px; cursor:pointer;">⊞</button>
        <button data-ig-tab="reels" style="padding:10px 0; background:transparent; border:none; border-bottom:2px solid ${activeProfileSubTab === "reels" ? "#fff" : "transparent"}; color:${activeProfileSubTab === "reels" ? "#fff" : "#777"}; font-size:18px; cursor:pointer;">🎬</button>
        <button data-ig-tab="saved" style="padding:10px 0; background:transparent; border:none; border-bottom:2px solid ${activeProfileSubTab === "saved" ? "#fff" : "transparent"}; color:${activeProfileSubTab === "saved" ? "#fff" : "#777"}; font-size:18px; cursor:pointer;">🔖</button>
      </div>

      <!-- Active Tab Content -->
      <div>${gridHtml}</div>
    `;

    // Wire interactions
    document.getElementById("igTopUserSwitch").onclick = () => document.getElementById("zyloopAccSwitchBtn")?.click();
    document.getElementById("igTopMenuBtn").onclick = () => document.getElementById("zyloopIgSettingsSheet")?.classList.remove("hidden");
    document.getElementById("igTopCreateBtn").onclick = () => {
      const plusBtn = Array.from(document.querySelectorAll("button")).find((b) => b.textContent.trim() === "+");
      if (plusBtn) plusBtn.click();
    };
    document.getElementById("igPillEditBtn").onclick = () => {
      const editBtn = Array.from(document.querySelectorAll("button")).find((b) => b.textContent.trim() === "Edit Profile");
      if (editBtn) editBtn.click();
    };
    document.getElementById("igPillShareBtn").onclick = () => {
      const url = window.location.origin + window.location.pathname;
      if (navigator.share) {
        navigator.share({ title: `${me} on ZYLOOP`, text: `Follow ${me} on ZYLOOP!`, url }).catch(() => {});
      } else {
        igToast(`Profile link ready: ${me}`);
      }
    };
    document.getElementById("igAddHighlightBtn").onclick = () => document.getElementById("newHighlightInput")?.click();

    igRoot.querySelectorAll("[data-ig-tab]").forEach((tabBtn) => {
      tabBtn.onclick = () => {
        activeProfileSubTab = tabBtn.getAttribute("data-ig-tab");
        renderExactIgProfile();
      };
    });

    igRoot.querySelectorAll("[data-ig-pin]").forEach((tile) => {
      tile.onclick = () => {
        const id = Number(tile.getAttribute("data-ig-pin"));
        let pins = JSON.parse(safeGet(`zyloopPinnedGrid_${me}`) || "[]");
        if (pins.includes(id)) {
          pins = pins.filter((x) => x !== id);
          igToast("Unpinned from profile");
        } else {
          if (pins.length >= 3) pins.pop();
          pins.unshift(id);
          igToast("Pinned to profile 📌");
        }
        safeSet(`zyloopPinnedGrid_${me}`, JSON.stringify(pins));
        renderExactIgProfile();
      };
    });

    igRoot.querySelectorAll("[data-ig-hl]").forEach((hlEl) => {
      hlEl.onclick = () => {
        const idx = Number(hlEl.getAttribute("data-ig-hl"));
        const item = highlights[idx];
        if (!item) return;
        let v = document.getElementById("zyloopStoryViewer");
        if (!v) {
          v = document.createElement("div");
          v.id = "zyloopStoryViewer";
          v.style.cssText = "position:fixed; inset:0; background:#000; z-index:9999; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:16px;";
          document.body.appendChild(v);
        }
        v.innerHTML = `
          <div style="width:100%; max-width:400px; display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <strong style="color:#fff;">✨ ${item.title}</strong>
            <button onclick="document.getElementById('zyloopStoryViewer').style.display='none'" style="background:#262636; border:none; color:#fff; width:30px; height:30px; border-radius:50%;">✕</button>
          </div>
          <img src="${item.image}" style="max-width:100%; max-height:75vh; border-radius:14px; object-fit:contain;">
        `;
        v.style.display = "flex";
      };
    });
  }

  // =========================================================================
  // 4) INSTAGRAM EXPLORE 3-COLUMN GRID IN SEARCH TAB
  // =========================================================================
  function renderExploreGrid() {
    const sr = document.getElementById("searchResults");
    if (!sr || !sr.parentNode) return;

    let exploreBox = document.getElementById("zyloopIgExploreGrid");
    if (!exploreBox) {
      exploreBox = document.createElement("div");
      exploreBox.id = "zyloopIgExploreGrid";
      exploreBox.style.cssText = "margin-top:10px;";
      sr.parentNode.appendChild(exploreBox);
    }

    const sInput = document.getElementById("searchInput");
    if (sInput && sInput.value.trim().length > 0) {
      exploreBox.style.display = "none";
      return;
    }

    exploreBox.style.display = "block";
    const mediaPosts = Array.isArray(posts) ? posts.filter((p) => p.image) : [];
    exploreBox.innerHTML = mediaPosts.length === 0
      ? ""
      : `<div style="font-size:11px; color:#8e8ea8; padding:4px 10px 8px; font-weight:600;">EXPLORE</div>
         <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:2px;">
           ${mediaPosts.map((p) => `
             <div onclick="document.getElementById('openReelsModeBtn')?.click()" style="aspect-ratio:1/1; background:#141420; cursor:pointer;">
               <img src="${p.image}" style="width:100%; height:100%; object-fit:cover; display:block;">
             </div>
           `).join("")}
         </div>`;
  }

  // =========================================================================
  // 5) STORY VIEWER 5-SECOND ANIMATED PROGRESS BAR
  // =========================================================================
  let storyAutoTimer = null;
  if (typeof window.openZyloopStory === "function") {
    const origStoryFn = window.openZyloopStory;
    window.openZyloopStory = function () {
      origStoryFn.apply(this, arguments);
      const viewer = document.getElementById("zyloopStoryViewer");
      if (!viewer) return;

      let barWrap = document.getElementById("igStoryProgressWrap");
      if (barWrap) barWrap.remove();
      barWrap = document.createElement("div");
      barWrap.id = "igStoryProgressWrap";
      barWrap.style.cssText = "width:100%; max-width:400px; height:3px; background:rgba(255,255,255,0.25); border-radius:3px; overflow:hidden; margin-bottom:10px;";
      barWrap.innerHTML = `<div id="igStoryProgressFill" style="width:0%; height:100%; background:#fff; transition:width 5s linear;"></div>`;
      viewer.insertBefore(barWrap, viewer.firstChild);

      requestAnimationFrame(() => {
        const fill = document.getElementById("igStoryProgressFill");
        if (fill) fill.style.width = "100%";
      });

      clearTimeout(storyAutoTimer);
      storyAutoTimer = setTimeout(() => {
        if (typeof window.closeZyloopStory === "function") window.closeZyloopStory();
      }, 5100);
    };
  }

  // =========================================================================
  // 6) MINI DP AVATAR IN BOTTOM NAVIGATION BAR
  // =========================================================================
  function updateBottomNavAvatar() {
    if (typeof navBtns === "undefined" || !navBtns.profile) return;
    const me = getMe();
    const savedProf = JSON.parse(safeGet(`zyloopProfile_${me}`) || "{}");
    if (!savedProf.dp) return;
    const iconSpan = navBtns.profile.querySelector("span, i, svg") || navBtns.profile.firstElementChild;
    if (iconSpan && !iconSpan.dataset.dpApplied) {
      iconSpan.dataset.dpApplied = "1";
      iconSpan.innerHTML = `<img src="${savedProf.dp}" style="width:22px; height:22px; border-radius:50%; object-fit:cover; border:1.5px solid #d946ef; vertical-align:middle;">`;
    }
  }

  if (typeof renderFeed === "function") {
    const prevFeedRender = renderFeed;
    renderFeed = function () {
      prevFeedRender.apply(this, arguments);
      polishFeedPostsLikeIg();
      renderExactIgProfile();
      renderExploreGrid();
    };
  }

  if (typeof navBtns !== "undefined" && navBtns.profile) {
    navBtns.profile.addEventListener("click", () => setTimeout(renderExactIgProfile, 40));
  }
  if (typeof navBtns !== "undefined" && navBtns.search) {
    navBtns.search.addEventListener("click", () => setTimeout(renderExploreGrid, 40));
  }

  setTimeout(() => {
    polishFeedPostsLikeIg();
    renderExactIgProfile();
    renderExploreGrid();
    updateBottomNavAvatar();
  }, 850);
})();

// 12. 100% AUTHENTIC INSTAGRAM CLONE OVERHAUL (SVG ICONS, SPLASH, LOGIN UI, COMMENTS DRAWER, DM UI)
(function () {
  // Authentic Instagram SVG Icon Set
  const IG_SVGS = {
    home: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1V9.5z"/></svg>`,
    search: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><line x1="20.5" y1="20.5" x2="16.35" y2="16.35"/></svg>`,
    create: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
    reels: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="3" x2="11" y2="9"/><line x1="15" y1="3" x2="17" y2="9"/><polygon points="10 12.5 15.5 15.5 10 18.5 10 12.5" fill="currentColor" stroke="none"/></svg>`,
    heartOutline: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    heartFilled: `<svg width="24" height="24" viewBox="0 0 24 24" fill="#ff3040" stroke="#ff3040" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    comment: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    share: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    messenger: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><polyline points="8 13 11 10 13 12 16 9"/></svg>`,
    bookmarkOutline: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    bookmarkFilled: `<svg width="24" height="24" viewBox="0 0 24 24" fill="#ffffff" stroke="#ffffff" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    grid: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
    verified: `<svg width="15" height="15" viewBox="0 0 24 24" fill="#0095f6"><path d="M12 2l2.4 2.1 3.2-.3.7 3.1 2.8 1.6-1.3 2.9 1.3 2.9-2.8 1.6-.7 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.7-3.1-2.8-1.6 1.3-2.9-1.3-2.9 2.8-1.6.7-3.1 3.2.3L12 2zm-1.2 13.2l5.2-5.2-1.4-1.4-3.8 3.8-1.8-1.8-1.4 1.4 3.2 3.2z"/></svg>`
  };

  function getMeHandle() {
    return (typeof currentUser !== "undefined" && currentUser) ? currentUser : "@jagadeesh";
  }

  // =========================================================================
  // 1) INSTAGRAM STARTUP SPLASH SCREEN (0.85s)
  // =========================================================================
  function showIgSplash() {
    if (document.getElementById("zyloopIgSplash")) return;
    const splash = document.createElement("div");
    splash.id = "zyloopIgSplash";
    splash.style.cssText = "position:fixed; inset:0; background:#000000; z-index:99999; display:flex; flex-direction:column; align-items:center; justify-content:space-between; padding:48px 20px; transition:opacity 0.3s ease;";
    splash.innerHTML = `
      <div></div>
      <div style="width:76px; height:76px; border-radius:22px; background:linear-gradient(45deg,#f59e0b,#ec4899,#8b5cf6); display:flex; align-items:center; justify-content:center; box-shadow:0 8px 30px rgba(236,72,153,0.35);">
        <span style="font-size:38px; font-weight:900; color:#fff; font-family:sans-serif; letter-spacing:-2px;">Z</span>
      </div>
      <div style="text-align:center;">
        <div style="font-size:11px; color:#737373; letter-spacing:1.5px;">FROM</div>
        <div style="font-size:15px; font-weight:700; background:linear-gradient(90deg,#f59e0b,#ec4899,#a855f7); -webkit-background-clip:text; -webkit-text-fill-color:transparent; margin-top:2px;">ZYLOOP STUDIO</div>
      </div>
    `;
    document.body.appendChild(splash);
    setTimeout(() => {
      splash.style.opacity = "0";
      setTimeout(() => splash.remove(), 320);
    }, 850);
  }
  showIgSplash();

  // =========================================================================
  // 2) PURE INSTAGRAM OLED DARK THEME & TYPOGRAPHY CSS
  // =========================================================================
  let masterIgCss = document.getElementById("zyloopMasterIgCloneCss");
  if (!masterIgCss) {
    masterIgCss = document.createElement("style");
    masterIgCss.id = "zyloopMasterIgCloneCss";
    document.head.appendChild(masterIgCss);
  }
  masterIgCss.textContent = `
    body, .app-container, #authScreen, main, section {
      background-color: #000000 !important;
      color: #f5f5f5 !important;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
    }
    header, .top-bar, .app-header {
      background-color: #000000 !important;
      border-bottom: 1px solid #1a1a1a !important;
      height: 52px !important;
      padding: 0 14px !important;
    }
    nav, .bottom-nav {
      background-color: #000000 !important;
      border-top: 1px solid #1a1a1a !important;
      height: 54px !important;
      padding: 0 6px !important;
    }
    .nav-btn {
      background: transparent !important;
      color: #a8a8a8 !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
    }
    .nav-btn.active {
      color: #ffffff !important;
    }
    .post {
      background-color: #000000 !important;
      border-bottom: 1px solid #1a1a1a !important;
      margin: 0 !important;
      padding: 10px 0 14px 0 !important;
    }
    .modal-card {
      background-color: #1c1c1e !important;
      border: 1px solid #2c2c2e !important;
      border-radius: 18px !important;
    }
    .chat-row, .search-user-row {
      background-color: #000000 !important;
      border-bottom: 1px solid #141414 !important;
    }
  `;

  // =========================================================================
  // 3) UPGRADE TOP BAR & BOTTOM NAV TO CRISP INSTAGRAM SVG ICONS
  // =========================================================================
  function upgradeBarsToIgSvg() {
    // Top Header Logo + Heart Notifications + Messenger Icon
    const header = document.querySelector("header, .top-bar, .app-header");
    if (header) {
      const logoEl = header.querySelector("h1, h2, .logo, .brand");
      if (logoEl && !logoEl.dataset.igFont) {
        logoEl.dataset.igFont = "1";
        logoEl.style.fontFamily = "'Georgia', 'Times New Roman', serif";
        logoEl.style.fontStyle = "italic";
        logoEl.style.fontWeight = "800";
        logoEl.style.letterSpacing = "0.5px";
        logoEl.style.fontSize = "22px";
        logoEl.style.background = "none";
        logoEl.style.webkitTextFillColor = "#ffffff";
        logoEl.style.color = "#ffffff";
      }

      const notifBtn = document.getElementById("zyloopNotifBtn");
      if (notifBtn && !notifBtn.dataset.svgSet) {
        notifBtn.dataset.svgSet = "1";
        notifBtn.innerHTML = `${IG_SVGS.heartOutline}<span id="zyloopNotifDot" style="display:none; position:absolute; top:3px; right:3px; width:8px; height:8px; border-radius:50%; background:#ff3040;"></span>`;
        notifBtn.style.color = "#ffffff";
        notifBtn.style.display = "inline-flex";
        notifBtn.style.alignItems = "center";
      }

      const msgBtn = header.querySelector("#openMessagesBtn, [onclick*='messages']");
      if (msgBtn && !msgBtn.dataset.svgSet) {
        msgBtn.dataset.svgSet = "1";
        const badge = msgBtn.querySelector("span");
        const badgeHtml = badge ? badge.outerHTML : "";
        msgBtn.innerHTML = `${IG_SVGS.messenger}${badgeHtml}`;
        msgBtn.style.background = "transparent";
        msgBtn.style.border = "none";
        msgBtn.style.color = "#ffffff";
        msgBtn.style.position = "relative";
        msgBtn.style.display = "inline-flex";
        msgBtn.style.alignItems = "center";
      }
    }

    // Bottom Navigation Bar SVG Icons
    if (typeof navBtns !== "undefined" && navBtns) {
      const mapping = [
        { btn: navBtns.home, svg: IG_SVGS.home },
        { btn: navBtns.search, svg: IG_SVGS.search },
        { btn: navBtns.reels, svg: IG_SVGS.reels }
      ];
      mapping.forEach(({ btn, svg }) => {
        if (!btn || btn.dataset.igNavSvg) return;
        btn.dataset.igNavSvg = "1";
        btn.innerHTML = svg;
      });

      // Center + Create Button
      const allBottomBtns = Array.from(document.querySelectorAll("nav button, .bottom-nav button"));
      allBottomBtns.forEach((b) => {
        if (b.textContent.trim() === "+" && !b.dataset.igNavSvg) {
          b.dataset.igNavSvg = "1";
          b.innerHTML = IG_SVGS.create;
          b.style.background = "transparent";
          b.style.boxShadow = "none";
          b.style.color = "#ffffff";
          b.style.width = "auto";
          b.style.height = "auto";
        }
      });

      // Profile Avatar in Bottom Nav
      if (navBtns.profile && !navBtns.profile.dataset.igNavSvg) {
        navBtns.profile.dataset.igNavSvg = "1";
        const me = getMeHandle();
        const savedProf = JSON.parse(safeGet(`zyloopProfile_${me}`) || "{}");
        if (savedProf.dp) {
          navBtns.profile.innerHTML = `<img src="${savedProf.dp}" style="width:25px; height:25px; border-radius:50%; object-fit:cover; border:1.5px solid #fff;">`;
        } else {
          navBtns.profile.innerHTML = `<div style="width:25px; height:25px; border-radius:50%; background:#262626; border:1.5px solid #fff; color:#fff; font-size:12px; font-weight:700; display:flex; align-items:center; justify-content:center;">${me.replace("@", "")[0].toUpperCase()}</div>`;
        }
      }
    }
  }

  // =========================================================================
  // 4) INSTAGRAM-STYLE SLIDE-UP COMMENTS BOTTOM SHEET DRAWER
  // =========================================================================
  let activeDrawerPostId = null;

  function ensureIgCommentsDrawer() {
    let drawer = document.getElementById("zyloopIgCommentsDrawer");
    if (drawer) return drawer;

    drawer = document.createElement("div");
    drawer.id = "zyloopIgCommentsDrawer";
    drawer.style.cssText = "position:fixed; inset:0; background:rgba(0,0,0,0.65); z-index:9997; display:none; flex-direction:column; justify-content:flex-end;";
    drawer.innerHTML = `
      <div id="igCommentsSheetBody" style="background:#1c1c1e; border-top-left-radius:18px; border-top-right-radius:18px; height:68vh; display:flex; flex-direction:column; overflow:hidden;">
        <div style="padding:10px 14px; border-bottom:1px solid #2c2c2e; text-align:center; position:relative;">
          <div style="width:36px; height:4px; background:#48484a; border-radius:4px; margin:0 auto 8px;"></div>
          <strong style="font-size:14px; color:#fff;">Comments</strong>
          <button id="closeIgCommentsBtn" style="position:absolute; right:14px; top:14px; background:transparent; border:none; color:#a8a8a8; font-size:16px; cursor:pointer;">✕</button>
        </div>
        <div id="igDrawerCommentsList" style="flex:1; overflow-y:auto; padding:12px 14px; display:flex; flex-direction:column; gap:12px;"></div>
        <div style="display:flex; justify-content:space-around; padding:8px 10px; border-top:1px solid #2c2c2e; background:#141416;">
          ${["❤️", "🙌", "🔥", "👏", "😢", "😍", "😮", "😂"].map((em) => `<button type="button" class="ig-quick-emoji" style="background:transparent; border:none; font-size:20px; cursor:pointer;">${em}</button>`).join("")}
        </div>
        <div style="display:flex; gap:8px; align-items:center; padding:10px 12px; background:#000; border-top:1px solid #262626;">
          <input id="igDrawerCommentInput" type="text" placeholder="Add a comment..." style="flex:1; background:transparent; border:none; color:#fff; font-size:14px; outline:none;">
          <button id="igDrawerPostCommentBtn" style="background:transparent; border:none; color:#0095f6; font-weight:700; font-size:14px; cursor:pointer;">Post</button>
        </div>
      </div>
    `;
    document.body.appendChild(drawer);

    drawer.onclick = (e) => {
      if (e.target === drawer) drawer.style.display = "none";
    };
    document.getElementById("closeIgCommentsBtn").onclick = () => {
      drawer.style.display = "none";
    };

    const inp = document.getElementById("igDrawerCommentInput");
    drawer.querySelectorAll(".ig-quick-emoji").forEach((b) => {
      b.onclick = () => {
        inp.value += b.textContent;
        inp.focus();
      };
    });

    document.getElementById("igDrawerPostCommentBtn").onclick = () => {
      const txt = inp.value.trim();
      if (!txt || !activeDrawerPostId) return;
      inp.value = "";

      const postObj = Array.isArray(posts) ? posts.find((p) => p.id === activeDrawerPostId) : null;
      if (postObj) {
        if (!Array.isArray(postObj.comments)) postObj.comments = [];
        postObj.comments.push({ user: getMeHandle(), text: txt });
        safeSet("zyloopPosts", JSON.stringify(posts));
        if (typeof db !== "undefined" && db) {
          db.collection("posts").doc(String(postObj.id)).set({ comments: postObj.comments }, { merge: true }).catch(() => {});
        }
      }
      renderDrawerComments(activeDrawerPostId);
      if (typeof renderFeed === "function") renderFeed();
    };

    return drawer;
  }

  function renderDrawerComments(postId) {
    activeDrawerPostId = postId;
    const listEl = document.getElementById("igDrawerCommentsList");
    if (!listEl) return;
    const postObj = Array.isArray(posts) ? posts.find((p) => p.id === postId) : null;
    const comments = (postObj && Array.isArray(postObj.comments)) ? postObj.comments : [];

    if (comments.length === 0) {
      listEl.innerHTML = `<div style="text-align:center; margin-top:40px;"><strong style="font-size:15px; color:#fff; display:block;">No comments yet</strong><span style="font-size:12px; color:#8e8e8e;">Start the conversation.</span></div>`;
      return;
    }

    listEl.innerHTML = comments.map((c) => {
      const u = typeof c === "string" ? "@user" : (c.user || "@user");
      const t = typeof c === "string" ? c : (c.text || "");
      return `
        <div style="display:flex; gap:10px; align-items:flex-start;">
          <div style="width:32px; height:32px; border-radius:50%; background:#262626; color:#fff; font-weight:700; font-size:13px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">${u.replace("@", "")[0].toUpperCase()}</div>
          <div style="flex:1; font-size:13px; line-height:1.35;">
            <strong style="color:#fff; margin-right:6px;">${u}</strong>
            <span style="color:#efefef;">${t}</span>
          </div>
        </div>
      `;
    }).join("");
  }

  // =========================================================================
  // 5) TRANSFORM FEED POSTS TO 1:1 INSTAGRAM CARD LAYOUT
  // =========================================================================
  function transformFeedCardsToIg() {
    if (typeof feed === "undefined" || !feed) return;
    const drawer = ensureIgCommentsDrawer();

    feed.querySelectorAll(".post").forEach((card) => {
      const likeBtn = card.querySelector('[onclick^="toggleLike("]');
      if (!likeBtn) return;
      const match = likeBtn.getAttribute("onclick").match(/toggleLike\((\d+)\)/);
      const postId = match ? Number(match[1]) : null;
      if (!postId) return;

      const postObj = Array.isArray(posts) ? posts.find((p) => p.id === postId) : null;
      const isLiked = postObj ? !!postObj.liked : likeBtn.textContent.includes("❤️");
      const likesCount = postObj ? (postObj.likes || (isLiked ? 1 : 0)) : 1;

      // Replace like button emoji with crisp Instagram Heart SVG
      likeBtn.innerHTML = isLiked ? IG_SVGS.heartFilled : IG_SVGS.heartOutline;
      likeBtn.style.background = "transparent";
      likeBtn.style.border = "none";
      likeBtn.style.padding = "0";
      likeBtn.style.display = "inline-flex";
      likeBtn.style.alignItems = "center";

      // Add Instagram Comment Bubble SVG next to Heart
      const actionBar = likeBtn.parentElement;
      if (actionBar && !actionBar.querySelector(".ig-svg-comment-btn")) {
        actionBar.style.display = "flex";
        actionBar.style.alignItems = "center";
        actionBar.style.gap = "16px";
        actionBar.style.padding = "10px 12px 6px 12px";

        // Hide old text comment/count buttons in bar
        Array.from(actionBar.children).forEach((ch) => {
          if (ch !== likeBtn && !ch.classList.contains("zyloop-extra-actions")) {
            ch.style.display = "none";
          }
        });

        const cmtBtn = document.createElement("button");
        cmtBtn.className = "ig-svg-comment-btn";
        cmtBtn.innerHTML = IG_SVGS.comment;
        cmtBtn.style.cssText = "background:transparent; border:none; color:#fff; padding:0; display:inline-flex; align-items:center; cursor:pointer;";
        cmtBtn.onclick = (e) => {
          e.stopPropagation();
          renderDrawerComments(postId);
          drawer.style.display = "flex";
        };
        actionBar.insertBefore(cmtBtn, likeBtn.nextSibling);

        // Replace Share & Bookmark emojis with Instagram Paper-Plane & Ribbon SVGs
        const extraWrap = actionBar.querySelector(".zyloop-extra-actions");
        if (extraWrap) {
          extraWrap.style.gap = "16px";
          const shareB = extraWrap.querySelector('button[title="Share Post"]');
          if (shareB) {
            shareB.innerHTML = IG_SVGS.share;
            shareB.style.color = "#fff";
            shareB.style.padding = "0";
            shareB.style.display = "inline-flex";
          }
          const bmB = extraWrap.querySelector('button[title="Save Post"], button[title="Saved"]');
          if (bmB) {
            const isSaved = bmB.title === "Saved";
            bmB.innerHTML = isSaved ? IG_SVGS.bookmarkFilled : IG_SVGS.bookmarkOutline;
            bmB.style.color = "#fff";
            bmB.style.opacity = "1";
            bmB.style.padding = "0";
            bmB.style.display = "inline-flex";
          }
        }
      }

      // Add Instagram "Liked by @arjun and X others" line
      let likedByRow = card.querySelector(".ig-liked-by-row");
      if (!likedByRow && actionBar && actionBar.parentNode) {
        likedByRow = document.createElement("div");
        likedByRow.className = "ig-liked-by-row";
        likedByRow.style.cssText = "padding:0 12px 4px 12px; font-size:13px; color:#f5f5f5;";
        actionBar.parentNode.insertBefore(likedByRow, actionBar.nextSibling);
      }
      if (likedByRow) {
        likedByRow.innerHTML = likesCount > 1
          ? `Liked by <strong>@arjun</strong> and <strong>${likesCount - 1} others</strong>`
          : `<strong>${likesCount} ${likesCount === 1 ? "like" : "likes"}</strong>`;
      }

      // Add "View all X comments" trigger below caption
      const cmtCount = (postObj && Array.isArray(postObj.comments)) ? postObj.comments.length : 0;
      let viewAllRow = card.querySelector(".ig-view-all-cmts");
      if (!viewAllRow) {
        viewAllRow = document.createElement("div");
        viewAllRow.className = "ig-view-all-cmts";
        viewAllRow.style.cssText = "padding:4px 12px 0 12px; font-size:13px; color:#8e8e8e; cursor:pointer;";
        viewAllRow.onclick = () => {
          renderDrawerComments(postId);
          drawer.style.display = "flex";
        };
        card.appendChild(viewAllRow);
      }
      viewAllRow.textContent = cmtCount > 0 ? `View all ${cmtCount} comments` : "Add a comment...";

      // Hide inline old comment box so screen stays super clean like Instagram
      const oldCmtBox = card.querySelector(".comments-list, .comments, .comment-box");
      if (oldCmtBox) oldCmtBox.style.display = "none";
    });
  }

  // =========================================================================
  // 6) AUTHENTIC INSTAGRAM LOGIN / SIGN-UP SCREEN STYLING
  // =========================================================================
  function polishAuthScreenLikeIg() {
    const authScreen = document.getElementById("authScreen");
    if (!authScreen || authScreen.dataset.igAuthStyled) return;
    authScreen.dataset.igAuthStyled = "1";

    const title = authScreen.querySelector("h1, h2");
    if (title) {
      title.style.fontFamily = "'Georgia', 'Times New Roman', serif";
      title.style.fontStyle = "italic";
      title.style.fontSize = "34px";
      title.style.marginBottom = "18px";
    }

    authScreen.querySelectorAll("input").forEach((inp) => {
      inp.style.background = "#121212";
      inp.style.border = "1px solid #262626";
      inp.style.borderRadius = "8px";
      inp.style.padding = "12px 14px";
      inp.style.color = "#fff";
    });

    const submitBtn = document.getElementById("authSubmitBtn");
    if (submitBtn) {
      submitBtn.style.background = "#0095f6";
      submitBtn.style.boxShadow = "none";
      submitBtn.style.borderRadius = "8px";
      submitBtn.style.fontWeight = "600";
    }
  }

  if (typeof renderFeed === "function") {
    const prevRenderFeed = renderFeed;
    renderFeed = function () {
      prevRenderFeed.apply(this, arguments);
      transformFeedCardsToIg();
    };
  }

  setTimeout(() => {
    upgradeBarsToIgSvg();
    transformFeedCardsToIg();
    polishAuthScreenLikeIg();
  }, 1050);
})();

// 13. FINAL INSTAGRAM AUTHENTICITY PACK:
// - Gradient vs Viewed Gray Story Rings + Tap Next/Prev Story
// - Share Post Directly to Friends DM Sheet
// - Feed "Suggested for you" Carousel
// - Instagram Messenger Gradient Bubbles & Pill Input UI
// - Profile Discover People (👤+) Toggle

(function () {
  function finToast(msg) {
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

  function meUser() {
    return (typeof currentUser !== "undefined" && currentUser) ? currentUser : "@jagadeesh";
  }

  // =========================================================================
  // 1) INSTAGRAM MESSENGER DM BUBBLES & PILL INPUT STYLING
  // =========================================================================
  let dmCss = document.getElementById("zyloopIgDmCloneCss");
  if (!dmCss) {
    dmCss = document.createElement("style");
    dmCss.id = "zyloopIgDmCloneCss";
    document.head.appendChild(dmCss);
  }
  dmCss.textContent = `
    #chatRoomScreen, .chat-room {
      background: #000000 !important;
    }
    #chatMessages, .chat-messages {
      background: #000000 !important;
      padding: 12px !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 6px !important;
    }
    #chatMessages > div, .chat-messages > div {
      border-radius: 20px !important;
      padding: 9px 14px !important;
      font-size: 14px !important;
      line-height: 1.35 !important;
      max-width: 76% !important;
      word-break: break-word !important;
    }
    #chatMessages > div.me, .chat-messages > div.me,
    #chatMessages > div[style*="flex-end"] {
      background: linear-gradient(135deg, #3797f0 0%, #8a3ab9 100%) !important;
      color: #ffffff !important;
      border-bottom-right-radius: 4px !important;
      align-self: flex-end !important;
    }
    #chatMessages > div:not(.me):not([style*="flex-end"]),
    .chat-messages > div:not(.me) {
      background: #262626 !important;
      color: #f5f5f5 !important;
      border-bottom-left-radius: 4px !important;
      align-self: flex-start !important;
    }
    #chatTextInput {
      background: #121212 !important;
      border: 1px solid #363636 !important;
      border-radius: 22px !important;
      padding: 10px 16px !important;
      color: #ffffff !important;
      font-size: 16px !important;
    }
    #activeChatAvatar {
      position: relative !important;
      border: 1.5px solid #363636 !important;
    }
    #activeChatAvatar::after {
      content: "";
      position: absolute;
      bottom: -1px;
      right: -1px;
      width: 10px;
      height: 10px;
      background: #22c55e;
      border-radius: 50%;
      border: 2px solid #000;
    }
  `;

  // =========================================================================
  // 2) INSTAGRAM GRADIENT STORY RINGS + SEEN GRAY RING + TAP LEFT/RIGHT NAV
  // =========================================================================
  function getViewedStoryIds() {
    try {
      return JSON.parse(safeGet(`zyloopViewedStories_${meUser()}`) || "[]");
    } catch (e) {
      return [];
    }
  }

  function markStoryAsViewed(storyId) {
    const list = getViewedStoryIds();
    if (!list.includes(String(storyId))) {
      list.push(String(storyId));
      safeSet(`zyloopViewedStories_${meUser()}`, JSON.stringify(list));
    }
  }

  function applyIgStoryRings() {
    const bar = document.getElementById("zyloopStoriesBar");
    if (!bar) return;
    const viewed = getViewedStoryIds();

    bar.querySelectorAll("[onclick*='openZyloopStory']").forEach((item) => {
      const m = item.getAttribute("onclick").match(/openZyloopStory\(['"]([^'"]+)['"]\)/);
      const sId = m ? m[1] : null;
      const ringDiv = item.querySelector("div");
      if (!ringDiv || !sId) return;

      if (viewed.includes(String(sId))) {
        ringDiv.style.background = "#363636";
        ringDiv.style.padding = "1.5px";
      } else {
        ringDiv.style.background = "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)";
        ringDiv.style.padding = "2.5px";
      }
    });
  }

  if (typeof window.openZyloopStory === "function") {
    const prevOpenStoryFn = window.openZyloopStory;
    window.openZyloopStory = function (storyId) {
      markStoryAsViewed(storyId);
      applyIgStoryRings();
      prevOpenStoryFn.apply(this, arguments);

      const viewer = document.getElementById("zyloopStoryViewer");
      if (!viewer) return;
      const img = viewer.querySelector("img");
      if (img && !img.dataset.tapNavBound) {
        img.dataset.tapNavBound = "1";
        img.style.cursor = "pointer";
        img.onclick = (e) => {
          const rect = img.getBoundingClientRect();
          const tapX = e.clientX - rect.left;
          const allStories = JSON.parse(safeGet("zyloopStories") || "[]").filter(
            (s) => Date.now() - s.createdAt < 24 * 60 * 60 * 1000
          );
          const idx = allStories.findIndex((s) => String(s.id) === String(storyId));
          if (idx === -1) return;

          if (tapX < rect.width * 0.32 && idx > 0) {
            window.openZyloopStory(allStories[idx - 1].id);
          } else if (tapX >= rect.width * 0.32 && idx < allStories.length - 1) {
            window.openZyloopStory(allStories[idx + 1].id);
          } else if (typeof window.closeZyloopStory === "function") {
            window.closeZyloopStory();
          }
        };
      }
    };
  }

  // =========================================================================
  // 3) INSTAGRAM "SEND POST IN DM" BOTTOM SHEET (➤ PAPER PLANE)
  // =========================================================================
  function ensureSendDmSheet() {
    let sheet = document.getElementById("zyloopIgSendDmSheet");
    if (sheet) return sheet;

    sheet = document.createElement("div");
    sheet.id = "zyloopIgSendDmSheet";
    sheet.style.cssText = "position:fixed; inset:0; background:rgba(0,0,0,0.68); z-index:9998; display:none; flex-direction:column; justify-content:flex-end;";
    sheet.innerHTML = `
      <div style="background:#1c1c1e; border-top-left-radius:18px; border-top-right-radius:18px; max-height:72vh; display:flex; flex-direction:column; overflow:hidden;">
        <div style="padding:10px 14px; border-bottom:1px solid #2c2c2e; text-align:center;">
          <div style="width:36px; height:4px; background:#48484a; border-radius:4px; margin:0 auto 8px;"></div>
          <input id="igSendDmSearch" type="text" placeholder="Search friend to send..." style="width:100%; background:#2c2c2e; border:none; border-radius:10px; padding:8px 12px; color:#fff; font-size:16px; outline:none;">
        </div>
        <div id="igSendDmUsersList" style="flex:1; overflow-y:auto; padding:8px 14px;"></div>
        <div style="display:flex; gap:8px; padding:10px 14px; background:#121214; border-top:1px solid #2c2c2e;">
          <button id="igCopyPostLinkBtn" style="flex:1; padding:10px; border-radius:10px; border:none; background:#2c2c2e; color:#fff; font-size:13px; font-weight:600; cursor:pointer;">🔗 Copy link</button>
          <button id="igSystemShareBtn" style="flex:1; padding:10px; border-radius:10px; border:none; background:#2c2c2e; color:#fff; font-size:13px; font-weight:600; cursor:pointer;">↗️ Share via...</button>
        </div>
      </div>
    `;
    document.body.appendChild(sheet);
    sheet.onclick = (e) => {
      if (e.target === sheet) sheet.style.display = "none";
    };
    return sheet;
  }

  function openSendPostDmModal(postSnap) {
    const sheet = ensureSendDmSheet();
    const listEl = document.getElementById("igSendDmUsersList");
    const searchInp = document.getElementById("igSendDmSearch");
    searchInp.value = "";

    const renderFriendRows = (filterText = "") => {
      const me = meUser();
      const allUsers = (Array.isArray(users) ? users : []).filter(
        (u) => u.handle !== me && u.handle.toLowerCase().includes(filterText.toLowerCase())
      );

      listEl.innerHTML = allUsers.length === 0
        ? `<p style="color:#888; font-size:13px; text-align:center; padding:18px 0;">No friends found.</p>`
        : allUsers.map((u) => `
            <div style="display:flex; align-items:center; justify-content:space-between; padding:9px 0; border-bottom:1px solid #262628;">
              <div style="display:flex; align-items:center; gap:10px;">
                <div style="width:40px; height:40px; border-radius:50%; background:#2c2c2e; color:#fff; font-weight:700; display:flex; align-items:center; justify-content:center;">${u.handle.replace("@", "")[0].toUpperCase()}</div>
                <div>
                  <strong style="font-size:13.5px; color:#fff; display:block;">${u.handle}</strong>
                  <span style="font-size:11.5px; color:#8e8e93;">${u.bio || "ZYLOOP Member"}</span>
                </div>
              </div>
              <button data-dm-target="${u.handle}" style="background:#0095f6; border:none; color:#fff; padding:7px 16px; border-radius:8px; font-size:13px; font-weight:600; cursor:pointer;">Send</button>
            </div>
          `).join("");

      listEl.querySelectorAll("[data-dm-target]").forEach((btn) => {
        btn.onclick = () => {
          const target = btn.getAttribute("data-dm-target");
          btn.textContent = "Sent ✓";
          btn.style.background = "#2c2c2e";
          btn.disabled = true;

          const msgText = `Shared ${postSnap.user}'s post: "${(postSnap.caption || "Check this out!").slice(0, 60)}"`;
          if (typeof chats !== "undefined") {
            if (!chats[target]) chats[target] = [];
            chats[target].push({ from: "me", text: msgText });
          }
          if (typeof db !== "undefined" && db) {
            const roomId = [meUser().toLowerCase(), target.toLowerCase()].sort().join("__");
            db.collection("chats").doc(roomId).collection("messages").add({
              sender: meUser(),
              receiver: target,
              text: msgText,
              createdAt: Date.now()
            }).catch(() => {});
          }
          finToast(`Sent to ${target} ➤`);
        };
      });
    };

    renderFriendRows();
    searchInp.oninput = () => renderFriendRows(searchInp.value.trim());

    const shareUrl = `${window.location.origin}${window.location.pathname}?post=${encodeURIComponent(postSnap.id)}`;
    document.getElementById("igCopyPostLinkBtn").onclick = () => {
      if (navigator.clipboard) navigator.clipboard.writeText(shareUrl).catch(() => {});
      sheet.style.display = "none";
      finToast("Link copied 🔗");
    };
    document.getElementById("igSystemShareBtn").onclick = () => {
      sheet.style.display = "none";
      if (navigator.share) {
        navigator.share({ title: "ZYLOOP", text: `${postSnap.user}: ${postSnap.caption || ""}`, url: shareUrl }).catch(() => {});
      } else {
        finToast("Link ready: " + shareUrl);
      }
    };

    sheet.style.display = "flex";
  }

  function hookShareButtonsToDmSheet() {
    if (typeof feed === "undefined" || !feed) return;
    feed.querySelectorAll(".post").forEach((card) => {
      const shareBtn = card.querySelector('button[title="Share Post"]');
      if (!shareBtn || shareBtn.dataset.igDmSheetBound) return;
      shareBtn.dataset.igDmSheetBound = "1";

      const postId = card.dataset.postId || String(Date.now());
      const user = card.querySelector(".post-header strong")?.textContent.trim() || "@zyloop";
      const caption = card.querySelector(".post-caption, p")?.textContent.trim() || "";

      shareBtn.onclick = (e) => {
        e.stopPropagation();
        openSendPostDmModal({ id: postId, user, caption });
      };
    });
  }

  // =========================================================================
  // 4) "SUGGESTED FOR YOU" HORIZONTAL CAROUSEL IN FEED
  // =========================================================================
  function injectSuggestedCarousel() {
    if (typeof feed === "undefined" || !feed) return;
    if (document.getElementById("zyloopSuggestedCarousel")) return;

    const me = meUser();
    const others = (Array.isArray(users) ? users : []).filter((u) => u.handle !== me);
    if (others.length === 0) return;

    const following = JSON.parse(safeGet(`zyloopFollowing_${me}`) || '["@arjun","@priya"]');
    const box = document.createElement("div");
    box.id = "zyloopSuggestedCarousel";
    box.style.cssText = "padding:12px 0; border-bottom:1px solid #1a1a1a; background:#000;";
    box.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:0 14px 10px;">
        <strong style="font-size:13.5px; color:#f5f5f5;">Suggested for you</strong>
        <span style="font-size:12.5px; color:#0095f6; font-weight:600;">See all</span>
      </div>
      <div style="display:flex; gap:10px; overflow-x:auto; padding:0 14px; scrollbar-width:none;">
        ${others.slice(0, 8).map((u) => {
          const isFol = following.includes(u.handle);
          return `
            <div style="flex:0 0 142px; background:#0a0a0c; border:1px solid #262626; border-radius:12px; padding:12px 10px; text-align:center; display:flex; flex-direction:column; align-items:center;">
              <div style="width:54px; height:54px; border-radius:50%; background:linear-gradient(135deg,#262626,#171717); border:1px solid #363636; color:#fff; font-size:20px; font-weight:700; display:flex; align-items:center; justify-content:center; margin-bottom:8px;">
                ${u.handle.replace("@", "")[0].toUpperCase()}
              </div>
              <strong style="font-size:13px; color:#fff; max-width:120px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${u.handle}</strong>
              <span style="font-size:11px; color:#8e8e8e; margin:2px 0 10px; max-width:120px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">Suggested for you</span>
              <button data-sug-follow="${u.handle}" style="width:100%; padding:6px 0; border-radius:8px; border:none; background:${isFol ? "#262626" : "#0095f6"}; color:#fff; font-size:12.5px; font-weight:600; cursor:pointer;">
                ${isFol ? "Following" : "Follow"}
              </button>
            </div>
          `;
        }).join("")}
      </div>
    `;

    const firstPost = feed.querySelector(".post");
    if (firstPost && firstPost.nextSibling) {
      feed.insertBefore(box, firstPost.nextSibling);
    } else {
      feed.appendChild(box);
    }

    box.querySelectorAll("[data-sug-follow]").forEach((btn) => {
      btn.onclick = () => {
        const handle = btn.getAttribute("data-sug-follow");
        if (typeof toggleFollowUser === "function") toggleFollowUser(handle);
        const nowFol = btn.textContent.trim() !== "Following";
        btn.textContent = nowFol ? "Following" : "Follow";
        btn.style.background = nowFol ? "#262626" : "#0095f6";
      };
    });
  }

  // =========================================================================
  // 5) PROFILE DISCOVER PEOPLE (👤+) SQUARE BUTTON
  // =========================================================================
  function enhanceProfileWithDiscoverBtn() {
    const shareBtn = document.getElementById("igPillShareBtn");
    if (!shareBtn || !shareBtn.parentNode || document.getElementById("igPillDiscoverBtn")) return;

    const pillRow = shareBtn.parentNode;
    pillRow.style.gridTemplateColumns = "1fr 1fr 36px";

    const discBtn = document.createElement("button");
    discBtn.id = "igPillDiscoverBtn";
    discBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>`;
    discBtn.style.cssText = "border-radius:8px; border:none; background:#262636; color:#fff; display:flex; align-items:center; justify-content:center; cursor:pointer;";
    pillRow.appendChild(discBtn);

    discBtn.onclick = () => {
      let strip = document.getElementById("igProfileDiscoverStrip");
      if (strip) {
        strip.remove();
        discBtn.style.background = "#262636";
        return;
      }
      discBtn.style.background = "#3a3a4a";
      const me = meUser();
      const others = (Array.isArray(users) ? users : []).filter((u) => u.handle !== me);
      strip = document.createElement("div");
      strip.id = "igProfileDiscoverStrip";
      strip.style.cssText = "display:flex; gap:8px; overflow-x:auto; padding:0 14px 12px; scrollbar-width:none;";
      strip.innerHTML = others.slice(0, 6).map((u) => `
        <div style="flex:0 0 124px; background:#121216; border:1px solid #262626; border-radius:10px; padding:10px 8px; text-align:center;">
          <div style="width:44px; height:44px; border-radius:50%; background:#262626; color:#fff; font-weight:700; display:flex; align-items:center; justify-content:center; margin:0 auto 6px;">${u.handle.replace("@", "")[0].toUpperCase()}</div>
          <strong style="font-size:12px; color:#fff; display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${u.handle}</strong>
          <button onclick="if(typeof toggleFollowUser==='function') toggleFollowUser('${u.handle}'); this.textContent='Following'; this.style.background='#262626';" style="margin-top:8px; width:100%; padding:5px 0; border-radius:7px; border:none; background:#0095f6; color:#fff; font-size:12px; font-weight:600; cursor:pointer;">Follow</button>
        </div>
      `).join("");
      pillRow.parentNode.insertBefore(strip, pillRow.nextSibling);
    };
  }

  if (typeof renderFeed === "function") {
    const prevFeedFn = renderFeed;
    renderFeed = function () {
      prevFeedFn.apply(this, arguments);
      applyIgStoryRings();
      hookShareButtonsToDmSheet();
      injectSuggestedCarousel();
      enhanceProfileWithDiscoverBtn();
    };
  }

  if (typeof navBtns !== "undefined" && navBtns.profile) {
    navBtns.profile.addEventListener("click", () => setTimeout(enhanceProfileWithDiscoverBtn, 70));
  }

  setTimeout(() => {
    applyIgStoryRings();
    hookShareButtonsToDmSheet();
    injectSuggestedCarousel();
    enhanceProfileWithDiscoverBtn();
  }, 1200);
})();

// 14. INSTAGRAM MICRO-INTERACTIONS PACK:
// - Followers/Following Interactive Sheet
// - Story Hold-to-Pause + "Seen by" Viewers List
// - Post Location Subtitle & Uppercase Timestamps
// - Pull-to-Refresh Feed Spinner
// - DM Multi-Emoji Reaction Bar & Quoted Reply
// - Search Filter Tabs (Top / Accounts / Tags)

(function () {
  function microToast(msg) {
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
    t._tm = setTimeout(() => { t.style.opacity = "0"; }, 2100);
  }

  function getStore(k, fallback) {
    try {
      const v = typeof safeGet === "function" ? safeGet(k) : localStorage.getItem(k);
      return v !== null && v !== undefined ? v : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function setStore(k, v) {
    try {
      if (typeof safeSet === "function") safeSet(k, v);
      else localStorage.setItem(k, v);
    } catch (e) {}
  }

  function currentHandle() {
    return (typeof currentUser !== "undefined" && currentUser) ? currentUser : "@jagadeesh";
  }

  function formatIgTime(ts) {
    if (!ts) return "JUST NOW";
    const diffSec = Math.max(1, Math.floor((Date.now() - Number(ts)) / 1000));
    if (diffSec < 60) return "JUST NOW";
    const mins = Math.floor(diffSec / 60);
    if (mins < 60) return `${mins} ${mins === 1 ? "MINUTE" : "MINUTES"} AGO`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs} ${hrs === 1 ? "HOUR" : "HOURS"} AGO`;
    const days = Math.floor(hrs / 24);
    return `${days} ${days === 1 ? "DAY" : "DAYS"} AGO`;
  }

  // =========================================================================
  // 1) INTERACTIVE FOLLOWERS & FOLLOWING MODAL SHEET ON PROFILE
  // =========================================================================
  function openFollowSheet(initialTab = "followers") {
    let sheet = document.getElementById("zyloopFollowListSheet");
    if (!sheet) {
      sheet = document.createElement("div");
      sheet.id = "zyloopFollowListSheet";
      sheet.style.cssText = "position:fixed; inset:0; background:#000000; z-index:9998; display:flex; flex-direction:column;";
      document.body.appendChild(sheet);
    }

    let activeTab = initialTab;
    const me = currentHandle();

    const renderSheet = (filterQ = "") => {
      const following = JSON.parse(getStore(`zyloopFollowing_${me}`, '["@arjun","@priya"]'));
      const allHandles = (typeof users !== "undefined" && Array.isArray(users))
        ? users.map((u) => u.handle).filter((h) => h !== me)
        : ["@arjun", "@priya", "@vicky", "@divya"];

      const followersPool = Array.from(new Set([...following, ...allHandles]));
      const listToShow = (activeTab === "following" ? following : followersPool)
        .filter((h) => h.toLowerCase().includes(filterQ.toLowerCase()));

      sheet.innerHTML = `
        <div style="display:flex; align-items:center; gap:12px; padding:12px 14px; border-bottom:1px solid #1f1f1f;">
          <button id="closeFollowSheetBtn" style="background:transparent; border:none; color:#fff; font-size:20px; cursor:pointer;">←</button>
          <strong style="font-size:16px; color:#fff;">${me}</strong>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; border-bottom:1px solid #1f1f1f;">
          <button id="tabFollowersBtn" style="padding:11px 0; background:transparent; border:none; border-bottom:2px solid ${activeTab === "followers" ? "#fff" : "transparent"}; color:${activeTab === "followers" ? "#fff" : "#8e8e8e"}; font-weight:600; font-size:13.5px; cursor:pointer;">
            ${128 + following.length} Followers
          </button>
          <button id="tabFollowingBtn" style="padding:11px 0; background:transparent; border:none; border-bottom:2px solid ${activeTab === "following" ? "#fff" : "transparent"}; color:${activeTab === "following" ? "#fff" : "#8e8e8e"}; font-weight:600; font-size:13.5px; cursor:pointer;">
            ${following.length} Following
          </button>
        </div>
        <div style="padding:10px 14px;">
          <input id="followSheetSearchInput" type="text" value="${filterQ}" placeholder="Search" style="width:100%; background:#1c1c1e; border:none; border-radius:10px; padding:8px 12px; color:#fff; font-size:16px; outline:none;">
        </div>
        <div style="flex:1; overflow-y:auto; padding:0 14px 20px;">
          ${listToShow.length === 0
            ? `<p style="text-align:center; color:#8e8e8e; font-size:13px; margin-top:24px;">No users found.</p>`
            : listToShow.map((h) => {
                const isFol = following.includes(h);
                return `
                  <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 0;">
                    <div style="display:flex; align-items:center; gap:10px;">
                      <div style="width:42px; height:42px; border-radius:50%; background:#262626; color:#fff; font-weight:700; display:flex; align-items:center; justify-content:center;">${h.replace("@", "")[0].toUpperCase()}</div>
                      <div>
                        <strong style="font-size:13.5px; color:#fff; display:block;">${h}</strong>
                        <span style="font-size:12px; color:#8e8e8e;">ZYLOOP Creator</span>
                      </div>
                    </div>
                    <button data-sheet-toggle="${h}" style="padding:6px 16px; border-radius:8px; border:none; background:${isFol ? "#262626" : "#0095f6"}; color:#fff; font-size:13px; font-weight:600; cursor:pointer;">
                      ${isFol ? "Following" : "Follow"}
                    </button>
                  </div>
                `;
              }).join("")
          }
        </div>
      `;

      sheet.style.display = "flex";
      document.getElementById("closeFollowSheetBtn").onclick = () => { sheet.style.display = "none"; };
      document.getElementById("tabFollowersBtn").onclick = () => { activeTab = "followers"; renderSheet(filterQ); };
      document.getElementById("tabFollowingBtn").onclick = () => { activeTab = "following"; renderSheet(filterQ); };

      const sInp = document.getElementById("followSheetSearchInput");
      sInp.oninput = () => renderSheet(sInp.value);

      sheet.querySelectorAll("[data-sheet-toggle]").forEach((btn) => {
        btn.onclick = () => {
          const target = btn.getAttribute("data-sheet-toggle");
          if (typeof toggleFollowUser === "function") toggleFollowUser(target);
          renderSheet(sInp.value);
        };
      });
    };

    renderSheet();
  }

  function bindProfileStatClicks() {
    const igRoot = document.getElementById("zyloopExactIgProfile");
    if (!igRoot) return;
    igRoot.querySelectorAll("div").forEach((div) => {
      const txt = div.textContent.trim().toLowerCase();
      if ((txt === "followers" || txt === "following") && div.parentElement && !div.parentElement.dataset.statBound) {
        div.parentElement.dataset.statBound = "1";
        div.parentElement.style.cursor = "pointer";
        div.parentElement.onclick = () => openFollowSheet(txt);
      }
    });
  }

  // =========================================================================
  // 2) STORY HOLD-TO-PAUSE & "👁️ SEEN BY" VIEWERS LIST
  // =========================================================================
  if (typeof window.openZyloopStory === "function") {
    const prevStoryHandler = window.openZyloopStory;
    window.openZyloopStory = function (storyId) {
      // Track viewer
      const viewKey = `zyloopStoryViewers_${storyId}`;
      const viewers = JSON.parse(getStore(viewKey, "[]"));
      if (!viewers.includes(currentHandle())) {
        viewers.push(currentHandle());
        setStore(viewKey, JSON.stringify(viewers));
      }

      prevStoryHandler.apply(this, arguments);

      const viewer = document.getElementById("zyloopStoryViewer");
      if (!viewer) return;

      // Hold-to-Pause on image
      const img = viewer.querySelector("img");
      const fill = document.getElementById("igStoryProgressFill");
      if (img && fill && !img.dataset.pauseBound) {
        img.dataset.pauseBound = "1";
        const pauseStory = () => {
          const computedW = getComputedStyle(fill).width;
          fill.style.transition = "none";
          fill.style.width = computedW;
        };
        const resumeStory = () => {
          fill.style.transition = "width 3.5s linear";
          fill.style.width = "100%";
        };
        img.addEventListener("touchstart", pauseStory, { passive: true });
        img.addEventListener("touchend", resumeStory);
        img.addEventListener("mousedown", pauseStory);
        img.addEventListener("mouseup", resumeStory);
      }

      // Add "👁️ Seen by X" pill at bottom-left
      let seenPill = document.getElementById("igStorySeenByBtn");
      if (seenPill) seenPill.remove();
      seenPill = document.createElement("button");
      seenPill.id = "igStorySeenByBtn";
      seenPill.textContent = `👁️ Seen by ${viewers.length}`;
      seenPill.style.cssText = "align-self:flex-start; margin-top:10px; background:rgba(38,38,38,0.85); border:1px solid #3a3a3a; color:#fff; padding:6px 12px; border-radius:16px; font-size:12px; cursor:pointer;";
      seenPill.onclick = () => {
        alert(`Viewed by (${viewers.length}):\n` + viewers.join("\n"));
      };
      viewer.appendChild(seenPill);
    };
  }

  // =========================================================================
  // 3) POST LOCATION SUBTITLE (📍) & UPPERCASE INSTAGRAM TIMESTAMPS
  // =========================================================================
  function enrichPostsWithLocationAndTime() {
    if (typeof feed === "undefined" || !feed) return;
    feed.querySelectorAll(".post").forEach((card) => {
      const postId = card.dataset.postId;
      const header = card.querySelector(".post-header");
      if (header && postId && !header.querySelector(".ig-post-loc-btn")) {
        const savedLoc = getStore(`zyloopPostLoc_${postId}`, "");
        const locEl = document.createElement("div");
        locEl.className = "ig-post-loc-btn";
        locEl.style.cssText = "font-size:11px; color:#a8a8a8; cursor:pointer; margin-left:8px;";
        locEl.textContent = savedLoc ? `📍 ${savedLoc}` : "+ Location";
        locEl.onclick = (e) => {
          e.stopPropagation();
          const nextLoc = prompt("Add location (e.g., Chennai, Tamil Nadu):", savedLoc || "Chennai, India");
          if (nextLoc === null) return;
          setStore(`zyloopPostLoc_${postId}`, nextLoc.trim());
          locEl.textContent = nextLoc.trim() ? `📍 ${nextLoc.trim()}` : "+ Location";
          microToast("Location updated 📍");
        };
        const dots = header.querySelector(".ig-three-dots-btn");
        if (dots) header.insertBefore(locEl, dots);
        else header.appendChild(locEl);
      }

      if (!card.querySelector(".ig-post-timestamp")) {
        const tsEl = document.createElement("div");
        tsEl.className = "ig-post-timestamp";
        tsEl.style.cssText = "padding:4px 12px 0 12px; font-size:10px; color:#737373; letter-spacing:0.3px; text-transform:uppercase;";
        tsEl.textContent = formatIgTime(postId);
        card.appendChild(tsEl);
      }
    });
  }

  // =========================================================================
  // 4) PULL-TO-REFRESH SPINNER ON HOME FEED
  // =========================================================================
  function setupPullToRefresh() {
    if (typeof feed === "undefined" || !feed || feed.dataset.ptrBound) return;
    feed.dataset.ptrBound = "1";

    let spinner = document.getElementById("zyloopPtrSpinner");
    if (!spinner && feed.parentNode) {
      spinner = document.createElement("div");
      spinner.id = "zyloopPtrSpinner";
      spinner.style.cssText = "height:0; overflow:hidden; display:flex; align-items:center; justify-content:center; transition:height 0.2s ease; background:#000;";
      spinner.innerHTML = `<div style="width:22px; height:22px; border:2.5px solid #363636; border-top-color:#e1306c; border-radius:50%; animation:zyloopSpin 0.7s linear infinite;"></div>`;
      feed.parentNode.insertBefore(spinner, feed);

      const spinStyle = document.createElement("style");
      spinStyle.textContent = `@keyframes zyloopSpin { to { transform: rotate(360deg); } }`;
      document.head.appendChild(spinStyle);
    }

    let startY = 0;
    let pulling = false;

    feed.addEventListener("touchstart", (e) => {
      if (window.scrollY <= 2) {
        startY = e.touches[0].clientY;
        pulling = true;
      }
    }, { passive: true });

    feed.addEventListener("touchmove", (e) => {
      if (!pulling) return;
      const dist = e.touches[0].clientY - startY;
      if (dist > 35 && window.scrollY <= 2 && spinner) {
        spinner.style.height = Math.min(48, dist * 0.45) + "px";
      }
    }, { passive: true });

    feed.addEventListener("touchend", () => {
      if (!pulling) return;
      pulling = false;
      if (spinner && parseFloat(spinner.style.height) >= 34) {
        spinner.style.height = "44px";
        setTimeout(() => {
          if (typeof renderFeed === "function") renderFeed();
          spinner.style.height = "0px";
          microToast("Feed refreshed ✨");
        }, 650);
      } else if (spinner) {
        spinner.style.height = "0px";
      }
    });
  }

    // =========================================================================
  // 5) DM MULTI-EMOJI REACTION BAR & QUOTED REPLY (↩)
  // =========================================================================
  let pendingDmReplyText = "";

  function setupDmReplyPreview() {
    const inp = document.getElementById("chatTextInput");
    if (!inp || !inp.parentNode || document.getElementById("zyloopDmReplyBar")) return;

    const bar = document.createElement("div");
    bar.id = "zyloopDmReplyBar";
    bar.style.cssText = "display:none; justify-content:space-between; align-items:center; background:#1c1c1e; border-top:1px solid #2c2c2e; padding:6px 14px; font-size:12px; color:#a8a8a8;";
    bar.innerHTML = `<span id="zyloopDmReplyLabel" style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:85%;"></span><button id="cancelDmReplyBtn" style="background:transparent; border:none; color:#fff; font-size:14px; cursor:pointer;">✕</button>`;
    inp.parentNode.parentNode.insertBefore(bar, inp.parentNode);

    document.getElementById("cancelDmReplyBtn").onclick = () => {
      pendingDmReplyText = "";
      bar.style.display = "none";
    };

    // Prepend reply quote right before send triggers
    const attachQuote = () => {
      if (pendingDmReplyText && inp.value.trim()) {
        inp.value = `↩ "${pendingDmReplyText.slice(0, 32)}": ${inp.value.trim()}`;
        pendingDmReplyText = "";
        bar.style.display = "none";
      }
    };
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") attachQuote(); }, true);
    const sBtn = document.getElementById("sendChatBtn");
    if (sBtn) sBtn.addEventListener("click", attachQuote, true);
  }

  if (typeof renderChatMessages === "function") {
    const prevDmRender = renderChatMessages;
    renderChatMessages = function () {
      prevDmRender.apply(this, arguments);
      setupDmReplyPreview();
      const box = document.getElementById("chatMessages") || document.querySelector(".chat-messages");
      if (!box) return;

      Array.from(box.children).forEach((bubble) => {
        if (bubble.dataset.igActionsBound) return;
        bubble.dataset.igActionsBound = "1";
        bubble.style.position = "relative";

        bubble.addEventListener("click", (e) => {
          e.stopPropagation();
          const oldTray = document.getElementById("igDmReactionTray");
          if (oldTray) oldTray.remove();

          const tray = document.createElement("div");
          tray.id = "igDmReactionTray";
          tray.style.cssText = "position:fixed; bottom:68px; left:50%; transform:translateX(-50%); background:#262626; border:1px solid #3a3a3a; border-radius:24px; padding:6px 12px; display:flex; gap:10px; align-items:center; z-index:9999; box-shadow:0 6px 20px rgba(0,0,0,0.7);";

          ["❤️", "😂", "😮", "😢", "😡", "👍"].forEach((em) => {
            const eb = document.createElement("button");
            eb.textContent = em;
            eb.style.cssText = "background:transparent; border:none; font-size:19px; cursor:pointer; padding:2px;";
            eb.onclick = () => {
              let pill = bubble.querySelector(".dm-heart-react");
              if (!pill) {
                pill = document.createElement("span");
                pill.className = "dm-heart-react";
                pill.style.cssText = "position:absolute; bottom:-9px; right:8px; font-size:13px; background:#1c1c1e; border-radius:12px; padding:1px 6px; border:1px solid #363636;";
                bubble.appendChild(pill);
              }
              pill.textContent = em;
              tray.remove();
            };
            tray.appendChild(eb);
          });

          const repBtn = document.createElement("button");
          repBtn.textContent = "↩ Reply";
          repBtn.style.cssText = "background:#363636; border:none; color:#fff; border-radius:14px; padding:4px 10px; font-size:12px; font-weight:600; cursor:pointer;";
          repBtn.onclick = () => {
            pendingDmReplyText = bubble.textContent.replace(/[❤️😂😮😢😡👍]/g, "").trim();
            const rBar = document.getElementById("zyloopDmReplyBar");
            const rLbl = document.getElementById("zyloopDmReplyLabel");
            if (rBar && rLbl) {
              rLbl.textContent = `Replying to: ${pendingDmReplyText}`;
              rBar.style.display = "flex";
            }
            tray.remove();
            document.getElementById("chatTextInput")?.focus();
          };
          tray.appendChild(repBtn);

          document.body.appendChild(tray);
          setTimeout(() => {
            document.addEventListener("click", () => tray.remove(), { once: true });
          }, 50);
        });
      });
    };
  }

  // =========================================================================
  // 6) SEARCH FILTER TABS (TOP / ACCOUNTS / #TAGS)
  // =========================================================================
  function setupSearchFilterTabs() {
    const sr = document.getElementById("searchResults");
    if (!sr || !sr.parentNode || document.getElementById("zyloopSearchFilterTabs")) return;

    const tabsRow = document.createElement("div");
    tabsRow.id = "zyloopSearchFilterTabs";
    tabsRow.style.cssText = "display:grid; grid-template-columns:1fr 1fr 1fr; border-bottom:1px solid #1f1f1f; margin-bottom:8px;";
    tabsRow.innerHTML = `
      <button data-s-tab="top" style="padding:9px 0; background:transparent; border:none; border-bottom:2px solid #fff; color:#fff; font-size:13px; font-weight:600; cursor:pointer;">Top</button>
      <button data-s-tab="accounts" style="padding:9px 0; background:transparent; border:none; border-bottom:2px solid transparent; color:#8e8e8e; font-size:13px; font-weight:600; cursor:pointer;">Accounts</button>
      <button data-s-tab="tags" style="padding:9px 0; background:transparent; border:none; border-bottom:2px solid transparent; color:#8e8e8e; font-size:13px; font-weight:600; cursor:pointer;">Tags #</button>
    `;
    sr.parentNode.insertBefore(tabsRow, sr);

    tabsRow.querySelectorAll("[data-s-tab]").forEach((btn) => {
      btn.onclick = () => {
        tabsRow.querySelectorAll("[data-s-tab]").forEach((b) => {
          b.style.borderBottomColor = "transparent";
          b.style.color = "#8e8e8e";
        });
        btn.style.borderBottomColor = "#fff";
        btn.style.color = "#fff";

        const mode = btn.getAttribute("data-s-tab");
        const exploreBox = document.getElementById("zyloopIgExploreGrid");
        if (mode === "tags") {
          if (exploreBox) exploreBox.style.display = "none";
          const tagCounts = {};
          (Array.isArray(posts) ? posts : []).forEach((p) => {
            const matches = (p.caption || "").match(/(#[a-zA-Z0-9_]+)/g) || [];
            matches.forEach((tg) => { tagCounts[tg] = (tagCounts[tg] || 0) + 1; });
          });
          const entries = Object.entries(tagCounts);
          sr.innerHTML = entries.length === 0
            ? `<p style="color:#8e8e8e; font-size:13px; text-align:center; padding:20px;">No #hashtags posted yet. Add #zyloop in your next post!</p>`
            : entries.map(([tag, cnt]) => `
                <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 6px; border-bottom:1px solid #1a1a1a;">
                  <div style="display:flex; align-items:center; gap:10px;">
                    <div style="width:40px; height:40px; border-radius:50%; border:1px solid #363636; display:flex; align-items:center; justify-content:center; font-size:18px; color:#fff;">#</div>
                    <div>
                      <strong style="font-size:14px; color:#fff; display:block;">${tag}</strong>
                      <span style="font-size:12px; color:#8e8e8e;">${cnt} ${cnt === 1 ? "post" : "posts"}</span>
                    </div>
                  </div>
                </div>
              `).join("");
        } else if (mode === "accounts") {
          if (exploreBox) exploreBox.style.display = "none";
          const allU = (Array.isArray(users) ? users : []).filter((u) => u.handle !== currentHandle());
          sr.innerHTML = allU.map((u) => `
            <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 6px; border-bottom:1px solid #1a1a1a;">
              <div>
                <strong style="font-size:13.5px; color:#fff; display:block;">${u.handle}</strong>
                <span style="font-size:12px; color:#8e8e8e;">${u.bio || "ZYLOOP Member"}</span>
              </div>
              <button onclick="if(typeof toggleFollowUser==='function') toggleFollowUser('${u.handle}'); this.textContent='Following'; this.style.background='#262626';" style="background:#0095f6; border:none; color:#fff; padding:6px 14px; border-radius:8px; font-size:12px; font-weight:600; cursor:pointer;">Follow</button>
            </div>
          `).join("");
        } else {
          sr.innerHTML = "";
          if (exploreBox) exploreBox.style.display = "block";
        }
      };
    });
  }

  if (typeof renderFeed === "function") {
    const prevFeedHook = renderFeed;
    renderFeed = function () {
      prevFeedHook.apply(this, arguments);
      enrichPostsWithLocationAndTime();
      bindProfileStatClicks();
    };
  }

  setTimeout(() => {
    bindProfileStatClicks();
    enrichPostsWithLocationAndTime();
    setupPullToRefresh();
    setupSearchFilterTabs();
  }, 1350);
})();

// 15. INSTAGRAM CREATOR & SOCIAL MASTER PACK:
// - Multi-Photo Carousel Posts (Swipe + 1/N Counter + Blue Dots)
// - Tag People on Photo (👤 Pill Tags) + Profile Tagged Tab
// - Pre-Upload Story Text & Music Sticker Editor
// - DM Photo Sharing (🖼️) & "Unsend" Message
// - Instagram Activity Screen with Filter Chips

(function () {
  function cToast(msg) {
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

  function getMeId() {
    return (typeof currentUser !== "undefined" && currentUser) ? currentUser : "@jagadeesh";
  }

  function readStore(k, defVal) {
    try {
      const v = typeof safeGet === "function" ? safeGet(k) : localStorage.getItem(k);
      return v !== null && v !== undefined ? v : defVal;
    } catch (e) {
      return defVal;
    }
  }

  function writeStore(k, v) {
    try {
      if (typeof safeSet === "function") safeSet(k, v);
      else localStorage.setItem(k, v);
    } catch (e) {}
  }

  function compressFileToDataUrl(file, maxW = 820, quality = 0.78) {
    return new Promise((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        const r = new FileReader();
        r.onload = (ev) => resolve(ev.target.result);
        r.readAsDataURL(file);
      };
      img.src = url;
    });
  }

  // =========================================================================
  // 1) MULTI-PHOTO CAROUSEL POSTS (SWIPE + 1/N BADGE + BLUE DOTS)
  // =========================================================================
  function setupCarouselComposerButton() {
    const excluded = ["editDpInput", "zyloopStoryInput", "newHighlightInput", "zyloopCloseStoryInput", "zyloopDmImgInput", "zyloopCarouselFiles"];
    const postInput = Array.from(document.querySelectorAll('input[type="file"]')).find((i) => !excluded.includes(i.id));
    if (!postInput || !postInput.parentNode || document.getElementById("zyloopCarouselTriggerBtn")) return;

    const wrap = document.createElement("div");
    wrap.style.cssText = "margin-top:8px;";
    wrap.innerHTML = `
      <label id="zyloopCarouselTriggerBtn" style="display:inline-flex; align-items:center; gap:6px; background:#1c1c1e; border:1px solid #363636; color:#0095f6; padding:7px 12px; border-radius:10px; font-size:12.5px; font-weight:600; cursor:pointer;">
        <span>🖼️ Select Multiple Photos (Carousel)</span>
        <input type="file" id="zyloopCarouselFiles" accept="image/*" multiple style="display:none;">
      </label>
    `;
    postInput.parentNode.appendChild(wrap);

    const multiInp = document.getElementById("zyloopCarouselFiles");
    multiInp.addEventListener("change", async () => {
      const files = Array.from(multiInp.files || []).slice(0, 5);
      if (files.length < 2) {
        cToast("Select 2 to 5 photos for a Carousel post!");
        return;
      }
      cToast(`Preparing ${files.length} slides...`);
      const dataUrls = await Promise.all(files.map((f) => compressFileToDataUrl(f, 760, 0.75)));
      const cap = prompt("Write a caption for your Carousel post:", "Swipe left 👉✨ #zyloop") || "";
      const newPost = {
        id: Date.now(),
        user: getMeId(),
        image: dataUrls[0],
        carousel: dataUrls,
        caption: cap.trim(),
        likes: 1,
        liked: false,
        comments: []
      };

      if (typeof posts !== "undefined" && Array.isArray(posts)) {
        posts.unshift(newPost);
        writeStore("zyloopPosts", JSON.stringify(posts));
      }
      if (typeof db !== "undefined" && db) {
        db.collection("posts").doc(String(newPost.id)).set(newPost).catch(() => {});
      }
      multiInp.value = "";
      if (typeof renderFeed === "function") renderFeed();
      cToast(`Carousel (${dataUrls.length} photos) posted! 🖼️`);
    });
  }

  function renderCarouselSlidersOnFeed() {
    if (typeof feed === "undefined" || !feed) return;
    feed.querySelectorAll(".post").forEach((card) => {
      const postId = Number(card.dataset.postId);
      if (!postId || card.dataset.carouselDone) return;
      const postObj = (typeof posts !== "undefined" && Array.isArray(posts)) ? posts.find((p) => p.id === postId) : null;
      if (!postObj || !Array.isArray(postObj.carousel) || postObj.carousel.length < 2) return;

      const singleImg = card.querySelector(".post-img");
      if (!singleImg || !singleImg.parentNode) return;
      card.dataset.carouselDone = "1";

      const slides = postObj.carousel;
      const container = document.createElement("div");
      container.style.cssText = "position:relative; width:100%; background:#000;";
      container.innerHTML = `
        <div class="ig-carousel-badge" style="position:absolute; top:12px; right:12px; background:rgba(18,18,18,0.82); color:#fff; font-size:12px; font-weight:600; padding:4px 10px; border-radius:14px; z-index:5;">1/${slides.length}</div>
        <div class="ig-carousel-track" style="display:flex; overflow-x:auto; scroll-snap-type:x mandatory; scrollbar-width:none; -webkit-overflow-scrolling:touch;">
          ${slides.map((src) => `
            <img class="post-img" src="${src}" style="flex:0 0 100%; width:100%; aspect-ratio:1/1; object-fit:cover; scroll-snap-align:start; display:block;">
          `).join("")}
        </div>
        <div class="ig-carousel-dots" style="display:flex; justify-content:center; gap:5px; padding:8px 0 2px;">
          ${slides.map((_, i) => `<span style="width:6px; height:6px; border-radius:50%; background:${i === 0 ? "#0095f6" : "#48484a"}; transition:background 0.2s;"></span>`).join("")}
        </div>
      `;

      singleImg.replaceWith(container);

      const track = container.querySelector(".ig-carousel-track");
      const badge = container.querySelector(".ig-carousel-badge");
      const dots = container.querySelectorAll(".ig-carousel-dots span");
      track.addEventListener("scroll", () => {
        const idx = Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
        badge.textContent = `${idx + 1}/${slides.length}`;
        dots.forEach((d, di) => { d.style.background = di === idx ? "#0095f6" : "#48484a"; });
      }, { passive: true });
    });
  }

  // =========================================================================
  // 2) TAG PEOPLE ON PHOTO (👤 PILL TAGS) & PROFILE 4TH TAB (🏷️ TAGGED)
  // =========================================================================
  function enhancePhotoPeopleTags() {
    if (typeof feed === "undefined" || !feed) return;
    feed.querySelectorAll(".post").forEach((card) => {
      const postId = card.dataset.postId;
      const img = card.querySelector(".post-img");
      if (!postId || !img || !img.parentNode) return;

      const wrap = img.parentElement;
      if (getComputedStyle(wrap).position === "static") wrap.style.position = "relative";

      // Add "+ Tag" button in post header for owner
      const header = card.querySelector(".post-header");
      if (header && !header.querySelector(".ig-tag-people-btn")) {
        const tagBtn = document.createElement("button");
        tagBtn.className = "ig-tag-people-btn";
        tagBtn.textContent = "👤+";
        tagBtn.title = "Tag people in photo";
        tagBtn.style.cssText = "background:transparent; border:none; color:#a8a8a8; font-size:13px; cursor:pointer; margin-left:6px;";
        tagBtn.onclick = (e) => {
          e.stopPropagation();
          const cur = JSON.parse(readStore(`zyloopPhotoTags_${postId}`, "[]"));
          const raw = prompt("Tag usernames (comma separated, e.g., @arjun, @priya):", cur.join(", "));
          if (raw === null) return;
          const cleaned = raw.split(",").map((s) => s.trim()).filter(Boolean).map((s) => (s.startsWith("@") ? s : "@" + s));
          writeStore(`zyloopPhotoTags_${postId}`, JSON.stringify(cleaned));
          renderTagsOverlay();
          cToast(cleaned.length ? `Tagged ${cleaned.join(", ")} 👤` : "Tags cleared");
        };
        const dots = header.querySelector(".ig-three-dots-btn");
        if (dots) header.insertBefore(tagBtn, dots);
        else header.appendChild(tagBtn);
      }

      function renderTagsOverlay() {
        const tagged = JSON.parse(readStore(`zyloopPhotoTags_${postId}`, "[]"));
        let iconBadge = wrap.querySelector(".ig-photo-tag-icon");
        let pillsLayer = wrap.querySelector(".ig-photo-tag-pills");

        if (tagged.length === 0) {
          if (iconBadge) iconBadge.remove();
          if (pillsLayer) pillsLayer.remove();
          return;
        }

        if (!iconBadge) {
          iconBadge = document.createElement("button");
          iconBadge.className = "ig-photo-tag-icon";
          iconBadge.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z"/></svg>`;
          iconBadge.style.cssText = "position:absolute; bottom:12px; left:12px; width:26px; height:26px; border-radius:50%; background:rgba(18,18,18,0.85); border:none; display:flex; align-items:center; justify-content:center; z-index:6; cursor:pointer;";
          wrap.appendChild(iconBadge);
        }

        if (!pillsLayer) {
          pillsLayer = document.createElement("div");
          pillsLayer.className = "ig-photo-tag-pills";
          pillsLayer.style.cssText = "position:absolute; inset:0; pointer-events:none; display:none; z-index:6;";
          wrap.appendChild(pillsLayer);
        }

        const spots = [
          { top: "32%", left: "24%" },
          { top: "55%", left: "58%" },
          { top: "26%", left: "62%" },
          { top: "64%", left: "28%" }
        ];
        pillsLayer.innerHTML = tagged.map((handle, idx) => {
          const pos = spots[idx % spots.length];
          return `<span style="position:absolute; top:${pos.top}; left:${pos.left}; background:rgba(18,18,18,0.88); color:#fff; font-size:12px; font-weight:600; padding:5px 10px; border-radius:8px; box-shadow:0 3px 10px rgba(0,0,0,0.6);">${handle}</span>`;
        }).join("");

        iconBadge.onclick = (e) => {
          e.stopPropagation();
          pillsLayer.style.display = pillsLayer.style.display === "none" ? "block" : "none";
        };
      }

      renderTagsOverlay();
    });
  }

  // Add 4th "🏷️ Tagged" Tab to Instagram Profile Grid
  function injectProfileTaggedTab() {
    const igRoot = document.getElementById("zyloopExactIgProfile");
    if (!igRoot) return;
    const savedTabBtn = igRoot.querySelector('[data-ig-tab="saved"]');
    if (!savedTabBtn || !savedTabBtn.parentNode || igRoot.querySelector('[data-ig-tab="tagged"]')) return;

    const tabBar = savedTabBtn.parentNode;
    tabBar.style.gridTemplateColumns = "1fr 1fr 1fr 1fr";

    const tagTabBtn = document.createElement("button");
    tagTabBtn.setAttribute("data-ig-tab", "tagged");
    tagTabBtn.textContent = "🏷️";
    tagTabBtn.style.cssText = "padding:10px 0; background:transparent; border:none; border-bottom:2px solid transparent; color:#777; font-size:18px; cursor:pointer;";
    tabBar.appendChild(tagTabBtn);

    tagTabBtn.onclick = () => {
      tabBar.querySelectorAll("[data-ig-tab]").forEach((b) => {
        b.style.borderBottomColor = "transparent";
        b.style.color = "#777";
      });
      tagTabBtn.style.borderBottomColor = "#fff";
      tagTabBtn.style.color = "#fff";

      const gridArea = tabBar.nextElementSibling;
      if (!gridArea) return;
      const me = getMeId().toLowerCase();
      const allPosts = (typeof posts !== "undefined" && Array.isArray(posts)) ? posts : [];
      const taggedPosts = allPosts.filter((p) => {
        const tList = JSON.parse(readStore(`zyloopPhotoTags_${p.id}`, "[]"));
        return tList.some((h) => h.toLowerCase() === me);
      });

      gridArea.innerHTML = taggedPosts.length === 0
        ? `<div style="text-align:center; padding:38px 16px; color:#888; font-size:13px;">🏷️ Photos of you will appear here when friends tag ${getMeId()}.</div>`
        : `<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:2px;">
            ${taggedPosts.map((p) => `<img src="${p.image}" style="width:100%; aspect-ratio:1/1; object-fit:cover; display:block;">`).join("")}
          </div>`;
    };
  }

  // =========================================================================
  // 3) PRE-UPLOAD STORY STICKER & TEXT STUDIO
  // =========================================================================
  function setupStoryStickerStudio() {
    const storyInp = document.getElementById("zyloopStoryInput");
    if (!storyInp || storyInp.dataset.studioHooked) return;
    storyInp.dataset.studioHooked = "1";

    storyInp.addEventListener("change", async (e) => {
      const file = storyInp.files[0];
      if (!file) return;
      e.stopImmediatePropagation();

      const baseImg = await compressFileToDataUrl(file, 720, 0.8);
      storyInp.value = "";

      let studio = document.getElementById("zyloopStoryStudioModal");
      if (!studio) {
        studio = document.createElement("div");
        studio.id = "zyloopStoryStudioModal";
        studio.style.cssText = "position:fixed; inset:0; background:#000; z-index:9999; display:flex; flex-direction:column; padding:14px;";
        document.body.appendChild(studio);
      }

      let stickerText = "";
      let stickerMusic = "";
      let textColor = "#ffffff";

      const renderPreviewCanvas = () => {
        return new Promise((res) => {
          const img = new Image();
          img.onload = () => {
            const c = document.createElement("canvas");
            c.width = img.width;
            c.height = img.height;
            const ctx = c.getContext("2d");
            ctx.drawImage(img, 0, 0);

            if (stickerText.trim()) {
              const fontSize = Math.max(24, Math.round(c.width * 0.065));
              ctx.font = `bold ${fontSize}px sans-serif`;
              ctx.textAlign = "center";
              const yPos = Math.round(c.height * 0.52);
              ctx.fillStyle = "rgba(0,0,0,0.55)";
              const metrics = ctx.measureText(stickerText.trim());
              ctx.fillRect((c.width - metrics.width) / 2 - 16, yPos - fontSize, metrics.width + 32, fontSize + 14);
              ctx.fillStyle = textColor;
              ctx.fillText(stickerText.trim(), c.width / 2, yPos);
            }

            if (stickerMusic.trim()) {
              const mFont = Math.max(18, Math.round(c.width * 0.042));
              ctx.font = `600 ${mFont}px sans-serif`;
              ctx.textAlign = "center";
              const label = `🎵 ${stickerMusic.trim()}`;
              const mw = ctx.measureText(label).width;
              const my = Math.round(c.height * 0.84);
              ctx.fillStyle = "rgba(24,24,32,0.85)";
              ctx.fillRect((c.width - mw) / 2 - 14, my - mFont, mw + 28, mFont + 12);
              ctx.fillStyle = "#ffffff";
              ctx.fillText(label, c.width / 2, my);
            }

            res(c.toDataURL("image/jpeg", 0.82));
          };
          img.src = baseImg;
        });
      };

      studio.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <button id="cancelStoryStudioBtn" style="background:#1c1c1e; border:none; color:#fff; width:34px; height:34px; border-radius:50%; font-size:16px;">✕</button>
          <div style="display:flex; gap:8px;">
            <button id="addStoryTextBtn" style="background:#1c1c1e; border:1px solid #363636; color:#fff; padding:6px 12px; border-radius:16px; font-size:12px; font-weight:600;">Aa Text</button>
            <button id="addStoryMusicBtn" style="background:#1c1c1e; border:1px solid #363636; color:#fff; padding:6px 12px; border-radius:16px; font-size:12px; font-weight:600;">🎵 Music</button>
          </div>
        </div>
        <div style="flex:1; display:flex; align-items:center; justify-content:center; overflow:hidden;">
          <img id="storyStudioLiveImg" src="${baseImg}" style="max-width:100%; max-height:74vh; border-radius:16px; object-fit:contain;">
        </div>
        <button id="publishEditedStoryBtn" style="width:100%; padding:13px; border-radius:24px; border:none; background:#0095f6; color:#fff; font-size:14px; font-weight:700; margin-top:10px; cursor:pointer;">Share to Your Loop ➤</button>
      `;
      studio.style.display = "flex";

      const updateLiveImg = async () => {
        const merged = await renderPreviewCanvas();
        document.getElementById("storyStudioLiveImg").src = merged;
      };

      document.getElementById("cancelStoryStudioBtn").onclick = () => { studio.style.display = "none"; };
      document.getElementById("addStoryTextBtn").onclick = async () => {
        const txt = prompt("Add Story text sticker:", stickerText);
        if (txt === null) return;
        stickerText = txt;
        const colors = ["#ffffff", "#ff3040", "#facc15", "#38bdf8", "#a855f7"];
        textColor = colors[(colors.indexOf(textColor) + 1) % colors.length];
        await updateLiveImg();
      };
      document.getElementById("addStoryMusicBtn").onclick = async () => {
        const song = prompt("Add Music sticker (e.g., Leo - Badass):", stickerMusic);
        if (song === null) return;
        stickerMusic = song;
        await updateLiveImg();
      };

      document.getElementById("publishEditedStoryBtn").onclick = async () => {
        const finalImg = await renderPreviewCanvas();
        const storyObj = {
          id: String(Date.now()),
          user: getMeId(),
          image: finalImg,
          createdAt: Date.now()
        };
        const raw = JSON.parse(readStore("zyloopStories", "[]"));
        raw.unshift(storyObj);
        writeStore("zyloopStories", JSON.stringify(raw));
        if (typeof db !== "undefined" && db) {
          db.collection("zyloop_stories").doc(storyObj.id).set(storyObj).catch(() => {});
        }
        studio.style.display = "none";
        if (typeof renderFeed === "function") renderFeed();
        cToast("Loop shared with stickers! ✨");
      };
    }, true);
  }

  // =========================================================================
  // 4) DM PHOTO SHARING (🖼️) + "UNSEND" MESSAGE OPTION
  // =========================================================================
  function setupDmPhotoSend() {
    const inp = document.getElementById("chatTextInput");
    if (!inp || !inp.parentNode || document.getElementById("zyloopDmPhotoLabel")) return;

    const lbl = document.createElement("label");
    lbl.id = "zyloopDmPhotoLabel";
    lbl.title = "Send Photo in DM";
    lbl.style.cssText = "background:#1e1e2e; border:1px solid #35354f; color:#fff; border-radius:50%; width:38px; height:38px; font-size:16px; display:inline-flex; align-items:center; justify-content:center; cursor:pointer; flex-shrink:0;";
    lbl.innerHTML = `🖼️<input type="file" id="zyloopDmImgInput" accept="image/*" style="display:none;">`;
    inp.parentNode.insertBefore(lbl, inp);

    const dmFileInp = document.getElementById("zyloopDmImgInput");
    dmFileInp.addEventListener("change", async () => {
      const f = dmFileInp.files[0];
      if (!f || typeof currentChatUser === "undefined" || !currentChatUser) return;
      const dataUrl = await compressFileToDataUrl(f, 540, 0.72);
      dmFileInp.value = "";

      const tag = `[DM_PHOTO]${dataUrl}`;
      if (typeof chats !== "undefined") {
        if (!chats[currentChatUser]) chats[currentChatUser] = [];
        chats[currentChatUser].push({ from: "me", text: tag });
      }
      if (typeof renderChatMessages === "function") renderChatMessages();
      if (typeof db !== "undefined" && db) {
        const roomId = [getMeId().toLowerCase(), currentChatUser.toLowerCase()].sort().join("__");
        db.collection("chats").doc(roomId).collection("messages").add({
          sender: getMeId(),
          receiver: currentChatUser,
          text: tag,
          createdAt: Date.now()
        }).catch(() => {});
      }
      cToast("Photo sent in DM 🖼️");
    });
  }

  if (typeof renderChatMessages === "function") {
    const prevDmMsgsFn = renderChatMessages;
    renderChatMessages = function () {
      prevDmMsgsFn.apply(this, arguments);
      setupDmPhotoSend();
      const box = document.getElementById("chatMessages") || document.querySelector(".chat-messages");
      if (!box) return;

      Array.from(box.children).forEach((bubble, idx) => {
        const txt = bubble.textContent || "";
        if (txt.includes("[DM_PHOTO]")) {
          const src = txt.split("[DM_PHOTO]")[1].trim();
          bubble.style.padding = "4px";
          bubble.style.background = "transparent";
          bubble.innerHTML = `<img src="${src}" style="max-width:210px; border-radius:14px; display:block;">`;
        }

        // Add "Unsend" button when clicking own message bubble
        const isMine = bubble.classList.contains("me") || (bubble.getAttribute("style") || "").includes("flex-end");
        if (isMine && !bubble.dataset.unsendHooked) {
          bubble.dataset.unsendHooked = "1";
          bubble.addEventListener("click", () => {
            setTimeout(() => {
              const tray = document.getElementById("igDmReactionTray");
              if (!tray || tray.querySelector(".ig-unsend-btn")) return;
              const unsendBtn = document.createElement("button");
              unsendBtn.className = "ig-unsend-btn";
              unsendBtn.textContent = "Unsend";
              unsendBtn.style.cssText = "background:#3b161b; border:none; color:#ff6b81; border-radius:14px; padding:4px 10px; font-size:12px; font-weight:600; cursor:pointer;";
              unsendBtn.onclick = () => {
                if (typeof chats !== "undefined" && currentChatUser && Array.isArray(chats[currentChatUser])) {
                  chats[currentChatUser].splice(idx, 1);
                  renderChatMessages();
                }
                tray.remove();
                cToast("Message unsent");
              };
              tray.appendChild(unsendBtn);
            }, 20);
          });
        }
      });
    };
  }

  // =========================================================================
  // 5) INSTAGRAM ACTIVITY SCREEN WITH FILTER CHIPS
  // =========================================================================
  function upgradeNotificationsToIgActivity() {
    const modal = document.getElementById("zyloopNotifModal");
    if (!modal || modal.dataset.igActivityUpgraded) return;
    modal.dataset.igActivityUpgraded = "1";

    const card = modal.querySelector(".modal-card");
    const listBox = document.getElementById("zyloopNotifList");
    if (!card || !listBox) return;

    const filterBar = document.createElement("div");
    filterBar.style.cssText = "display:flex; gap:6px; overflow-x:auto; margin-bottom:10px; padding-bottom:4px; scrollbar-width:none;";
    filterBar.innerHTML = ["All", "Likes", "Comments", "Follows"].map((cat, i) => `
      <button data-act-cat="${cat.toLowerCase()}" style="padding:5px 12px; border-radius:14px; border:1px solid #363636; background:${i === 0 ? "#fff" : "#1c1c1e"}; color:${i === 0 ? "#000" : "#fff"}; font-size:12px; font-weight:600; cursor:pointer;">${cat}</button>
    `).join("");

    card.insertBefore(filterBar, listBox);

    filterBar.querySelectorAll("[data-act-cat]").forEach((btn) => {
      btn.onclick = () => {
        filterBar.querySelectorAll("[data-act-cat]").forEach((b) => {
          b.style.background = "#1c1c1e";
          b.style.color = "#fff";
        });
        btn.style.background = "#fff";
        btn.style.color = "#000";

        const cat = btn.getAttribute("data-act-cat");
        Array.from(listBox.children).forEach((row) => {
          const t = row.textContent.toLowerCase();
          if (cat === "all") row.style.display = "";
          else if (cat === "likes") row.style.display = t.includes("like") || t.includes("❤️") ? "" : "none";
          else if (cat === "comments") row.style.display = t.includes("comment") || t.includes("dm") || t.includes("💬") ? "" : "none";
          else if (cat === "follows") row.style.display = t.includes("follow") || t.includes("welcome") ? "" : "none";
        });
      };
    });
  }

  if (typeof renderFeed === "function") {
    const prevFeedFn = renderFeed;
    renderFeed = function () {
      prevFeedFn.apply(this, arguments);
      renderCarouselSlidersOnFeed();
      enhancePhotoPeopleTags();
      injectProfileTaggedTab();
    };
  }

  if (typeof navBtns !== "undefined" && navBtns.profile) {
    navBtns.profile.addEventListener("click", () => setTimeout(injectProfileTaggedTab, 90));
  }

  setTimeout(() => {
    setupCarouselComposerButton();
    renderCarouselSlidersOnFeed();
    enhancePhotoPeopleTags();
    injectProfileTaggedTab();
    setupStoryStickerStudio();
    upgradeNotificationsToIgActivity();
  }, 1500);
})();

// 16. INSTAGRAM FINAL CREATOR & SOCIAL PACK:
// - Post Collaborators ("@user1 and @user2")
// - Instagram 🔴 LIVE Stream Room with Floating Hearts
// - Profile Professional Dashboard & Clickable Bio Link
// - Saved Collections Folders
// - DM Active Now Strip & Custom Chat Wallpapers
// - "Not Interested" Feed Control with Undo

(function () {
  function fToast(msg) {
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

  function myId() {
    return (typeof currentUser !== "undefined" && currentUser) ? currentUser : "@jagadeesh";
  }

  function getVal(k, def) {
    try {
      const v = typeof safeGet === "function" ? safeGet(k) : localStorage.getItem(k);
      return v !== null && v !== undefined ? v : def;
    } catch (e) {
      return def;
    }
  }

  function setVal(k, v) {
    try {
      if (typeof safeSet === "function") safeSet(k, v);
      else localStorage.setItem(k, v);
    } catch (e) {}
  }

  // =========================================================================
  // 1) POST COLLABORATORS ("@user1 and @user2") & "NOT INTERESTED"
  // =========================================================================
  function applyCollaboratorsAndHiddenPosts() {
    if (typeof feed === "undefined" || !feed) return;
    const hiddenIds = JSON.parse(getVal(`zyloopNotInterested_${myId()}`, "[]"));

    feed.querySelectorAll(".post").forEach((card) => {
      const postId = card.dataset.postId;
      if (!postId) return;

      if (hiddenIds.includes(String(postId))) {
        card.style.display = "none";
        return;
      }

      const collabUser = getVal(`zyloopCollab_${postId}`, ""); const header = card.querySelector(".post-header"); const strongEl = header ? header.querySelector("strong") : null;  if (strongEl && collabUser && !strongEl.dataset.collabApplied) { strongEl.dataset.collabApplied = "1"; const baseName = strongEl.textContent.trim(); strongEl.innerHTML = `${baseName} <span style="font-weight:400; color:#a8a8a8;">and</span> ${collabUser}`;
      }

      // Hook into ••• menu to inject Collaborator & Not Interested options
      const dotsBtn = header ? header.querySelector(".ig-three-dots-btn") : null;
      if (dotsBtn && !dotsBtn.dataset.collabHooked) {
        dotsBtn.dataset.collabHooked = "1";
        dotsBtn.addEventListener("click", () => {
          setTimeout(() => {
            const box = document.getElementById("igPostSheetActions");
            const sheet = document.getElementById("zyloopIgPostSheet");
            if (!box || box.querySelector(".ig-collab-opt")) return;

            const collabBtn = document.createElement("button");
            collabBtn.className = "ig-collab-opt";
            collabBtn.textContent = collabUser ? `🤝 Remove collaborator (${collabUser})` : "🤝 Invite collaborator";
            collabBtn.style.cssText = "text-align:left; padding:11px 14px; border-radius:10px; border:none; background:#1c1c2b; color:#fff; font-size:14px; cursor:pointer;";
            collabBtn.onclick = () => {
              if (sheet) sheet.classList.add("hidden");
              if (collabUser) {
                setVal(`zyloopCollab_${postId}`, ""); fToast("Collaborator removed"); } else { const partner = prompt("Enter collaborator username (e.g., @arjun):", "@arjun"); if (!partner \vert{}\vert{} !partner.trim()) return; const clean = partner.trim().startsWith("@") ? partner.trim() : "@" + partner.trim(); setVal(`zyloopCollab_${postId}`, clean);
                fToast(`Collaborating with ${clean} 🤝`);
              }
              if (typeof renderFeed === "function") renderFeed();
            };

            const notIntBtn = document.createElement("button");
            notIntBtn.className = "ig-notint-opt";
            notIntBtn.textContent = "👁️‍🗨️ Not interested";
            notIntBtn.style.cssText = "text-align:left; padding:11px 14px; border-radius:10px; border:none; background:#1c1c2b; color:#fff; font-size:14px; cursor:pointer;";
            notIntBtn.onclick = () => {
              if (sheet) sheet.classList.add("hidden");
              const list = JSON.parse(getVal(`zyloopNotInterested_${myId()}`, "[]")); if (!list.includes(String(postId))) list.push(String(postId)); setVal(`zyloopNotInterested_${myId()}`, JSON.stringify(list));

              card.innerHTML = `
                <div style="padding:18px 14px; text-align:center; background:#0d0d10; border-bottom:1px solid #1f1f1f;">
                  <div style="font-size:13.5px; color:#fff; font-weight:600;">Post hidden</div>
                  <div style="font-size:12px; color:#8e8e8e; margin:4px 0 10px;">We'll show fewer posts like this.</div>
                  <button class="ig-undo-hide-btn" style="background:#262626; border:none; color:#0095f6; padding:6px 14px; border-radius:8px; font-size:12.5px; font-weight:600; cursor:pointer;">Undo</button>
                </div>
              `;
              card.querySelector(".ig-undo-hide-btn").onclick = () => {
                const updated = JSON.parse(getVal(`zyloopNotInterested_${myId()}`, "[]")).filter((x) => x !== String(postId)); setVal(`zyloopNotInterested_${myId()}`, JSON.stringify(updated));
                if (typeof renderFeed === "function") renderFeed();
              };
            };

            box.insertBefore(collabBtn, box.firstChild);
            box.appendChild(notIntBtn);
          }, 20);
        });
      }
    });
  }

  // =========================================================================
  // 2) INSTAGRAM 🔴 LIVE STREAM ROOM WITH FLOATING HEARTS
  // =========================================================================
  function injectGoLiveButtonInStories() {
    const bar = document.getElementById("zyloopStoriesBar");
    if (!bar || document.getElementById("zyloopGoLiveTile")) return;

    const liveTile = document.createElement("div");
    liveTile.id = "zyloopGoLiveTile";
    liveTile.style.cssText = "flex:0 0 auto; display:flex; flex-direction:column; align-items:center; width:64px; cursor:pointer;";
    liveTile.innerHTML = `
      <div style="position:relative; width:56px; height:56px; border-radius:50%; background:linear-gradient(45deg,#ff0050,#ff5e00); padding:2.5px; display:flex; align-items:center; justify-content:center;">
        <div style="width:100%; height:100%; border-radius:50%; background:#121216; display:flex; align-items:center; justify-content:center; font-size:20px;">📡</div>
        <span style="position:absolute; bottom:-3px; background:#ff0050; color:#fff; font-size:9px; font-weight:800; padding:1px 5px; border-radius:4px; border:1.5px solid #000; letter-spacing:0.5px;">LIVE</span>
      </div>
      <span style="font-size:11px; color:#ff4d79; font-weight:600; margin-top:4px; white-space:nowrap;">Go Live</span>
    `;

    bar.appendChild(liveTile);
    liveTile.onclick = openLiveStreamRoom;
  }

  function openLiveStreamRoom() {
    const title = prompt("Live Video Title (e.g., Late night editing session 🎬):", "Hanging out live on ZYLOOP! 🔥");
    if (title === null) return;

    let liveModal = document.getElementById("zyloopLiveStreamModal");
    if (!liveModal) {
      liveModal = document.createElement("div");
      liveModal.id = "zyloopLiveStreamModal";
      liveModal.style.cssText = "position:fixed; inset:0; background:radial-gradient(circle at top,#2a0826,#000000 72%); z-index:9999; display:flex; flex-direction:column; justify-content:space-between; padding:16px;";
      document.body.appendChild(liveModal);
    }

    const me = myId();
    const savedProf = JSON.parse(getVal(`zyloopProfile_${me}`, "{}"));
    const dpHtml = savedProf.dp
      ? `<img src="${savedProf.dp}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">`
      : `<span style="font-weight:700; color:#fff;">${me.replace("@", "")[0].toUpperCase()}</span>`;

    liveModal.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div style="display:flex; align-items:center; gap:8px;">
          <div style="width:36px; height:36px; border-radius:50%; background:#262626; overflow:hidden; display:flex; align-items:center; justify-content:center; border:2px solid #ff0050;">${dpHtml}</div>
          <div>
            <strong style="color:#fff; font-size:13.5px; display:block;">${me}</strong>
            <span style="font-size:11px; color:#ccc;">${title || "Live on ZYLOOP"}</span>
          </div>
          <span style="background:#ff0050; color:#fff; font-size:10px; font-weight:800; padding:3px 7px; border-radius:5px;">LIVE</span>
          <span style="background:rgba(0,0,0,0.55); color:#fff; font-size:11px; padding:3px 8px; border-radius:10px;">👁️ 42</span>
        </div>
        <button id="endZyloopLiveBtn" style="background:rgba(255,255,255,0.16); border:none; color:#fff; padding:6px 12px; border-radius:16px; font-size:12px; font-weight:700; cursor:pointer;">End</button>
      </div>

      <div style="text-align:center; padding:20px;">
        <div style="width:96px; height:96px; border-radius:50%; margin:0 auto 12px; padding:3px; background:linear-gradient(45deg,#ff0050,#a855f7); box-shadow:0 0 35px rgba(255,0,80,0.45);">
          <div style="width:100%; height:100%; border-radius:50%; background:#141418; overflow:hidden; display:flex; align-items:center; justify-content:center; font-size:34px;">${dpHtml}</div>
        </div>
        <div style="font-size:15px; font-weight:700; color:#fff;">You're Live!</div>
        <div style="font-size:12px; color:#a8a8a8; margin-top:4px;">Followers have been notified that ${me} started a live video.</div>
      </div>

      <div style="position:relative;">
        <div id="liveFloatingHeartsLayer" style="position:absolute; right:8px; bottom:54px; width:60px; height:220px; pointer-events:none; overflow:hidden;"></div>
        <div id="liveCommentsFeed" style="max-height:170px; overflow-y:auto; display:flex; flex-direction:column; gap:6px; margin-bottom:10px;">
          <div style="font-size:12.5px; color:#eee;"><strong style="color:#38bdf8;">@arjun</strong> joined 👋</div>
           <div style="font-size:12.5px; color:#eee;"><strong style="color:#f472b6;">@priya</strong> 🔥🔥🔥 mass bro!</div>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <input id="liveChatInput" type="text" placeholder="Comment on live..." style="flex:1; background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.2); border-radius:22px; padding:9px 14px; color:#fff; font-size:16px; outline:none;">
          <button id="liveSendHeartBtn" style="background:rgba(255,0,80,0.25); border:1px solid #ff0050; border-radius:50%; width:40px; height:40px; font-size:19px; cursor:pointer;">❤️</button>
        </div>
      </div>
    `;
    liveModal.style.display = "flex";

    const spawnFloatingHeart = () => {
      const layer = document.getElementById("liveFloatingHeartsLayer");
      if (!layer) return;
      const h = document.createElement("div");
      const icons = ["❤️", "🔥", "💜", "✨", "😍"];
      h.textContent = icons[Math.floor(Math.random() * icons.length)];
      const leftOffset = Math.floor(Math.random() * 32);
      h.style.cssText = `position:absolute; bottom:0; left:${leftOffset}px; font-size:22px; transition:transform 1.8s ease-out, opacity 1.8s ease-out; opacity:1;`;
      layer.appendChild(h);
      requestAnimationFrame(() => {
        h.style.transform = `translateY(-190px) scale(1.25)`;
        h.style.opacity = "0";
      });
      setTimeout(() => h.remove(), 1850);
    };

    const heartInterval = setInterval(spawnFloatingHeart, 900);
    document.getElementById("liveSendHeartBtn").onclick = () => {
      spawnFloatingHeart();
      spawnFloatingHeart();
    };

    const liveInp = document.getElementById("liveChatInput");
    const liveFeed = document.getElementById("liveCommentsFeed");
    liveInp.onkeydown = (e) => {
      if (e.key === "Enter" && liveInp.value.trim()) {
        const row = document.createElement("div");
        row.style.cssText = "font-size:12.5px; color:#fff;";
        row.innerHTML = `<strong style="color:#a855f7;">${me}</strong> ${liveInp.value.trim()}`;
        liveFeed.appendChild(row);
        liveFeed.scrollTop = liveFeed.scrollHeight;
        liveInp.value = "";
      }
    };

    document.getElementById("endZyloopLiveBtn").onclick = () => {
      clearInterval(heartInterval);
      liveModal.style.display = "none";
      fToast("Live video ended");
    };
  }

  // =========================================================================
  // 3) PROFILE PROFESSIONAL DASHBOARD (📊) + LINK-IN-BIO + SAVED COLLECTIONS
  // =========================================================================
  function enhanceProfileCreatorSuite() {
    const igRoot = document.getElementById("zyloopExactIgProfile");
    if (!igRoot) return;

    const me = myId();
    const pillRow = document.getElementById("igPillEditBtn")?.parentNode;

    // 1. Professional Dashboard & Website Link Card above Pill Buttons
    if (pillRow && !document.getElementById("igProDashboardCard")) {
      const myPostsCount = (typeof posts !== "undefined" && Array.isArray(posts))
        ? posts.filter((p) => p.user === me).length
        : 0;
      const reachedCount = 420 + myPostsCount * 85;
      const savedLink = getVal(`zyloopBioLink_${me}`, "");

      const dashWrap = document.createElement("div");
      dashWrap.id = "igProDashboardCard";
      dashWrap.style.cssText = "padding:0 14px 10px;";
      dashWrap.innerHTML = `
        <div style="margin-bottom:8px;">
          <button id="igEditBioLinkBtn" style="background:transparent; border:none; color:#e0f1ff; font-size:12.5px; font-weight:600; padding:0; cursor:pointer; display:inline-flex; align-items:center; gap:5px;">
            <span>🔗</span><span>${savedLink || "Add external link (YouTube / Portfolio)"}</span>
          </button>
        </div>
        <div id="igOpenInsightsBox" style="background:#1c1c1e; border-radius:10px; padding:10px 12px; cursor:pointer; display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div style="font-size:13px; font-weight:600; color:#fff;">Professional dashboard</div>
            <div style="font-size:11.5px; color:#8e8e93; margin-top:2px;">${reachedCount.toLocaleString()} accounts reached in the last 30 days.</div>
          </div>
          <span style="color:#8e8e93; font-size:14px;">›</span>
        </div>
      `;
      pillRow.parentNode.insertBefore(dashWrap, pillRow);

      document.getElementById("igEditBioLinkBtn").onclick = () => {
        const nextUrl = prompt("Enter your website or channel link:", savedLink || "https://youtube.com");
        if (nextUrl === null) return;
        setVal(`zyloopBioLink_${me}`, nextUrl.trim());
        document.getElementById("igEditBioLinkBtn").innerHTML = `<span>🔗</span><span>${nextUrl.trim() || "Add external link"}</span>`;
        fToast("Profile link updated 🔗");
      };

      document.getElementById("igOpenInsightsBox").onclick = () => {
        alert(
          `📊 ZYLOOP Creator Insights (${me})\n\n` +
          `• Accounts Reached: ${reachedCount}\n` +
          `• Profile Visits: ${112 + myPostsCount * 19}\n` +
          `• Total Posts: ${myPostsCount}\n` +
          `• Engagement Rate: +18.4% this week`
        );
      };
    }

    // 2. Saved Collections Folder Chips when Saved Tab is active
    const savedTab = igRoot.querySelector('[data-ig-tab="saved"]');
    if (savedTab && !savedTab.dataset.collectionsHooked) {
      savedTab.dataset.collectionsHooked = "1";
      savedTab.addEventListener("click", () => {
        setTimeout(() => {
          const gridArea = savedTab.parentNode?.nextElementSibling;
          if (!gridArea || document.getElementById("igSavedCollectionsBar")) return;

          const folders = JSON.parse(getVal(`zyloopCollections_${me}`, '["All Posts","Edits 🎬","Vibes ✨"]'));
          const bar = document.createElement("div");
          bar.id = "igSavedCollectionsBar";
          bar.style.cssText = "display:flex; gap:8px; overflow-x:auto; padding:10px 12px; border-bottom:1px solid #1a1a1a; scrollbar-width:none;";
          bar.innerHTML = folders.map((f, i) => `
            <button style="flex:0 0 auto; padding:5px 12px; border-radius:14px; border:1px solid #363636; background:${i === 0 ? "#fff" : "#1c1c1e"}; color:${i === 0 ? "#000" : "#fff"}; font-size:12px; font-weight:600;">📁 ${f}</button>
          `).join("") + `<button id="addSavedCollectionBtn" style="flex:0 0 auto; padding:5px 10px; border-radius:14px; border:1px dashed #555; background:transparent; color:#0095f6; font-size:12px; font-weight:600;">+ New</button>`;

          gridArea.insertBefore(bar, gridArea.firstChild);
          document.getElementById("addSavedCollectionBtn").onclick = () => {
            const name = prompt("New Collection Name (e.g., Wallpapers, Songs):");
            if (!name || !name.trim()) return;
            folders.push(name.trim());
            setVal(`zyloopCollections_${me}`, JSON.stringify(folders));
            savedTab.click();
          };
        }, 30);
      });
    }
  }

  // =========================================================================
  // 4) DM "ACTIVE NOW" STRIP & CUSTOM CHAT WALLPAPERS
  // =========================================================================
  function injectDmActiveNowStrip() {
    if (typeof chatList === "undefined" || !chatList || !chatList.parentNode) return;
    if (document.getElementById("zyloopDmActiveStrip")) return;

    const me = myId();
    const friends = (typeof users !== "undefined" && Array.isArray(users))
      ? users.filter((u) => u.handle !== me)
      : [];
    if (friends.length === 0) return;

    const strip = document.createElement("div");
    strip.id = "zyloopDmActiveStrip";
    strip.style.cssText = "display:flex; gap:14px; overflow-x:auto; padding:10px 14px; border-bottom:1px solid #1a1a1a; scrollbar-width:none;";
    strip.innerHTML = friends.slice(0, 8).map((u) => `
      <div onclick="if(typeof openChatRoom==='function') openChatRoom('${u.handle}')" style="flex:0 0 auto; width:58px; display:flex; flex-direction:column; align-items:center; cursor:pointer;">
        <div style="position:relative; width:48px; height:48px; border-radius:50%; background:#262626; color:#fff; font-weight:700; display:flex; align-items:center; justify-content:center; font-size:17px;">
          ${u.handle.replace("@", "")[0].toUpperCase()}
          <span style="position:absolute; bottom:1px; right:1px; width:11px; height:11px; border-radius:50%; background:#22c55e; border:2px solid #000;"></span>
        </div>
        <span style="font-size:11px; color:#ccc; margin-top:4px; max-width:56px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${u.handle.replace("@", "")}</span>
      </div>
    `).join("");

    chatList.parentNode.insertBefore(strip, chatList);
  }

  function setupChatWallpaperSwitcher() {
    const headerName = document.getElementById("activeChatName");
    if (!headerName || !headerName.parentNode || document.getElementById("igChatThemeBtn")) return;

    const wallBtn = document.createElement("button");
    wallBtn.id = "igChatThemeBtn";
    wallBtn.textContent = "🎨 Theme";
    wallBtn.style.cssText = "background:#1c1c1e; border:1px solid #363636; color:#fff; padding:3px 8px; border-radius:10px; font-size:10px; cursor:pointer; margin-left:6px;";
    headerName.parentNode.appendChild(wallBtn);

    const chatWalls = [
      { name: "Pure Black", bg: "#000000" },
      { name: "Midnight Neon", bg: "linear-gradient(180deg, #160924 0%, #05050a 100%)" },
      { name: "Ocean Deep", bg: "linear-gradient(180deg, #061c2c 0%, #02080d 100%)" },
      { name: "Love Berry", bg: "linear-gradient(180deg, #2b0918 0%, #090205 100%)" }
    ];
    let wallIdx = 0;

    wallBtn.onclick = () => {
      wallIdx = (wallIdx + 1) % chatWalls.length;
      const chosen = chatWalls[wallIdx];
      const box = document.getElementById("chatMessages") || document.querySelector(".chat-messages");
      if (box) box.style.setProperty("background", chosen.bg, "important");
      fToast(`Chat Theme: ${chosen.name} 🎨`);
    };
  }

  if (typeof renderFeed === "function") {
    const prevFeedFn = renderFeed;
    renderFeed = function () {
      prevFeedFn.apply(this, arguments);
      applyCollaboratorsAndHiddenPosts();
      injectGoLiveButtonInStories();
      enhanceProfileCreatorSuite();
    };
  }

  if (typeof navBtns !== "undefined" && navBtns.profile) {
    navBtns.profile.addEventListener("click", () => setTimeout(enhanceProfileCreatorSuite, 100));
  }
  if (typeof navBtns !== "undefined" && navBtns.messages) {
    navBtns.messages.addEventListener("click", () => setTimeout(injectDmActiveNowStrip, 80));
  }

  setTimeout(() => {
    applyCollaboratorsAndHiddenPosts();
    injectGoLiveButtonInStories();
    enhanceProfileCreatorSuite();
    injectDmActiveNowStrip();
    setupChatWallpaperSwitcher();
  }, 1700);
})();

// 17. INSTAGRAM COMPLETE POLISH PACK:
// - Top-Left Feed Dropdown (All Posts / Following / Favorites)
// - Interactive "Liked by" Users Modal & Comment "Reply" (@mention)
// - Post Controls: Hide Like Count & Turn Off Commenting
// - DM Inbox Tabs (Primary / General / Requests) & View-Once Photo
// - Profile QR Code (Nametag) Modal

(function () {
  function pToast(msg) {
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

  function myHandle() {
    return (typeof currentUser !== "undefined" && currentUser) ? currentUser : "@jagadeesh";
  }

  function getPref(k, def) {
    try {
      const v = typeof safeGet === "function" ? safeGet(k) : localStorage.getItem(k);
      return v !== null && v !== undefined ? v : def;
    } catch (e) {
      return def;
    }
  }

  function setPref(k, v) {
    try {
      if (typeof safeSet === "function") safeSet(k, v);
      else localStorage.setItem(k, v);
    } catch (e) {}
  }

  // =========================================================================
  // 1) TOP-LEFT FEED FILTER DROPDOWN (ZYLOOP ▾ -> Following / Favorites)
  // =========================================================================
  let currentFeedMode = "all"; // "all" | "following" | "favorites"

  function applyFeedModeFilter() {
    if (typeof feed === "undefined" || !feed) return;
    const me = myHandle();
    const following = JSON.parse(getPref(`zyloopFollowing_${me}`, '["@arjun","@priya"]'));
    const favorites = JSON.parse(getPref(`zyloopCloseFriends_${me}`, '["@arjun"]'));

    feed.querySelectorAll(".post").forEach((card) => {
      const postId = card.dataset.postId;
      const hiddenIds = JSON.parse(getPref(`zyloopNotInterested_${me}`, "[]"));
      if (postId && hiddenIds.includes(String(postId))) return;

      const strongEl = card.querySelector(".post-header strong");
      const author = strongEl ? strongEl.textContent.split(" ")[0].trim() : "";

      if (currentFeedMode === "following") {
        card.style.display = (author === me || following.includes(author)) ? "" : "none";
      } else if (currentFeedMode === "favorites") {
        card.style.display = (author === me || favorites.includes(author)) ? "" : "none";
      } else {
        card.style.display = "";
      }
    });
  }

  function setupTopLogoFeedDropdown() {
    const header = document.querySelector("header, .top-bar, .app-header");
    if (!header) return;
    const logoEl = header.querySelector("h1, h2, .logo, .brand");
    if (!logoEl || logoEl.dataset.dropdownHooked) return;
    logoEl.dataset.dropdownHooked = "1";
    logoEl.style.cursor = "pointer";
    logoEl.innerHTML = `${logoEl.textContent.trim()} <span style="font-size:13px; font-style:normal; opacity:0.85;">▾</span>`;

    const menu = document.createElement("div");
    menu.id = "zyloopFeedFilterMenu";
    menu.style.cssText = "position:fixed; top:54px; left:14px; background:#1c1c1e; border:1px solid #2e2e32; border-radius:14px; width:190px; z-index:9996; display:none; flex-direction:column; overflow:hidden; box-shadow:0 10px 28px rgba(0,0,0,0.75);";
    menu.innerHTML = `
      <button data-fmode="all" style="display:flex; justify-content:space-between; align-items:center; padding:12px 14px; background:transparent; border:none; border-bottom:1px solid #2c2c2e; color:#fff; font-size:14px; cursor:pointer;"><span>All Posts</span><span>🌐</span></button>
      <button data-fmode="following" style="display:flex; justify-content:space-between; align-items:center; padding:12px 14px; background:transparent; border:none; border-bottom:1px solid #2c2c2e; color:#fff; font-size:14px; cursor:pointer;"><span>Following</span><span>👥</span></button>
      <button data-fmode="favorites" style="display:flex; justify-content:space-between; align-items:center; padding:12px 14px; background:transparent; border:none; color:#fff; font-size:14px; cursor:pointer;"><span>Favorites</span><span>⭐</span></button>
    `;
    document.body.appendChild(menu);

    logoEl.onclick = (e) => {
      e.stopPropagation();
      menu.style.display = menu.style.display === "flex" ? "none" : "flex";
    };

    menu.querySelectorAll("[data-fmode]").forEach((btn) => {
      btn.onclick = () => {
        currentFeedMode = btn.getAttribute("data-fmode");
        menu.style.display = "none";
        applyFeedModeFilter();
        const label = currentFeedMode === "following" ? "Following Feed 👥" : (currentFeedMode === "favorites" ? "Favorites Feed ⭐" : "All Posts 🌐");
        pToast(label);
      };
    });

    document.addEventListener("click", () => { menu.style.display = "none"; });
  }

  // =========================================================================
  // 2) "LIKED BY" USERS MODAL + COMMENT "REPLY" (@MENTION)
  // =========================================================================
  function openLikesListModal(postId) {
    let modal = document.getElementById("zyloopLikesListModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "zyloopLikesListModal";
      modal.style.cssText = "position:fixed; inset:0; background:rgba(0,0,0,0.7); z-index:9998; display:none; flex-direction:column; justify-content:flex-end;";
      document.body.appendChild(modal);
      modal.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };
    }

    const me = myHandle();
    const following = JSON.parse(getPref(`zyloopFollowing_${me}`, '["@arjun","@priya"]'));
    const postObj = (typeof posts !== "undefined" && Array.isArray(posts)) ? posts.find((p) => String(p.id) === String(postId)) : null;
    const pool = ["@arjun", "@priya", "@vicky", "@divya"];
    if (postObj && postObj.liked && !pool.includes(me)) pool.unshift(me);

    modal.innerHTML = `
      <div style="background:#1c1c1e; border-top-left-radius:18px; border-top-right-radius:18px; max-height:62vh; display:flex; flex-direction:column; overflow:hidden;">
        <div style="padding:12px 14px; border-bottom:1px solid #2c2c2e; text-align:center; position:relative;">
          <div style="width:36px; height:4px; background:#48484a; border-radius:4px; margin:0 auto 8px;"></div>
          <strong style="font-size:14.5px; color:#fff;">Likes</strong>
          <button id="closeLikesListBtn" style="position:absolute; right:14px; top:14px; background:transparent; border:none; color:#a8a8a8; font-size:16px; cursor:pointer;">✕</button>
        </div>
        <div style="flex:1; overflow-y:auto; padding:8px 14px 18px;">
          ${pool.map((h) => {
            const isMe = h === me;
            const isFol = following.includes(h);
            return `
              <div style="display:flex; align-items:center; justify-content:space-between; padding:9px 0;">
                <div style="display:flex; align-items:center; gap:10px;">
                  <div style="width:40px; height:40px; border-radius:50%; background:#262626; color:#fff; font-weight:700; display:flex; align-items:center; justify-content:center;">${h.replace("@", "")[0].toUpperCase()}</div>
                  <div>
                    <strong style="font-size:13.5px; color:#fff; display:block;">${h}</strong>
                    <span style="font-size:11.5px; color:#8e8e93;">ZYLOOP Member</span>
                  </div>
                </div>
                ${isMe ? "" : `<button onclick="if(typeof toggleFollowUser==='function') toggleFollowUser('${h}'); this.textContent='Following'; this.style.background='#262626';" style="background:${isFol ? "#262626" : "#0095f6"}; border:none; color:#fff; padding:6px 14px; border-radius:8px; font-size:12.5px; font-weight:600; cursor:pointer;">${isFol ? "Following" : "Follow"}</button>`}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
    modal.style.display = "flex";
    document.getElementById("closeLikesListBtn").onclick = () => { modal.style.display = "none"; };
  }

  // Add "Reply" button under each comment inside Comments Drawer
  function enhanceCommentsDrawerWithReplies() {
    const drawer = document.getElementById("zyloopIgCommentsDrawer");
    const listEl = document.getElementById("igDrawerCommentsList");
    const inp = document.getElementById("igDrawerCommentInput");
    if (!drawer || !listEl || !inp) return;

    const obs = new MutationObserver(() => {
      Array.from(listEl.children).forEach((row) => {
        if (row.dataset.replyBtnAdded) return;
        const userStrong = row.querySelector("strong");
        if (!userStrong) return;
        row.dataset.replyBtnAdded = "1";

        const targetUser = userStrong.textContent.trim();
        const bodyDiv = userStrong.parentElement;
        if (!bodyDiv) return;

        const metaRow = document.createElement("div");
        metaRow.style.cssText = "display:flex; gap:12px; margin-top:3px; font-size:11px; color:#8e8e93;";
        metaRow.innerHTML = `<span>Just now</span><button type="button" style="background:transparent; border:none; color:#8e8e93; font-weight:600; font-size:11px; padding:0; cursor:pointer;">Reply</button>`;
        metaRow.querySelector("button").onclick = () => {
          inp.value = `${targetUser} `;
          inp.focus();
        };
        bodyDiv.appendChild(metaRow);
      });
    });
    obs.observe(listEl, { childList: true });
  }

  // =========================================================================
  // 3) POST CONTROLS: HIDE LIKE COUNT & TURN OFF COMMENTING
  // =========================================================================
  function applyPostPrivacySettings() {
    if (typeof feed === "undefined" || !feed) return;
    const me = myHandle();

    feed.querySelectorAll(".post").forEach((card) => {
      const postId = card.dataset.postId;
      if (!postId) return;

      const likesHidden = getPref(`zyloopHideLikes_${postId}`, "false") === "true";
      const commentsOff = getPref(`zyloopNoComments_${postId}`, "false") === "true";

      const likedRow = card.querySelector(".ig-liked-by-row");
      if (likedRow) {
        likedRow.style.display = likesHidden ? "none" : "block";
        if (!likesHidden && !likedRow.dataset.likesModalBound) {
          likedRow.dataset.likesModalBound = "1";
          likedRow.style.cursor = "pointer";
          likedRow.onclick = () => openLikesListModal(postId);
        }
      }

      const cmtIcon = card.querySelector(".ig-svg-comment-btn");
      const viewAllRow = card.querySelector(".ig-view-all-cmts");
      if (cmtIcon) cmtIcon.style.display = commentsOff ? "none" : "inline-flex";
      if (viewAllRow) {
        if (commentsOff) {
          viewAllRow.textContent = "Comments are turned off.";
          viewAllRow.style.pointerEvents = "none";
        } else {
          viewAllRow.style.pointerEvents = "auto";
        }
      }

      // Inject toggles in ••• sheet for own posts
      const strongEl = card.querySelector(".post-header strong");
      const isMine = strongEl && strongEl.textContent.includes(me);
      const dotsBtn = card.querySelector(".ig-three-dots-btn");
      if (isMine && dotsBtn && !dotsBtn.dataset.privacyOptsHooked) {
        dotsBtn.dataset.privacyOptsHooked = "1";
        dotsBtn.addEventListener("click", () => {
          setTimeout(() => {
            const box = document.getElementById("igPostSheetActions");
            const sheet = document.getElementById("zyloopIgPostSheet");
            if (!box || box.querySelector(".ig-hide-likes-opt")) return;

            const curHide = getPref(`zyloopHideLikes_${postId}`, "false") === "true";
            const curNoCmt = getPref(`zyloopNoComments_${postId}`, "false") === "true";

            const hideLikesBtn = document.createElement("button");
            hideLikesBtn.className = "ig-hide-likes-opt";
            hideLikesBtn.textContent = curHide ? "❤️ Unhide like count" : "🤍 Hide like count";
            hideLikesBtn.style.cssText = "text-align:left; padding:11px 14px; border-radius:10px; border:none; background:#1c1c2b; color:#fff; font-size:14px; cursor:pointer;";
            hideLikesBtn.onclick = () => {
              if (sheet) sheet.classList.add("hidden");
              setPref(`zyloopHideLikes_${postId}`, curHide ? "false" : "true");
              applyPostPrivacySettings();
              pToast(curHide ? "Like count visible ❤️" : "Like count hidden");
            };

            const noCmtBtn = document.createElement("button");
            noCmtBtn.className = "ig-no-cmt-opt";
            noCmtBtn.textContent = curNoCmt ? "💬 Turn on commenting" : "🚫 Turn off commenting";
            noCmtBtn.style.cssText = "text-align:left; padding:11px 14px; border-radius:10px; border:none; background:#1c1c2b; color:#fff; font-size:14px; cursor:pointer;";
            noCmtBtn.onclick = () => {
              if (sheet) sheet.classList.add("hidden");
              setPref(`zyloopNoComments_${postId}`, curNoCmt ? "false" : "true");
              applyPostPrivacySettings();
              pToast(curNoCmt ? "Commenting turned on 💬" : "Commenting turned off 🚫");
            };

            box.insertBefore(noCmtBtn, box.firstChild);
            box.insertBefore(hideLikesBtn, box.firstChild);
          }, 25);
        });
      }
    });
  }

  // =========================================================================
  // 4) DM INBOX TABS (PRIMARY | GENERAL | REQUESTS) & VIEW-ONCE PHOTO (💣)
  // =========================================================================
  let dmInboxFilter = "primary";

  function setupDmInboxTabs() {
    if (typeof chatList === "undefined" || !chatList || !chatList.parentNode) return;
    if (document.getElementById("zyloopDmInboxTabs")) return;

    const tabs = document.createElement("div");
    tabs.id = "zyloopDmInboxTabs";
    tabs.style.cssText = "display:grid; grid-template-columns:1fr 1fr 1fr; border-bottom:1px solid #1f1f1f; margin-bottom:4px;";
    tabs.innerHTML = `
      <button data-dm-tab="primary" style="padding:10px 0; background:transparent; border:none; border-bottom:2px solid #fff; color:#fff; font-size:13px; font-weight:600; cursor:pointer;">Primary</button>
      <button data-dm-tab="general" style="padding:10px 0; background:transparent; border:none; border-bottom:2px solid transparent; color:#8e8e93; font-size:13px; font-weight:600; cursor:pointer;">General</button>
      <button data-dm-tab="requests" style="padding:10px 0; background:transparent; border:none; border-bottom:2px solid transparent; color:#0095f6; font-size:13px; font-weight:600; cursor:pointer;">Requests</button>
    `;
    chatList.parentNode.insertBefore(tabs, chatList);

    tabs.querySelectorAll("[data-dm-tab]").forEach((btn) => {
      btn.onclick = () => {
        dmInboxFilter = btn.getAttribute("data-dm-tab");
        tabs.querySelectorAll("[data-dm-tab]").forEach((b) => {
          b.style.borderBottomColor = "transparent";
          b.style.color = b.getAttribute("data-dm-tab") === "requests" ? "#0095f6" : "#8e8e93";
        });
        btn.style.borderBottomColor = "#fff";
        btn.style.color = "#fff";

        const me = myHandle();
        const following = JSON.parse(getPref(`zyloopFollowing_${me}`, '["@arjun","@priya"]'));
        Array.from(chatList.children).forEach((row) => {
          const handle = row.querySelector("h4")?.textContent.trim() || "";
          if (dmInboxFilter === "primary") {
            row.style.display = (following.includes(handle) || (typeof chats !== "undefined" && chats[handle]?.length > 0)) ? "" : "none";
          } else if (dmInboxFilter === "general") {
            row.style.display = !following.includes(handle) ? "" : "none";
          } else {
            row.style.display = (!following.includes(handle) && (!chats || !chats[handle] || chats[handle].length === 0)) ? "" : "none";
          }
        });
      };
    });
  }

  // View-Once Photo button in DM
  function setupDmViewOnceButton() {
    const photoLbl = document.getElementById("zyloopDmPhotoLabel");
    if (!photoLbl || !photoLbl.parentNode || document.getElementById("zyloopViewOnceLabel")) return;

    const voLbl = document.createElement("label");
    voLbl.id = "zyloopViewOnceLabel";
    voLbl.title = "Send View-Once Disappearing Photo";
    voLbl.style.cssText = "background:#1c1c28; border:1px solid #0095f6; color:#38bdf8; border-radius:50%; width:36px; height:36px; font-size:13px; font-weight:800; display:inline-flex; align-items:center; justify-content:center; cursor:pointer; flex-shrink:0;";
    voLbl.innerHTML = `1️⃣<input type="file" id="zyloopViewOnceFileInp" accept="image/*" style="display:none;">`;
    photoLbl.parentNode.insertBefore(voLbl, photoLbl.nextSibling);

    const voInp = document.getElementById("zyloopViewOnceFileInp");
    voInp.addEventListener("change", () => {
      const f = voInp.files[0];
      if (!f || typeof currentChatUser === "undefined" || !currentChatUser) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const payload = `[VIEW_ONCE]${ev.target.result}`;
        voInp.value = "";
        if (typeof chats !== "undefined") {
          if (!chats[currentChatUser]) chats[currentChatUser] = [];
          chats[currentChatUser].push({ from: "me", text: payload });
        }
        if (typeof renderChatMessages === "function") renderChatMessages();
        pToast("View-Once photo sent 💣");
      };
      reader.readAsDataURL(f);
    });
  }

  if (typeof renderChatMessages === "function") {
    const prevDmRenderFn = renderChatMessages;
    renderChatMessages = function () {
      prevDmRenderFn.apply(this, arguments);
      setupDmViewOnceButton();
      const box = document.getElementById("chatMessages") || document.querySelector(".chat-messages");
      if (!box) return;

      Array.from(box.children).forEach((bubble, idx) => {
        const raw = bubble.textContent || "";
        if (raw.includes("[VIEW_ONCE]")) {
          const src = raw.split("[VIEW_ONCE]")[1].trim();
          const openedKey = `zyloopVoOpened_${currentChatUser}_${idx}`;
          const isOpened = getPref(openedKey, "false") === "true";

          bubble.innerHTML = isOpened
            ? `<span style="font-size:12.5px; color:#a8a8a8; font-style:italic;">💣 Opened</span>`
            : `<span style="font-size:13px; font-weight:600; cursor:pointer;">1️⃣ View photo</span>`;

          if (!isOpened) {
            bubble.onclick = (e) => {
              e.stopPropagation();
              setPref(openedKey, "true");
              let viewer = document.getElementById("zyloopStoryViewer");
              if (!viewer) {
                viewer = document.createElement("div");
                viewer.id = "zyloopStoryViewer";
                viewer.style.cssText = "position:fixed; inset:0; background:#000; z-index:9999; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:16px;";
                document.body.appendChild(viewer);
              }
              viewer.innerHTML = `
                <div style="width:100%; max-width:400px; display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                  <span style="color:#38bdf8; font-size:12px; font-weight:700;">1️⃣ VIEW-ONCE PHOTO</span>
                  <button onclick="document.getElementById('zyloopStoryViewer').style.display='none'" style="background:#262626; border:none; color:#fff; width:30px; height:30px; border-radius:50%;">✕</button>
                </div>
                 <img src="${src}" style="max-width:100%; max-height:76vh; border-radius:14px; object-fit:contain;">
              `;
              viewer.style.display = "flex";
              renderChatMessages();
            };
          }
        }
      });
    };
  }

  // =========================================================================
  // 5) PROFILE INSTAGRAM QR CODE (NAMETAG) IN ☰ SETTINGS DRAWER
  // =========================================================================
  function openProfileQrModal() {
    let qrModal = document.getElementById("zyloopIgQrModal");
    if (!qrModal) {
      qrModal = document.createElement("div");
      qrModal.id = "zyloopIgQrModal";
      qrModal.style.cssText = "position:fixed; inset:0; z-index:9999; display:none; flex-direction:column; align-items:center; justify-content:center; padding:20px; transition:background 0.3s ease;";
      document.body.appendChild(qrModal);
    }

    const gradients = [
      "linear-gradient(135deg, #f59e0b 0%, #ec4899 50%, #8b5cf6 100%)",
      "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
      "linear-gradient(135deg, #10b981 0%, #059669 100%)",
      "linear-gradient(135deg, #18181b 0%, #09090b 100%)"
    ];
    let gradIdx = 0;
    const me = myHandle();
    const shareUrl = `${window.location.origin}${window.location.pathname}?user=${encodeURIComponent(me)}`;

    // Build deterministic QR matrix cells
    let cellsHtml = "";
    for (let r = 0; r < 11; r++) {
      for (let c = 0; c < 11; c++) {
        const isCorner = (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3);
        const hashBit = ((me.charCodeAt((r + c) % me.length) + r * 7 + c * 13) % 2) === 0;
        const filled = isCorner || hashBit;
        cellsHtml += `<div style="background:${filled ? "#111" : "transparent"}; border-radius:2px;"></div>`;
      }
    }

    qrModal.style.background = gradients[0];
    qrModal.innerHTML = `
      <button id="closeQrModalBtn" style="position:absolute; top:18px; left:18px; background:rgba(0,0,0,0.35); border:none; color:#fff; width:36px; height:36px; border-radius:50%; font-size:18px; cursor:pointer;">✕</button>
      <button id="cycleQrColorBtn" style="position:absolute; top:18px; right:18px; background:rgba(255,255,255,0.2); border:1px solid rgba(255,255,255,0.4); color:#fff; padding:6px 14px; border-radius:16px; font-size:12px; font-weight:700; cursor:pointer;">COLOR</button>

      <div style="background:#ffffff; border-radius:24px; padding:26px 24px 20px; width:260px; text-align:center; box-shadow:0 18px 45px rgba(0,0,0,0.45);">
        <div style="width:170px; height:170px; margin:0 auto 14px; display:grid; grid-template-columns:repeat(11,1fr); gap:3px; padding:8px; border:3px solid #111; border-radius:16px;">
          ${cellsHtml}
        </div>
        <div style="font-size:17px; font-weight:800; color:#111; letter-spacing:0.3px;">${me.toUpperCase()}</div>
        <div style="font-size:11px; color:#666; margin-top:3px;">ZYLOOP PROFILE QR</div>
      </div>

      <div style="display:flex; gap:10px; margin-top:22px; width:260px;">
        <button id="qrCopyLinkBtn" style="flex:1; padding:11px; border-radius:14px; border:none; background:rgba(0,0,0,0.45); color:#fff; font-size:13px; font-weight:600; cursor:pointer;">🔗 Copy link</button>
        <button id="qrShareProfileBtn" style="flex:1; padding:11px; border-radius:14px; border:none; background:rgba(0,0,0,0.45); color:#fff; font-size:13px; font-weight:600; cursor:pointer;">↗️ Share</button>
      </div>
    `;
    qrModal.style.display = "flex";

    document.getElementById("closeQrModalBtn").onclick = () => { qrModal.style.display = "none"; };
    document.getElementById("cycleQrColorBtn").onclick = () => {
      gradIdx = (gradIdx + 1) % gradients.length;
      qrModal.style.background = gradients[gradIdx];
    };
    document.getElementById("qrCopyLinkBtn").onclick = () => {
      if (navigator.clipboard) navigator.clipboard.writeText(shareUrl).catch(() => {});
      pToast("Profile link copied 🔗");
    };
    document.getElementById("qrShareProfileBtn").onclick = () => {
      if (navigator.share) navigator.share({ title: `${me} on ZYLOOP`, url: shareUrl }).catch(() => {});
      else pToast("Link ready: " + shareUrl);
    };
  }

  function injectQrMenuItemInSettings() {
    const sheet = document.getElementById("zyloopIgSettingsSheet");
    if (!sheet || sheet.querySelector(".ig-qr-menu-btn")) return;
    const listBox = sheet.querySelector("div[style*='flex-direction:column']");
    if (!listBox) return;

    const qrBtn = document.createElement("button");
    qrBtn.className = "ig-qr-menu-btn";
    qrBtn.textContent = "📱 QR Code";
    qrBtn.style.cssText = "text-align:left; padding:10px 12px; border-radius:10px; border:none; background:#1c1c2b; color:#fff; font-size:14px; cursor:pointer;";
    qrBtn.onclick = () => {
      sheet.classList.add("hidden");
      openProfileQrModal();
    };
    listBox.insertBefore(qrBtn, listBox.firstChild);
  }

  if (typeof renderFeed === "function") {
    const prevRender = renderFeed;
    renderFeed = function () {
      prevRender.apply(this, arguments);
      applyPostPrivacySettings();
      applyFeedModeFilter();
    };
  }

  if (typeof navBtns !== "undefined" && navBtns.messages) {
    navBtns.messages.addEventListener("click", () => setTimeout(setupDmInboxTabs, 100));
  }

  setTimeout(() => {
    setupTopLogoFeedDropdown();
    enhanceCommentsDrawerWithReplies();
    applyPostPrivacySettings();
    setupDmInboxTabs();
    injectQrMenuItemInSettings();
  }, 1900);
})();

// 18. INSTAGRAM FINAL 6 CORE & INTERACTIVE FEATURES:
// - Other Users' Full Profile Page (@username Tap)
// - Story Q&A Question Box ("Ask me a question") + Reply to Story
// - Your Activity (⏱️ Time Spent Chart & ❤️ Liked Posts History)
// - DM Pinned Chats (📌) & Custom Nicknames
// - Clickable Audio Page (🎵 Use Audio)
// - Post Drafts (Save Draft & Publish Later)

(function () {
  function sToast(msg) {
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

  function myUserHandle() {
    return (typeof currentUser !== "undefined" && currentUser) ? currentUser : "@jagadeesh";
  }

  function getData(k, def) {
    try {
      const v = typeof safeGet === "function" ? safeGet(k) : localStorage.getItem(k);
      return v !== null && v !== undefined ? v : def;
    } catch (e) {
      return def;
    }
  }

  function setData(k, v) {
    try {
      if (typeof safeSet === "function") safeSet(k, v);
      else localStorage.setItem(k, v);
    } catch (e) {}
  }

  // =========================================================================
  // 1) OTHER USERS' FULL INSTAGRAM PROFILE PAGE (@username TAP)
  // =========================================================================
  window.openUserProfileModal = function (rawHandle) {
    if (!rawHandle) return;
    const handle = rawHandle.trim().split(" ")[0];
    const me = myUserHandle();

    // If tapped own username, switch to Profile tab
    if (handle.toLowerCase() === me.toLowerCase()) {
      if (typeof navBtns !== "undefined" && navBtns.profile) navBtns.profile.click();
      return;
    }

    let modal = document.getElementById("zyloopOtherUserProfileModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "zyloopOtherUserProfileModal";
      modal.style.cssText = "position:fixed; inset:0; background:#000000; z-index:9998; overflow-y:auto; display:flex; flex-direction:column;";
      document.body.appendChild(modal);
    }

    const userObj = (typeof users !== "undefined" && Array.isArray(users))
      ? users.find((u) => u.handle.toLowerCase() === handle.toLowerCase())
      : null;

    const following = JSON.parse(getData(`zyloopFollowing_${me}`, '["@arjun","@priya"]'));
    const isFollowing = following.includes(handle);
    const userPosts = (typeof posts !== "undefined" && Array.isArray(posts))
      ? posts.filter((p) => p.user && p.user.toLowerCase() === handle.toLowerCase())
      : [];
    const mediaPosts = userPosts.filter((p) => p.image);

    modal.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; padding:12px 14px; border-bottom:1px solid #1a1a1a; position:sticky; top:0; background:#000; z-index:5;">
        <div style="display:flex; align-items:center; gap:12px;">
          <button id="closeOtherProfBtn" style="background:transparent; border:none; color:#fff; font-size:20px; cursor:pointer;">←</button>
          <strong style="font-size:16px; color:#fff;">${handle}</strong>
          <span style="font-size:13px;">☑️</span>
        </div>
        <button id="otherProfBlockBtn" style="background:transparent; border:none; color:#a8a8a8; font-size:15px; cursor:pointer;">•••</button>
      </div>

      <div style="display:flex; align-items:center; justify-content:space-between; padding:14px 16px 10px; gap:16px;">
        <div style="width:76px; height:76px; border-radius:50%; padding:2.5px; background:linear-gradient(45deg,#f59e0b,#ec4899,#a855f7); flex-shrink:0;">
          <div style="width:100%; height:100%; border-radius:50%; background:#141418; display:flex; align-items:center; justify-content:center; font-size:28px; font-weight:700; color:#fff; border:2px solid #000;">
            ${handle.replace("@", "")[0].toUpperCase()}
          </div>
        </div>
        <div style="flex:1; display:flex; justify-content:space-around; text-align:center;">
          <div>
            <div style="font-size:17px; font-weight:700; color:#fff;">${userPosts.length}</div>
            <div style="font-size:12px; color:#a8a8a8;">posts</div>
          </div>
          <div>
            <div style="font-size:17px; font-weight:700; color:#fff;">${142 + (handle.length * 7)}</div>
            <div style="font-size:12px; color:#a8a8a8;">followers</div>
          </div>
          <div>
            <div style="font-size:17px; font-weight:700; color:#fff;">${64 + handle.length}</div>
            <div style="font-size:12px; color:#a8a8a8;">following</div>
          </div>
        </div>
      </div>

      <div style="padding:0 16px 12px;">
        <div style="font-size:13.5px; font-weight:600; color:#fff;">${handle.replace("@", "").toUpperCase()}</div>
        <div style="font-size:13px; color:#d4d4d8; margin-top:2px;">${userObj?.bio || "Creator on ZYLOOP ✨"}</div>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; padding:0 14px 14px;">
        <button id="otherProfFollowBtn" style="padding:8px 0; border-radius:8px; border:none; background:${isFollowing ? "#262626" : "#0095f6"}; color:#fff; font-size:13.5px; font-weight:600; cursor:pointer;">
          ${isFollowing ? "Following" : "Follow"}
        </button>
        <button id="otherProfMsgBtn" style="padding:8px 0; border-radius:8px; border:none; background:#262626; color:#fff; font-size:13.5px; font-weight:600; cursor:pointer;">
          Message
        </button>
      </div>

      <div style="border-top:1px solid #1f1f1f; padding:10px 0; text-align:center; font-size:12px; font-weight:600; color:#fff; letter-spacing:1px;">
        ⊞ POSTS (${mediaPosts.length})
      </div>

      ${mediaPosts.length === 0
        ? `<div style="text-align:center; padding:42px 16px; color:#737373; font-size:13px;">No photos posted by ${handle} yet.</div>`
        : `<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:2px;">
            ${mediaPosts.map((p) => `<img src="${p.image}" style="width:100%; aspect-ratio:1/1; object-fit:cover; display:block;">`).join("")}
          </div>`
      }
    `;

    modal.style.display = "flex";
    document.getElementById("closeOtherProfBtn").onclick = () => { modal.style.display = "none"; };

    const folBtn = document.getElementById("otherProfFollowBtn");
    folBtn.onclick = () => {
      if (typeof toggleFollowUser === "function") toggleFollowUser(handle);
      const nowFol = folBtn.textContent.trim() !== "Following";
      folBtn.textContent = nowFol ? "Following" : "Follow";
      folBtn.style.background = nowFol ? "#262626" : "#0095f6";
    };

    document.getElementById("otherProfMsgBtn").onclick = () => {
      modal.style.display = "none";
      if (typeof openChatRoom === "function") openChatRoom(handle);
    };

    document.getElementById("otherProfBlockBtn").onclick = () => {
      if (confirm(`Block ${handle}?`)) {
        const blk = JSON.parse(getData(`zyloopBlocked_${me}`, "[]"));
        if (!blk.includes(handle)) blk.push(handle);
        setData(`zyloopBlocked_${me}`, JSON.stringify(blk));
        modal.style.display = "none";
        if (typeof renderFeed === "function") renderFeed();
        sToast(`Blocked ${handle} 🚫`);
      }
    };
  };

  function makeUsernamesClickable() {
    if (typeof feed === "undefined" || !feed) return;
    feed.querySelectorAll(".post-header strong").forEach((el) => {
      if (el.dataset.profLinkBound) return;
      el.dataset.profLinkBound = "1";
      el.style.cursor = "pointer";
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const firstHandle = el.textContent.trim().split(" ")[0];
        if (firstHandle.startsWith("@")) window.openUserProfileModal(firstHandle);
      });
    });
  }

  // =========================================================================
  // 2) STORY Q&A QUESTION BOX ("ASK ME A QUESTION") + SHARE ANSWER TO STORY
  // =========================================================================
  let pendingStoryQaPrompt = "";

  // Hook into Story Studio to add "❓ Q&A" sticker button
  const studioObserver = new MutationObserver(() => {
    const studio = document.getElementById("zyloopStoryStudioModal");
    if (!studio || studio.style.display === "none") return;
    const musicBtn = document.getElementById("addStoryMusicBtn");
    if (musicBtn && musicBtn.parentNode && !document.getElementById("addStoryQaStickerBtn")) {
      const qaBtn = document.createElement("button");
      qaBtn.id = "addStoryQaStickerBtn";
      qaBtn.textContent = "❓ Q&A";
      qaBtn.style.cssText = "background:#1c1c1e; border:1px solid #363636; color:#fff; padding:6px 12px; border-radius:16px; font-size:12px; font-weight:600; cursor:pointer;";
      musicBtn.parentNode.appendChild(qaBtn);

      qaBtn.onclick = () => {
        const q = prompt("Question sticker text:", pendingStoryQaPrompt || "Ask me anything! 💬");
        if (q === null) return;
        pendingStoryQaPrompt = q.trim();
        qaBtn.style.borderColor = pendingStoryQaPrompt ? "#0095f6" : "#363636";
        sToast(pendingStoryQaPrompt ? "Q&A Sticker added ❓" : "Q&A Sticker removed");
      };

      const pubBtn = document.getElementById("publishEditedStoryBtn");
      if (pubBtn && !pubBtn.dataset.qaPubHooked) {
        pubBtn.dataset.qaPubHooked = "1";
        pubBtn.addEventListener("click", () => {
          setTimeout(() => {
            if (!pendingStoryQaPrompt) return;
            const list = JSON.parse(getData("zyloopStories", "[]"));
            if (list.length > 0) {
              list[0].qaQuestion = pendingStoryQaPrompt;
              setData("zyloopStories", JSON.stringify(list));
              if (typeof db !== "undefined" && db) {
                db.collection("zyloop_stories").doc(String(list[0].id)).set({ qaQuestion: pendingStoryQaPrompt }, { merge: true }).catch(() => {});
              }
            }
            pendingStoryQaPrompt = "";
          }, 120);
        });
      }
    }
  });
  studioObserver.observe(document.body, { childList: true, subtree: true });

  // Render interactive Q&A box inside Story Viewer
  if (typeof window.openZyloopStory === "function") {
    const prevOpenStory = window.openZyloopStory;
    window.openZyloopStory = function (storyId) {
      prevOpenStory.apply(this, arguments);
      const viewer = document.getElementById("zyloopStoryViewer");
      if (!viewer) return;

      const oldQa = document.getElementById("igStoryQaCard");
      if (oldQa) oldQa.remove();

      const allStories = JSON.parse(getData("zyloopStories", "[]"));
      const story = allStories.find((s) => String(s.id) === String(storyId));
      if (!story || !story.qaQuestion) return;

      const isMine = story.user === myUserHandle();
      const ansKey = `zyloopStoryQaAns_${storyId}`;
      const answers = JSON.parse(getData(ansKey, "[]"));

      const qaCard = document.createElement("div");
      qaCard.id = "igStoryQaCard";
      qaCard.style.cssText = "width:88%; max-width:340px; background:#ffffff; color:#111; border-radius:16px; padding:12px 14px; margin-top:10px; box-shadow:0 8px 25px rgba(0,0,0,0.6); text-align:center;";

      if (isMine) {
        qaCard.innerHTML = `
          <div style="font-size:12px; font-weight:700; color:#666; margin-bottom:6px;">❓ ${story.qaQuestion}</div>
          <div style="font-size:13px; font-weight:700; color:#111; margin-bottom:8px;">${answers.length} Response${answers.length === 1 ? "" : "s"}</div>
          ${answers.slice(0, 3).map((a, i) => `
            <div style="background:#f3f4f6; border-radius:10px; padding:7px 10px; margin-bottom:6px; font-size:12px; display:flex; justify-content:space-between; align-items:center;">
              <span><strong>${a.from}:</strong> ${a.text}</span>
              <button data-share-qa="${i}" style="background:#0095f6; border:none; color:#fff; padding:4px 8px; border-radius:8px; font-size:11px; font-weight:600; cursor:pointer;">Reply</button>
            </div>
          `).join("")}
        `;
        qaCard.querySelectorAll("[data-share-qa]").forEach((b) => {
          b.onclick = () => {
            const item = answers[Number(b.getAttribute("data-share-qa"))];
            const replyTxt = prompt(`Reply to ${item.from}'s question ("${item.text}"):`);
            if (!replyTxt) return;
            const c = document.createElement("canvas");
            c.width = 540;
            c.height = 540;
            const ctx = c.getContext("2d");
            const g = ctx.createLinearGradient(0, 0, 540, 540);
            g.addColorStop(0, "#111827");
            g.addColorStop(1, "#7e22ce");
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, 540, 540);
            ctx.fillStyle = "#fff";
            ctx.fillRect(60, 140, 420, 110);
            ctx.fillStyle = "#111";
            ctx.font = "bold 20px sans-serif";
            ctx.fillText(`Q: ${item.text.slice(0, 32)}`, 80, 200);
            ctx.fillStyle = "#fff";
            ctx.font = "bold 24px sans-serif";
            ctx.fillText(replyTxt.slice(0, 34), 60, 320);

            const newSt = { id: String(Date.now()), user: myUserHandle(), image: c.toDataURL("image/jpeg", 0.85), createdAt: Date.now() };
            const list = JSON.parse(getData("zyloopStories", "[]"));
            list.unshift(newSt);
            setData("zyloopStories", JSON.stringify(list));
            if (typeof window.closeZyloopStory === "function") window.closeZyloopStory();
            if (typeof renderFeed === "function") renderFeed();
            sToast("Q&A Answer shared to Loop! ✨");
          };
        });
      } else {
        qaCard.innerHTML = `
          <div style="font-size:13.5px; font-weight:700; color:#111; margin-bottom:8px;">${story.qaQuestion}</div>
          <div style="display:flex; gap:6px;">
            <input id="igStoryQaInput" type="text" placeholder="Type something..." style="flex:1; background:#f3f4f6; border:none; border-radius:10px; padding:8px 10px; color:#111; font-size:16px; outline:none;">
            <button id="igStoryQaSendBtn" style="background:#0095f6; border:none; color:#fff; padding:0 12px; border-radius:10px; font-weight:700; font-size:12px; cursor:pointer;">Send</button>
          </div>
        `;
        setTimeout(() => {
          const sBtn = document.getElementById("igStoryQaSendBtn");
          const qInp = document.getElementById("igStoryQaInput");
          if (sBtn && qInp) {
            sBtn.onclick = () => {
              if (!qInp.value.trim()) return;
              answers.unshift({ from: myUserHandle(), text: qInp.value.trim() });
              setData(ansKey, JSON.stringify(answers));
              qInp.value = "";
              sToast("Response sent! ❓");
            };
          }
        }, 20);
      }
      viewer.appendChild(qaCard);
    };
  }

  // =========================================================================
  // 3) YOUR ACTIVITY (⏱️ TIME SPENT & ❤️ LIKED POSTS HISTORY)
  // =========================================================================
  const todayKey = `zyloopMins_${new Date().toISOString().slice(0, 10)}`;
  setInterval(() => {
    if (document.visibilityState === "visible") {
      const cur = Number(getData(todayKey, "12"));
      setData(todayKey, String(cur + 1));
    }
  }, 60000);

  function openYourActivityModal() {
    let modal = document.getElementById("zyloopYourActivityModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "zyloopYourActivityModal";
      modal.style.cssText = "position:fixed; inset:0; background:#000000; z-index:9998; display:flex; flex-direction:column; overflow-y:auto;";
      document.body.appendChild(modal);
    }

    const todayMins = Number(getData(todayKey, "14"));
    const weekBars = [18, 26, 15, 34, 22, 29, todayMins];
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"];
    const maxVal = Math.max(...weekBars, 35);
    const likedPosts = (typeof posts !== "undefined" && Array.isArray(posts))
      ? posts.filter((p) => p.liked && p.image)
      : [];

    modal.innerHTML = `
      <div style="display:flex; align-items:center; gap:12px; padding:12px 14px; border-bottom:1px solid #1f1f1f;">
        <button id="closeActivityModalBtn" style="background:transparent; border:none; color:#fff; font-size:20px; cursor:pointer;">←</button>
        <strong style="font-size:16px; color:#fff;">Your activity</strong>
      </div>

      <div style="padding:18px 16px; border-bottom:1px solid #1a1a1a; text-align:center;">
        <div style="font-size:12px; color:#8e8e93;">Daily average</div>
        <div style="font-size:28px; font-weight:800; color:#0095f6; margin:4px 0;">${todayMins}m</div>
        <div style="font-size:12px; color:#a8a8a8; margin-bottom:18px;">Time spent on ZYLOOP this week</div>

        <div style="display:flex; align-items:flex-end; justify-content:space-around; height:110px; padding:0 8px;">
          ${weekBars.map((val, i) => `
            <div style="display:flex; flex-direction:column; align-items:center; gap:6px; width:32px;">
              <div style="width:16px; height:${Math.max(14, Math.round((val / maxVal) * 85))}px; background:${i === 6 ? "#0095f6" : "#2c2c2e"}; border-radius:6px;"></div>
              <span style="font-size:10.5px; color:${i === 6 ? "#fff" : "#8e8e93"};">${days[i]}</span>
            </div>
          `).join("")}
        </div>
      </div>

      <div style="padding:14px 16px 8px;">
        <strong style="font-size:14px; color:#fff;">❤️ Liked Posts (${likedPosts.length})</strong>
      </div>

      ${likedPosts.length === 0
        ? `<p style="text-align:center; color:#737373; font-size:13px; padding:24px;">Posts you like will appear here.</p>`
        : `<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:2px;">
            ${likedPosts.map((p) => `<img src="${p.image}" style="width:100%; aspect-ratio:1/1; object-fit:cover; display:block;">`).join("")}
          </div>`
      }
    `;

    modal.style.display = "flex";
    document.getElementById("closeActivityModalBtn").onclick = () => { modal.style.display = "none"; };
  }

  function injectActivityInSettings() {
    const sheet = document.getElementById("zyloopIgSettingsSheet");
    if (!sheet || sheet.querySelector(".ig-activity-menu-btn")) return;
    const listBox = sheet.querySelector("div[style*='flex-direction:column']");
    if (!listBox) return;

    const actBtn = document.createElement("button");
    actBtn.className = "ig-activity-menu-btn";
    actBtn.textContent = "⏱️ Your activity";
    actBtn.style.cssText = "text-align:left; padding:10px 12px; border-radius:10px; border:none; background:#1c1c2b; color:#fff; font-size:14px; cursor:pointer;";
    actBtn.onclick = () => {
      sheet.classList.add("hidden");
      openYourActivityModal();
    };
    listBox.insertBefore(actBtn, listBox.firstChild);
  }

  // =========================================================================
  // 4) DM PINNED CHATS (📌) & CUSTOM NICKNAMES
  // =========================================================================
  function enhanceDmPinAndNicknames() {
    if (typeof chatList !== "undefined" && chatList) {
      const me = myUserHandle();
      const pinned = JSON.parse(getData(`zyloopPinnedDms_${me}`, "[]"));
      const rows = Array.from(chatList.children);

      // Reorder pinned rows to top & apply nicknames
      rows.sort((a, b) => {
        const ha = a.querySelector("h4")?.dataset.origHandle || a.querySelector("h4")?.textContent.trim() || "";
        const hb = b.querySelector("h4")?.dataset.origHandle || b.querySelector("h4")?.textContent.trim() || "";
        return (pinned.includes(hb) ? 1 : 0) - (pinned.includes(ha) ? 1 : 0);
      }).forEach((row) => {
        chatList.appendChild(row);
        const h4 = row.querySelector("h4");
        if (!h4) return;
        if (!h4.dataset.origHandle) h4.dataset.origHandle = h4.textContent.trim();
        const handle = h4.dataset.origHandle;
        const nick = getData(`zyloopNick_${me}_${handle}`, "");
        const isPin = pinned.includes(handle);
        h4.textContent = `${isPin ? "📌 " : ""}${nick ? `${nick} (${handle})` : handle}`;

        if (!row.querySelector(".dm-pin-toggle")) {
          const pinBtn = document.createElement("button");
          pinBtn.className = "dm-pin-toggle";
          pinBtn.textContent = isPin ? "📌" : "📍";
          pinBtn.title = "Pin / Unpin Chat";
          pinBtn.style.cssText = "background:transparent; border:none; font-size:14px; cursor:pointer; padding:4px 8px; opacity:0.85;";
          pinBtn.onclick = (e) => {
            e.stopPropagation();
            let list = JSON.parse(getData(`zyloopPinnedDms_${me}`, "[]"));
            if (list.includes(handle)) {
              list = list.filter((x) => x !== handle);
              sToast(`Unpinned ${handle}`);
            } else {
              list.unshift(handle);
              sToast(`Pinned ${handle} 📌`);
            }
            setData(`zyloopPinnedDms_${me}`, JSON.stringify(list));
            enhanceDmPinAndNicknames();
          };
          row.appendChild(pinBtn);
        }
      });
    }

    // Tap active chat name to set custom nickname
    const activeNameEl = document.getElementById("activeChatName");
    if (activeNameEl && !activeNameEl.dataset.nickBound) {
      activeNameEl.dataset.nickBound = "1";
      activeNameEl.style.cursor = "pointer";
      activeNameEl.title = "Tap to set nickname";
      activeNameEl.onclick = () => {
        if (typeof currentChatUser === "undefined" || !currentChatUser) return;
        const me = myUserHandle();
        const curNick = getData(`zyloopNick_${me}_${currentChatUser}`, "");
        const nextNick = prompt(`Set nickname for ${currentChatUser} (leave empty to reset):`, curNick);
        if (nextNick === null) return;
        setData(`zyloopNick_${me}_${currentChatUser}`, nextNick.trim());
        activeNameEl.textContent = nextNick.trim() || currentChatUser;
        sToast(nextNick.trim() ? `Nickname set: ${nextNick.trim()}` : "Nickname cleared");
      };
    }
  }

  // =========================================================================
  // 5) CLICKABLE AUDIO PAGE (🎵 USE AUDIO)
  // =========================================================================
  function openAudioTrackPage(audioTitle) {
    let modal = document.getElementById("zyloopAudioPageModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "zyloopAudioPageModal";
      modal.style.cssText = "position:fixed; inset:0; background:#000000; z-index:9998; display:flex; flex-direction:column; overflow-y:auto;";
      document.body.appendChild(modal);
    }

    const mediaPosts = (typeof posts !== "undefined" && Array.isArray(posts))
      ? posts.filter((p) => p.image)
      : [];

    modal.innerHTML = `
      <div style="display:flex; align-items:center; gap:12px; padding:12px 14px; border-bottom:1px solid #1f1f1f;">
        <button id="closeAudioPageBtn" style="background:transparent; border:none; color:#fff; font-size:20px; cursor:pointer;">←</button>
        <strong style="font-size:16px; color:#fff;">Audio</strong>
      </div>

      <div style="display:flex; gap:14px; align-items:center; padding:18px 16px;">
        <div style="width:74px; height:74px; border-radius:14px; background:linear-gradient(135deg,#ec4899,#8b5cf6); display:flex; align-items:center; justify-content:center; font-size:32px; flex-shrink:0;">🎵</div>
        <div>
          <strong style="font-size:16px; color:#fff; display:block;">${audioTitle}</strong>
          <span style="font-size:12.5px; color:#8e8e93; display:block; margin-top:4px;">${mediaPosts.length} reels & posts</span>
        </div>
      </div>

      <div style="padding:0 16px 16px;">
        <button id="useThisAudioBtn" style="width:100%; padding:11px; border-radius:10px; border:none; background:#0095f6; color:#fff; font-size:14px; font-weight:700; cursor:pointer;">Use audio</button>
      </div>

      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:2px;">
        ${mediaPosts.map((p) => `<img src="${p.image}" style="width:100%; aspect-ratio:9/14; object-fit:cover; display:block;">`).join("")}
      </div>
    `;

    modal.style.display = "flex";
    document.getElementById("closeAudioPageBtn").onclick = () => { modal.style.display = "none"; };
    document.getElementById("useThisAudioBtn").onclick = () => {
      modal.style.display = "none";
      const audioInp = document.getElementById("zyloopPostAudioInput");
      if (audioInp) audioInp.value = audioTitle;
      const plusBtn = Array.from(document.querySelectorAll("button")).find((b) => b.textContent.trim() === "+" || b.dataset.igNavSvg === "1");
      if (plusBtn) plusBtn.click();
      sToast(`Audio selected: ${audioTitle} 🎵`);
    };
  }

  function bindAudioPillClicks() {
    if (typeof feed === "undefined" || !feed) return;
    feed.querySelectorAll(".zyloop-audio-pill").forEach((pill) => {
      if (pill.dataset.audioPageBound) return;
      pill.dataset.audioPageBound = "1";
      pill.style.cursor = "pointer";
      pill.onclick = (e) => {
        e.stopPropagation();
        const title = pill.textContent.replace("🎵", "").trim() || "Original Audio";
        openAudioTrackPage(title);
      };
    });
  }

  // =========================================================================
  // 6) POST DRAFTS (SAVE DRAFT & PUBLISH LATER)
  // =========================================================================
  function setupPostDraftsSystem() {
    const anchor = document.getElementById("zyloopCarouselTriggerBtn")?.parentNode;
    if (!anchor || document.getElementById("zyloopDraftsActionRow")) return;

    const me = myUserHandle();
    const draftKey = `zyloopPostDrafts_${me}`;
    const getDrafts = () => JSON.parse(getData(draftKey, "[]"));

    const row = document.createElement("div");
    row.id = "zyloopDraftsActionRow";
    row.style.cssText = "display:flex; gap:8px; margin-top:8px;";
    row.innerHTML = `
      <button type="button" id="saveZyloopDraftBtn" style="flex:1; padding:8px; border-radius:10px; border:1px solid #363636; background:#141416; color:#fff; font-size:12px; font-weight:600; cursor:pointer;">📝 Save Draft</button>
      <button type="button" id="viewZyloopDraftsBtn" style="flex:1; padding:8px; border-radius:10px; border:1px solid #363636; background:#141416; color:#a8a8a8; font-size:12px; font-weight:600; cursor:pointer;">📂 Drafts (${getDrafts().length})</button>
    `;
    anchor.appendChild(row);

    document.getElementById("saveZyloopDraftBtn").onclick = () => {
      const capInp = Array.from(document.querySelectorAll("textarea, input[type='text']")).find(
        (el) => (el.placeholder || "").toLowerCase().includes("caption") || (el.placeholder || "").toLowerCase().includes("mind")
      );
      const text = capInp ? capInp.value.trim() : "";
      if (!text) {
        sToast("Write a caption first to save as draft!");
        return;
      }
      const list = getDrafts();
      list.unshift({ id: Date.now(), caption: text, savedAt: Date.now() });
      setData(draftKey, JSON.stringify(list));
      if (capInp) capInp.value = "";
      document.getElementById("viewZyloopDraftsBtn").textContent = `📂 Drafts (${list.length})`;
      sToast("Saved to Drafts 📝");
    };

    document.getElementById("viewZyloopDraftsBtn").onclick = () => {
      const list = getDrafts();
      if (list.length === 0) {
        sToast("No saved drafts yet 📂");
        return;
      }
      const pick = list[0];
      if (confirm(`Publish latest draft?\n\n"${pick.caption}"`)) {
        const newPost = {
          id: Date.now(),
          user: me,
          image: "",
          caption: pick.caption,
          likes: 1,
          liked: false,
          comments: []
        };
        if (typeof posts !== "undefined" && Array.isArray(posts)) {
          posts.unshift(newPost);
          setData("zyloopPosts", JSON.stringify(posts));
        }
        if (typeof db !== "undefined" && db) {
          db.collection("posts").doc(String(newPost.id)).set(newPost).catch(() => {});
        }
        list.shift();
        setData(draftKey, JSON.stringify(list));
        document.getElementById("viewZyloopDraftsBtn").textContent = `📂 Drafts (${list.length})`;
        if (typeof renderFeed === "function") renderFeed();
        sToast("Draft published! 🚀");
      }
    };
  }

  if (typeof renderFeed === "function") {
    const prevFeedFn = renderFeed;
    renderFeed = function () {
      prevFeedFn.apply(this, arguments);
      makeUsernamesClickable();
      bindAudioPillClicks();
    };
  }

  if (typeof navBtns !== "undefined" && navBtns.messages) {
    navBtns.messages.addEventListener("click", () => setTimeout(enhanceDmPinAndNicknames, 110));
  }

  setTimeout(() => {
    makeUsernamesClickable();
    injectActivityInSettings();
    enhanceDmPinAndNicknames();
    bindAudioPillClicks();
    setupPostDraftsSystem();
  }, 2100);
})();
