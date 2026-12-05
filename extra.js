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
      
