const firebaseConfig = {
  apiKey: "AIzaSyBHrgjY-eXYv59d8V_S8YX5JdWCu0X0dTM",
  authDomain: "zyloop-app.firebaseapp.com",
  projectId: "zyloop-app",
  storageBucket: "zyloop-app.firebasestorage.app",
  messagingSenderId: "26474166194",
  appId: "1:26474166194:web:72eb0c2ca9f24e4b7cd6ab",
  measurementId: "G-FFK24SYNBM"
};

let db = null;
try {
  if (typeof firebase !== "undefined" && firebaseConfig.apiKey !== "YOUR_API_KEY") {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
  }
} catch (e) {
  console.log("Firebase init:", e);
}

// 2. LOGIN & SIGNUP LOGIC
let currentUser = "@jagadeesh";
let isSignupMode = false;
let memoryAccounts = {};

const authScreen = document.getElementById("authScreen");
const authUsername = document.getElementById("authUsername");
const authPassword = document.getElementById("authPassword");
const authSubmitBtn = document.getElementById("authSubmitBtn");
const authToggleBtn = document.getElementById("authToggleBtn");
const authSwitchText = document.getElementById("authSwitchText");
const authSubtitle = document.getElementById("authSubtitle");
const logoutBtn = document.getElementById("logoutBtn");

const authErrorMsg = document.createElement("p");
authErrorMsg.style.cssText = "color:#ff5c8a; font-size:12px; text-align:center; min-height:16px;";
if (authSubmitBtn && authSubmitBtn.parentNode) {
  authSubmitBtn.parentNode.insertBefore(authErrorMsg, authSubmitBtn);
}

function safeGet(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}
function safeSet(key, val) {
  try { localStorage.setItem(key, val); } catch (e) {}
}
function safeRemove(key) {
  try { localStorage.removeItem(key); } catch (e) {}
}

function applyUserSession(handle) {
  currentUser = handle;
  if (authScreen) authScreen.classList.add("hidden");
  const profileNameEl = document.querySelector(".profile-info h2");
  const profileAvatarEl = document.querySelector(".profile-avatar");
  if (profileNameEl) profileNameEl.textContent = handle;
  if (profileAvatarEl) profileAvatarEl.textContent = handle.replace("@", "")[0].toUpperCase();
  if (typeof renderFeed === "function") renderFeed();
}

if (authToggleBtn) {
  authToggleBtn.addEventListener("click", () => {
    isSignupMode = !isSignupMode;
    authErrorMsg.textContent = "";
    authSubmitBtn.textContent = isSignupMode ? "Create Account" : "Log In";
    authSubtitle.textContent = isSignupMode
      ? "Create your ZYLOOP account"
      : "Sign in to continue your loop";
    authSwitchText.textContent = isSignupMode
      ? "Already have an account?"
      : "New to ZYLOOP?";
    authToggleBtn.textContent = isSignupMode ? "Log In" : "Sign Up";
  });
}

if (authSubmitBtn) {
  authSubmitBtn.addEventListener("click", () => {
    authErrorMsg.textContent = "";
    const rawUser = (authUsername.value || "").trim().toLowerCase().replace(/\s+/g, "");
    const pass = (authPassword.value || "").trim();

    if (!rawUser) {
      authErrorMsg.textContent = "Username type pannunga!";
      return;
    }
    if (pass.length < 4) {
      authErrorMsg.textContent = "Password kammiyaa 4 letters/numbers podunga!";
      return;
    }

    const handle = rawUser.startsWith("@") ? rawUser : `@${rawUser}`;
    let accounts = memoryAccounts;
    try {
      accounts = JSON.parse(safeGet("zyloopAccounts") || "{}");
    } catch (e) {}

    if (isSignupMode && accounts[handle]) {
      authErrorMsg.textContent = "Indha username already irukku! Vera name podunga.";
      return;
    }

    if (!isSignupMode && accounts[handle] && accounts[handle] !== pass) {
      authErrorMsg.textContent = "Password thappu! Thirumba try pannunga.";
      return;
    }

    accounts[handle] = pass;
    memoryAccounts = accounts;
    safeSet("zyloopAccounts", JSON.stringify(accounts));
    safeSet("zyloopUser", handle);
    applyUserSession(handle);

    authUsername.value = "";
    authPassword.value = "";
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    safeRemove("zyloopUser");
    if (authScreen) authScreen.classList.remove("hidden");
    switchView("home");
  });
}

// 3. APP VIEWS & ELEMENTS
const views = {
  home: document.getElementById("homeView"),
  search: document.getElementById("searchView"),
  reels: document.getElementById("reelsView"),
  messages: document.getElementById("messagesView"),
  profile: document.getElementById("profileView")
};

const navBtns = {
  home: document.getElementById("navHome"),
  search: document.getElementById("navSearch"),
  reels: document.getElementById("navReels"),
  profile: document.getElementById("navProfile")
};

const feed = document.getElementById("feed");
const profileGrid = document.getElementById("profileGrid");
const postCount = document.getElementById("postCount");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const exploreGrid = document.getElementById("exploreGrid");
const reelsContainer = document.getElementById("reelsContainer");

const openMessagesBtn = document.getElementById("openMessagesBtn");
const backFromMsgBtn = document.getElementById("backFromMsgBtn");
const backToChatsBtn = document.getElementById("backToChatsBtn");
const chatListScreen = document.getElementById("chatListScreen");
const chatRoomScreen = document.getElementById("chatRoomScreen");
const chatList = document.getElementById("chatList");
const chatMessages = document.getElementById("chatMessages");
const activeChatName = document.getElementById("activeChatName");
const activeChatAvatar = document.getElementById("activeChatAvatar");
const chatTextInput = document.getElementById("chatTextInput");
const sendChatBtn = document.getElementById("sendChatBtn");

const uploadModal = document.getElementById("uploadModal");
const navAdd = document.getElementById("navAdd");
const closeModalBtn = document.getElementById("closeModalBtn");
const typePostBtn = document.getElementById("typePostBtn");
const typeReelBtn = document.getElementById("typeReelBtn");
const mediaInput = document.getElementById("mediaInput");
const captionInput = document.getElementById("captionInput");
const shareBtn = document.getElementById("shareBtn");

let uploadMode = "post";
let currentChatUser = null;

// Sample Data
const users = [
  { handle: "@jagadeesh", bio: "Creator of ZYLOOP 🚀" },
  { handle: "@arjun", bio: "Gamer & Editor 🎮" },
  { handle: "@priya", bio: "Travel & Photography 📸" },
  { handle: "@vicky", bio: "Music lover 🎧" },
  { handle: "@divya", bio: "UI Designer ✨" }
];

const posts = [
  {
    id: 1,
    user: "@jagadeesh",
    image: "https://picsum.photos/500/420?random=11",
    caption: "Welcome to ZYLOOP! First official post.",
    likes: 24,
    liked: false,
    comments: ["Mass design bro!"]
  },
  {
    id: 2,
    user: "@arjun",
    image: "https://picsum.photos/500/420?random=12",
    caption: "Evening vibes in Chennai 🌇",
    likes: 41,
    liked: false,
    comments: []
  }
];

const reels = [
  {
    id: 101,
    user: "@jagadeesh",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    caption: "ZYLOOP Reels is live! 🔥",
    likes: 120,
    liked: false
  },
  {
    id: 102,
    user: "@priya",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4",
    caption: "Weekend mood ✨ #zyloop",
    likes: 85,
    liked: false
  }
];

const chats = {
  "@arjun": [
    { from: "them", text: "Bro ZYLOOP app super-aa irukku!" },
    { from: "me", text: "Thanks macha! Reels & Chat ippo add panniten." }
  ],
  "@priya": [
    { from: "them", text: "Hey! New logo neon look vera level 🔥" }
  ],
  "@vicky": [
    { from: "them", text: "Naanum ZYLOOP join panniten!" }
  ]
};

// Switch Views
function switchView(name) {
  Object.keys(views).forEach((key) => {
    if (views[key]) views[key].classList.toggle("hidden", key !== name);
  });
  Object.keys(navBtns).forEach((key) => {
    if (navBtns[key]) navBtns[key].classList.toggle("active", key === name);
  });
  if (name === "messages") {
    if (chatListScreen) chatListScreen.classList.remove("hidden");
    if (chatRoomScreen) chatRoomScreen.classList.add("hidden");
    renderChatList();
  }
}

if (navBtns.home) navBtns.home.addEventListener("click", () => switchView("home"));
if (navBtns.search) navBtns.search.addEventListener("click", () => { switchView("search"); renderExplore(); });
if (navBtns.reels) navBtns.reels.addEventListener("click", () => { switchView("reels"); renderReels(); });
if (navBtns.profile) navBtns.profile.addEventListener("click", () => switchView("profile"));
if (openMessagesBtn) openMessagesBtn.addEventListener("click", () => switchView("messages"));
if (backFromMsgBtn) backFromMsgBtn.addEventListener("click", () => switchView("home"));

// Compress Image Helper
function compressImage(file, callback) {
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const maxWidth = 600;
      const scale = Math.min(1, maxWidth / img.width);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      callback(canvas.toDataURL("image/jpeg", 0.65));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// Render Feed & Profile
function renderFeed() {
  if (!feed) return;
  feed.innerHTML = "";
  if (profileGrid) profileGrid.innerHTML = "";

  posts.forEach((post) => {
    const card = document.createElement("article");
    card.className = "post";
    card.innerHTML = `
      <div class="post-header">
        <div class="mini-avatar">${post.user.replace("@", "")[0].toUpperCase()}</div>
        <span>${post.user}</span>
      </div>
      <img src="${post.image}" class="post-img" alt="Post">
      <div class="post-actions">
        <button class="action-btn ${post.liked ? "liked" : ""}" onclick="toggleLike(${post.id})">
          ${post.liked ? "♥" : "♡"} ${post.likes}
        </button>
        <span class="action-btn">💬 ${post.comments.length}</span>
      </div>
      <p class="caption"><strong>${post.user}</strong> ${post.caption}</p>
      <div class="comments-list">
        ${post.comments.map((c) => `<p>• ${c}</p>`).join("")}
      </div>
      <div class="comment-box">
        <input type="text" id="comment-${post.id}" placeholder="Add a comment...">
        <button onclick="addComment(${post.id})">Post</button>
      </div>
    `;
    feed.appendChild(card);

    if (post.user === currentUser && profileGrid) {
      const img = document.createElement("img");
      img.src = post.image;
      profileGrid.appendChild(img);
    }
  });

  if (postCount) {
    postCount.textContent = posts.filter((p) => p.user === currentUser).length;
  }
}

function toggleLike(id) {
  const post = posts.find((p) => p.id === id);
  if (!post) return;
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  renderFeed();
  if (db && post.docId) {
    db.collection("posts").doc(post.docId).update({ likes: post.likes, liked: post.liked });
  }
}

function addComment(id) {
  const input = document.getElementById(`comment-${id}`);
  const text = input ? input.value.trim() : "";
  if (!text) return;
  const post = posts.find((p) => p.id === id);
  if (!post) return;
  post.comments.push(text);
  renderFeed();
  if (db && post.docId) {
    db.collection("posts").doc(post.docId).update({ comments: post.comments });
  }
}

// Search & Explore
function renderExplore() {
  if (!exploreGrid) return;
  exploreGrid.innerHTML = "";
  for (let i = 20; i < 29; i++) {
    const img = document.createElement("img");
    img.src = `https://picsum.photos/300?random=${i}`;
    exploreGrid.appendChild(img);
  }
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    searchResults.innerHTML = "";
    if (!q) return;

    const matchedUsers = users.filter(
      (u) => u.handle.toLowerCase().includes(q) || u.bio.toLowerCase().includes(q)
    );

    if (matchedUsers.length === 0) {
      searchResults.innerHTML = `<p style="color:#888; font-size:13px;">No users found.</p>`;
      return;
    }

    matchedUsers.forEach((u) => {
      const row = document.createElement("div");
      row.className = "search-user-row";
      row.innerHTML = `
        <div class="search-user-left">
          <div class="mini-avatar">${u.handle[1].toUpperCase()}</div>
          <div>
            <strong>${u.handle}</strong>
            <p style="font-size:12px; color:#9e9eb8;">${u.bio}</p>
          </div>
        </div>
        <button class="neon-btn" style="padding:6px 12px; font-size:12px;">Follow</button>
      `;
      searchResults.appendChild(row);
    });
  });
}

// Reels
function renderReels() {
  if (!reelsContainer) return;
  reelsContainer.innerHTML = "";
  reels.forEach((reel) => {
    const card = document.createElement("div");
    card.className = "reel-card";
    card.innerHTML = `
      <video class="reel-video" controls playsinline loop preload="auto"></video>
      <div class="reel-overlay" style="bottom: 68px;">
        <h4>${reel.user}</h4>
        <p>${reel.caption}</p>
      </div>
      <div class="reel-side-actions" style="bottom: 72px;">
        <button class="reel-action-btn" onclick="toggleReelLike(${reel.id})">
          <span>${reel.liked ? "❤️" : "🤍"}</span>
          <span class="reel-action-count">${reel.likes}</span>
        </button>
        <button class="reel-action-btn">💬</button>
        <button class="reel-action-btn">↗️</button>
      </div>
    `;
    const videoEl = card.querySelector(".reel-video");
    videoEl.src = reel.video;
    videoEl.muted = true;
    reelsContainer.appendChild(card);
    videoEl.play().catch(() => {});
  });
}

function toggleReelLike(id) {
  const reel = reels.find((r) => r.id === id);
  if (!reel) return;
  reel.liked = !reel.liked;
  reel.likes += reel.liked ? 1 : -1;
  renderReels();
}

// Messages
function renderChatList() {
  if (!chatList) return;
  chatList.innerHTML = "";
  Object.keys(chats).forEach((user) => {
    const lastMsg = chats[user][chats[user].length - 1]?.text || "Say hi!";
    const row = document.createElement("div");
    row.className = "chat-row";
    row.onclick = () => openChatRoom(user);
    row.innerHTML = `
      <div class="mini-avatar">${user[1].toUpperCase()}</div>
      <div class="chat-row-info">
        <h4>${user}</h4>
        <p>${lastMsg}</p>
      </div>
    `;
    chatList.appendChild(row);
  });
}

function openChatRoom(user) {
  currentChatUser = user;
  activeChatName.textContent = user;
  activeChatAvatar.textContent = user[1].toUpperCase();
  chatListScreen.classList.add("hidden");
  chatRoomScreen.classList.remove("hidden");
  renderChatMessages();
}

function renderChatMessages() {
  chatMessages.innerHTML = "";
  (chats[currentChatUser] || []).forEach((m) => {
    const bubble = document.createElement("div");
    bubble.className = `msg-bubble ${m.from}`;
    bubble.textContent = m.text;
    chatMessages.appendChild(bubble);
  });
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

if (sendChatBtn) {
  sendChatBtn.addEventListener("click", () => {
    const text = chatTextInput.value.trim();
    if (!text || !currentChatUser) return;
    chats[currentChatUser].push({ from: "me", text });
    chatTextInput.value = "";
    renderChatMessages();
  });
}

if (backToChatsBtn) {
  backToChatsBtn.addEventListener("click", () => {
    chatRoomScreen.classList.add("hidden");
    chatListScreen.classList.remove("hidden");
    renderChatList();
  });
}

// Upload Modal
if (navAdd) navAdd.addEventListener("click", () => uploadModal.classList.remove("hidden"));
if (closeModalBtn) closeModalBtn.addEventListener("click", () => uploadModal.classList.add("hidden"));

if (typePostBtn) {
  typePostBtn.addEventListener("click", () => {
    uploadMode = "post";
    typePostBtn.classList.add("active");
    typeReelBtn.classList.remove("active");
    mediaInput.accept = "image/*";
  });
}

if (typeReelBtn) {
  typeReelBtn.addEventListener("click", () => {
    uploadMode = "reel";
    typeReelBtn.classList.add("active");
    typePostBtn.classList.remove("active");
    mediaInput.accept = "video/*";
  });
}

if (shareBtn) {
  shareBtn.addEventListener("click", () => {
    const file = mediaInput.files[0];
    const caption = captionInput.value.trim();
    if (!file) return;

    if (uploadMode === "post") {
      compressImage(file, (compressedUrl) => {
        const newPost = {
          id: Date.now(),
          user: currentUser,
          image: compressedUrl,
          caption: caption || "New post on ZYLOOP!",
          likes: 0,
          liked: false,
          comments: [],
          createdAt: Date.now()
        };

        if (db) {
          db.collection("posts").add(newPost).catch(() => {
            posts.unshift(newPost);
            renderFeed();
          });
        } else {
          posts.unshift(newPost);
          renderFeed();
        }

        switchView("home");
        mediaInput.value = "";
        captionInput.value = "";
        uploadModal.classList.add("hidden");
      });
    } else {
      const addReel = (videoSrc) => {
        reels.unshift({
          id: Date.now(),
          user: currentUser,
          video: videoSrc,
          caption: caption || "New ZYLOOP Reel! 🔥",
          likes: 0,
          liked: false
        });
        renderReels();
        switchView("reels");
        mediaInput.value = "";
        captionInput.value = "";
        uploadModal.classList.add("hidden");
      };

      if (file.size < 15 * 1024 * 1024) {
        const reader = new FileReader();
        reader.onload = (e) => addReel(e.target.result);
        reader.readAsDataURL(file);
      } else {
        addReel(URL.createObjectURL(file));
      }
    }
  });
}

// Stories / Loops
const storyFileInput = document.getElementById("storyFileInput");
const storyViewer = document.getElementById("storyViewer");
const storyImage = document.getElementById("storyImage");
const storyUsername = document.getElementById("storyUsername");
const storyAvatar = document.getElementById("storyAvatar");
const storyProgressBar = document.getElementById("storyProgressBar");
const closeStoryBtn = document.getElementById("closeStoryBtn");
const changeStoryBtn = document.getElementById("changeStoryBtn");

let myStoryUrl = null;
let storyTimer = null;
const loopItems = document.querySelectorAll(".loops-bar .loop-item");

function openStory(handle, imgUrl, isMine) {
  if (!storyViewer) return;
  storyUsername.textContent = handle;
  storyAvatar.textContent = handle.replace("@", "")[0].toUpperCase();
  storyImage.src = imgUrl;
  if (changeStoryBtn) changeStoryBtn.classList.toggle("hidden", !isMine);
  storyViewer.classList.remove("hidden");

  storyProgressBar.style.transition = "none";
  storyProgressBar.style.width = "0%";
  setTimeout(() => {
    storyProgressBar.style.transition = "width 5s linear";
    storyProgressBar.style.width = "100%";
  }, 50);

  clearTimeout(storyTimer);
  storyTimer = setTimeout(closeStory, 5100);
}

function closeStory() {
  clearTimeout(storyTimer);
  if (storyViewer) storyViewer.classList.add("hidden");
}

if (closeStoryBtn) closeStoryBtn.addEventListener("click", closeStory);
if (changeStoryBtn) {
  changeStoryBtn.addEventListener("click", () => {
    closeStory();
    if (storyFileInput) storyFileInput.click();
  });
}

loopItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    if (index === 0) {
      if (myStoryUrl) {
        openStory(currentUser, myStoryUrl, true);
      } else if (storyFileInput) {
        storyFileInput.click();
      }
    } else {
      const name = item.querySelector("p").textContent.trim();
      const storyPic = `https://picsum.photos/500/800?random=${index + 30}`;
      openStory(`@${name}`, storyPic, false);
    }
  });
});

if (storyFileInput) {
  storyFileInput.addEventListener("change", () => {
    const file = storyFileInput.files[0];
    if (!file) return;
    myStoryUrl = URL.createObjectURL(file);
    const myRing = loopItems[0].querySelector(".loop-ring");
    myRing.classList.add("active");
    myRing.innerHTML = `<img src="${myStoryUrl}" alt="My Loop">`;
    openStory(currentUser, myStoryUrl, true);
    storyFileInput.value = "";
  });
}

// Realtime Online Posts Sync
if (db) {
  db.collection("posts")
    .orderBy("createdAt", "desc")
    .onSnapshot((snapshot) => {
      const onlinePosts = [];
      snapshot.forEach((doc) => {
        onlinePosts.push({ docId: doc.id, ...doc.data() });
      });
      if (onlinePosts.length > 0) {
        posts.length = 0;
        onlinePosts.forEach((p) => posts.push(p));
        renderFeed();
      }
    });
}
// 4. PROFILE DP & BIO EDIT FEATURE
let tempDpData = null;

function loadProfileDetails() {
  const savedProfile = JSON.parse(safeGet(`zyloopProfile_${currentUser}`) || "{}");
  const profileAvatarEl = document.querySelector(".profile-avatar");
  const profileInfoEl = document.querySelector(".profile-info");

  if (profileAvatarEl) {
    if (savedProfile.dp) {
      profileAvatarEl.innerHTML = `<img src="${savedProfile.dp}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">`;
    } else {
      profileAvatarEl.textContent = currentUser.replace("@", "")[0].toUpperCase();
    }
  }

  if (profileInfoEl) {
    let bioEl = document.getElementById("customProfileBio");
    if (!bioEl) {
      bioEl = profileInfoEl.querySelector("p") || document.createElement("p");
      bioEl.id = "customProfileBio";
      bioEl.style.cssText = "font-size:13px; color:#b8b8d0; margin-top:4px;";
      if (!bioEl.parentNode) profileInfoEl.appendChild(bioEl);
    }
    if (savedProfile.bio) {
      bioEl.textContent = savedProfile.bio;
    }
  }
}

if (logoutBtn && logoutBtn.parentNode) {
  const editProfileBtn = document.createElement("button");
  editProfileBtn.textContent = "Edit Profile";
  editProfileBtn.className = "neon-btn";
  editProfileBtn.style.cssText = "padding:8px 14px; font-size:12px; margin-right:8px;";
  logoutBtn.parentNode.insertBefore(editProfileBtn, logoutBtn);

  const editModal = document.createElement("div");
  editModal.id = "editProfileModal";
  editModal.className = "modal hidden";
  editModal.innerHTML = `
    <div class="modal-card" style="text-align:center;">
      <h3 style="margin-bottom:12px;">Edit Profile</h3>
      <div id="editDpPreview" style="width:76px; height:76px; border-radius:50%; margin:0 auto 10px; background:#1c1c28; border:2px solid #d946ef; display:flex; align-items:center; justify-content:center; overflow:hidden; font-size:26px; font-weight:bold;">Z</div>
      <label style="display:inline-block; background:#252536; color:#fff; padding:6px 12px; border-radius:8px; font-size:12px; cursor:pointer; margin-bottom:12px;">
        Change Profile Photo
        <input type="file" id="editDpInput" accept="image/*" style="display:none;">
      </label>
      <input type="text" id="editBioInput" placeholder="Write your bio..." style="width:100%; padding:10px; border-radius:10px; border:1px solid #2e2e42; background:#14141f; color:#fff; margin-bottom:12px;">
      <div style="display:flex; gap:8px;">
        <button id="cancelEditProfileBtn" style="flex:1; padding:10px; border-radius:10px; border:none; background:#262636; color:#fff;">Cancel</button>
        <button id="saveEditProfileBtn" class="neon-btn" style="flex:1; padding:10px;">Save</button>
      </div>
    </div>
  `;
  document.body.appendChild(editModal);

  const editDpPreview = document.getElementById("editDpPreview");
  const editDpInput = document.getElementById("editDpInput");
  const editBioInput = document.getElementById("editBioInput");

  editProfileBtn.addEventListener("click", () => {
    const saved = JSON.parse(safeGet(`zyloopProfile_${currentUser}`) || "{}");
    tempDpData = saved.dp || null;
    editBioInput.value = saved.bio || "";
    if (tempDpData) {
      editDpPreview.innerHTML = `<img src="${tempDpData}" style="width:100%; height:100%; object-fit:cover;">`;
    } else {
      editDpPreview.textContent = currentUser.replace("@", "")[0].toUpperCase();
    }
    editModal.classList.remove("hidden");
  });

  editDpInput.addEventListener("change", () => {
    const file = editDpInput.files[0];
    if (!file) return;
    compressImage(file, (compressedUrl) => {
      tempDpData = compressedUrl;
      editDpPreview.innerHTML = `<img src="${tempDpData}" style="width:100%; height:100%; object-fit:cover;">`;
    });
  });

  document.getElementById("cancelEditProfileBtn").addEventListener("click", () => {
    editModal.classList.add("hidden");
  });

  document.getElementById("saveEditProfileBtn").addEventListener("click", () => {
    const profileData = {
      dp: tempDpData,
      bio: editBioInput.value.trim()
    };
    safeSet(`zyloopProfile_${currentUser}`, JSON.stringify(profileData));
    if (db) {
      db.collection("profiles").doc(currentUser).set(profileData).catch(() => {});
    }
    loadProfileDetails();
    editModal.classList.add("hidden");
  });
}

if (navBtns.profile) {
  navBtns.profile.addEventListener("click", loadProfileDetails);
}
if (authSubmitBtn) {
  authSubmitBtn.addEventListener("click", () => setTimeout(loadProfileDetails, 100));
}
setTimeout(loadProfileDetails, 200);

// 5. INSTAGRAM UPGRADE: DOUBLE-TAP LIKE + FOLLOWERS COUNT + LIVE DM CHAT

// A) Register Real Users Online (Friends auto-show in Search & DM)
function syncOnlineUsers() {
  if (!db) return;
  if (currentUser) {
    const prof = JSON.parse(safeGet(`zyloopProfile_${currentUser}`) || "{}");
    db.collection("zyloop_users").doc(currentUser).set({
      handle: currentUser,
      bio: prof.bio || "On ZYLOOP 🚀",
      updatedAt: Date.now()
    }, { merge: true }).catch(() => {});
  }

  db.collection("zyloop_users").onSnapshot((snap) => {
    snap.forEach((doc) => {
      const u = doc.data();
      if (u && u.handle && !users.some((x) => x.handle === u.handle)) {
        users.unshift({ handle: u.handle, bio: u.bio || "ZYLOOP Member ✨" });
      }
      if (u && u.handle && u.handle !== currentUser && !chats[u.handle]) {
        chats[u.handle] = [];
      }
    });
    if (chatListScreen && !chatListScreen.classList.contains("hidden")) {
      renderChatList();
    }
  });
}

// B) Double-Tap to Like with Neon Heart Animation
if (feed) {
  feed.style.touchAction = "manipulation";
  let lastTapTime = 0;
  let lastTapImg = null;

  function triggerHeartPop(postCard, imgEl) {
    const likeBtn = postCard.querySelector('[onclick^="toggleLike("]');
    if (likeBtn) {
      const match = likeBtn.getAttribute("onclick").match(/toggleLike\((\d+)\)/);
      if (match) {
        const postId = Number(match[1]);
        const postObj = posts.find((p) => p.id === postId);
        if (postObj && !postObj.liked) {
          toggleLike(postId);
        }
      }
    }

    const wrap = imgEl.parentElement || postCard;
    if (getComputedStyle(wrap).position === "static") {
      wrap.style.position = "relative";
    }
    const heart = document.createElement("div");
    heart.textContent = "❤️";
    heart.style.cssText = "position:absolute; top:50%; left:50%; transform:translate(-50%,-50%) scale(0.3); font-size:74px; pointer-events:none; opacity:1; transition:transform 0.35s cubic-bezier(0.17,0.89,0.32,1.49), opacity 0.4s ease; filter:drop-shadow(0 0 18px rgba(217,70,239,0.9)); z-index:20;";
    wrap.appendChild(heart);

    requestAnimationFrame(() => {
      heart.style.transform = "translate(-50%,-50%) scale(1.15)";
    });
    setTimeout(() => {
      heart.style.opacity = "0";
      heart.style.transform = "translate(-50%,-50%) scale(1.45)";
    }, 420);
    setTimeout(() => heart.remove(), 820);
  }

  feed.addEventListener("touchend", (e) => {
    const img = e.target.closest(".post-img");
    if (!img) return;
    const now = Date.now();
    if (lastTapImg === img && now - lastTapTime < 320) {
      e.preventDefault();
      triggerHeartPop(img.closest(".post"), img);
      lastTapTime = 0;
      lastTapImg = null;
    } else {
      lastTapTime = now;
      lastTapImg = img;
    }
  });

  feed.addEventListener("dblclick", (e) => {
    const img = e.target.closest(".post-img");
    if (img) triggerHeartPop(img.closest(".post"), img);
  });
}

// C) Real Followers / Following Count & Working Follow Toggle
function getFollowingList() {
  try {
    const saved = safeGet(`zyloopFollowing_${currentUser}`);
    return saved ? JSON.parse(saved) : ["@arjun", "@priya"];
  } catch (e) {
    return ["@arjun", "@priya"];
  }
}

function updateFollowStats() {
  const following = getFollowingList();
  const statsContainer = document.querySelector(".profile-stats");
  if (!statsContainer) return;
  const statBoxes = statsContainer.children;
  if (statBoxes.length >= 3) {
    const followerNumEl = statBoxes[1].querySelector("strong, span, h3, h4") || statBoxes[1].firstElementChild;
    const followingNumEl = statBoxes[2].querySelector("strong, span, h3, h4") || statBoxes[2].firstElementChild;
    if (followerNumEl) followerNumEl.textContent = 128 + following.length;
    if (followingNumEl) followingNumEl.textContent = following.length;
  }
}

function toggleFollowUser(targetHandle) {
  let list = getFollowingList();
  if (list.includes(targetHandle)) {
    list = list.filter((h) => h !== targetHandle);
  } else {
    list.push(targetHandle);
  }
  safeSet(`zyloopFollowing_${currentUser}`, JSON.stringify(list));
  updateFollowStats();
  if (searchInput) searchInput.dispatchEvent(new Event("input"));
}

if (searchInput && searchInput.parentNode) {
  const freshSearchInput = searchInput.cloneNode(true);
  searchInput.parentNode.replaceChild(freshSearchInput, searchInput);

  freshSearchInput.addEventListener("input", () => {
    const q = freshSearchInput.value.trim().toLowerCase();
    searchResults.innerHTML = "";
    if (!q) return;

    const following = getFollowingList();
    const matched = users.filter(
      (u) => u.handle !== currentUser && (u.handle.toLowerCase().includes(q) || u.bio.toLowerCase().includes(q))
    );

    if (matched.length === 0) {
      searchResults.innerHTML = `<p style="color:#888; font-size:13px;">No users found.</p>`;
      return;
    }

    matched.forEach((u) => {
      const isFollowing = following.includes(u.handle);
      const row = document.createElement("div");
      row.className = "search-user-row";
      row.innerHTML = `
        <div class="search-user-left">
          <div class="mini-avatar">${u.handle.replace("@", "")[0].toUpperCase()}</div>
          <div>
            <strong>${u.handle}</strong>
            <p style="font-size:12px; color:#9e9eb8;">${u.bio}</p>
          </div>
        </div>
        <div style="display:flex; gap:6px;">
          <button class="neon-btn" style="padding:6px 12px; font-size:12px; ${isFollowing ? "background:#262638; box-shadow:none;" : ""}" onclick="toggleFollowUser('${u.handle}')">
            ${isFollowing ? "Following" : "Follow"}
          </button>
          <button style="padding:6px 10px; font-size:12px; border-radius:8px; border:1px solid #333; background:#181824; color:#fff;" onclick="switchView('messages'); openChatRoom('${u.handle}');">
            💬
          </button>
        </div>
      `;
      searchResults.appendChild(row);
    });
  });
}

// D) Real-Time Firebase DM Chat Sync
let unsubscribeChat = null;

function getChatRoomId(u1, u2) {
  return [u1.toLowerCase(), u2.toLowerCase()].sort().join("__");
}

renderChatList = function () {
  if (!chatList) return;
  chatList.innerHTML = "";
  const allHandles = new Set([
    ...Object.keys(chats),
    ...users.map((u) => u.handle)
  ]);
  allHandles.delete(currentUser);

  allHandles.forEach((user) => {
    const localMsgs = chats[user] || [];
    const lastMsg = localMsgs.length > 0 ? localMsgs[localMsgs.length - 1].text : "Tap to chat live 💬";
    const row = document.createElement("div");
    row.className = "chat-row";
    row.onclick = () => openChatRoom(user);
    row.innerHTML = `
      <div class="mini-avatar">${user.replace("@", "")[0].toUpperCase()}</div>
      <div class="chat-row-info">
        <h4>${user}</h4>
        <p>${lastMsg}</p>
      </div>
    `;
    chatList.appendChild(row);
  });
};

openChatRoom = function (user) {
  currentChatUser = user;
  if (activeChatName) activeChatName.textContent = user;
  if (activeChatAvatar) activeChatAvatar.textContent = user.replace("@", "")[0].toUpperCase();
  if (chatListScreen) chatListScreen.classList.add("hidden");
  if (chatRoomScreen) chatRoomScreen.classList.remove("hidden");

  if (unsubscribeChat) {
    unsubscribeChat();
    unsubscribeChat = null;
  }

  if (db) {
    const roomId = getChatRoomId(currentUser, user);
    unsubscribeChat = db.collection("chats").doc(roomId).collection("messages")
      .orderBy("createdAt", "asc")
      .onSnapshot((snapshot) => {
        const liveMsgs = [];
        snapshot.forEach((doc) => {
          const d = doc.data();
          liveMsgs.push({
            from: d.sender === currentUser ? "me" : "them",
            text: d.text
          });
        });
        if (liveMsgs.length > 0) {
          chats[user] = liveMsgs;
        }
        renderChatMessages();
      });
  } else {
    renderChatMessages();
  }
};

if (sendChatBtn && sendChatBtn.parentNode) {
  const liveSendBtn = sendChatBtn.cloneNode(true);
  sendChatBtn.parentNode.replaceChild(liveSendBtn, sendChatBtn);

  function sendLiveMessage() {
    const text = chatTextInput.value.trim();
    if (!text || !currentChatUser) return;
    chatTextInput.value = "";

    if (!chats[currentChatUser]) chats[currentChatUser] = [];
    chats[currentChatUser].push({ from: "me", text });
    renderChatMessages();

    if (db) {
      const roomId = getChatRoomId(currentUser, currentChatUser);
      db.collection("chats").doc(roomId).collection("messages").add({
        sender: currentUser,
        receiver: currentChatUser,
        text: text,
        createdAt: Date.now()
      }).catch(() => {});
    }
  }

  liveSendBtn.addEventListener("click", sendLiveMessage);
  if (chatTextInput) {
    chatTextInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") sendLiveMessage();
    });
  }
}

if (navBtns.profile) navBtns.profile.addEventListener("click", updateFollowStats);
if (authSubmitBtn) authSubmitBtn.addEventListener("click", () => setTimeout(() => { updateFollowStats(); syncOnlineUsers(); }, 150));
setTimeout(() => { updateFollowStats(); syncOnlineUsers(); }, 250);

// 6. STORIES (24H LOOPS) + OWN POST DELETE + NOTIFICATIONS
(function () {
  const DAY_MS = 24 * 60 * 60 * 1000;
  const pageOpenedAt = Date.now();
  let activeStories = [];

  function timeAgo(ts) {
    const mins = Math.max(1, Math.floor((Date.now() - ts) / 60000));
    if (mins < 60) return mins + "m ago";
    const hrs = Math.floor(mins / 60);
    return hrs + "h ago";
  }

  // --- A) 24-HOUR STORIES (LOOPS) ---
  function getLocalStories() {
    try {
      const raw = JSON.parse(safeGet("zyloopStories") || "[]");
      return raw.filter((s) => Date.now() - s.createdAt < DAY_MS);
    } catch (e) {
      return [];
    }
  }

  function saveLocalStories(list) {
    const valid = list.filter((s) => Date.now() - s.createdAt < DAY_MS);
    safeSet("zyloopStories", JSON.stringify(valid));
    activeStories = valid;
  }

  function renderStoriesBar() {
    if (!feed || !feed.parentNode) return;
    let bar = document.getElementById("zyloopStoriesBar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "zyloopStoriesBar";
      bar.style.cssText = "display:flex; gap:12px; overflow-x:auto; padding:10px 12px; margin-bottom:8px; border-bottom:1px solid #222233; scrollbar-width:none;";
      feed.parentNode.insertBefore(bar, feed);
    }

    const me = currentUser || "@jagadeesh";
    let html = `
      <label style="flex:0 0 auto; display:flex; flex-direction:column; align-items:center; width:64px; cursor:pointer;">
        <div style="width:56px; height:56px; border-radius:50%; background:linear-gradient(135deg,#a855f7,#ec4899); padding:2px; display:flex; align-items:center; justify-content:center;">
          <div style="width:100%; height:100%; border-radius:50%; background:#12121c; display:flex; align-items:center; justify-content:center; font-size:22px; color:#fff; font-weight:bold;">+</div>
        </div>
        <span style="font-size:11px; color:#ccc; margin-top:4px; white-space:nowrap;">Your Loop</span>
        <input type="file" id="zyloopStoryInput" accept="image/*" style="display:none;">
      </label>
    `;

    activeStories.forEach((s) => {
      const label = s.user === me ? "You" : s.user.replace("@", "");
      html += `
        <div onclick="window.openZyloopStory('${s.id}')" style="flex:0 0 auto; display:flex; flex-direction:column; align-items:center; width:64px; cursor:pointer;">
          <div style="width:56px; height:56px; border-radius:50%; background:linear-gradient(45deg,#d946ef,#06b6d4); padding:2px;">
            <img src="${s.image}" style="width:100%; height:100%; object-fit:cover; border-radius:50%; border:2px solid #0d0d14;">
          </div>
          <span style="font-size:11px; color:#e2e2f0; margin-top:4px; max-width:62px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${label}</span>
        </div>
      `;
    });

    bar.innerHTML = html;

    const storyInput = document.getElementById("zyloopStoryInput");
    if (storyInput) {
      storyInput.addEventListener("change", () => {
        const file = storyInput.files[0];
        if (!file) return;
        const handleData = (dataUrl) => {
          const newStory = {
            id: String(Date.now()),
            user: currentUser || "@jagadeesh",
            image: dataUrl,
            createdAt: Date.now()
          };
          const updated = [newStory, ...activeStories];
          saveLocalStories(updated);
          renderStoriesBar();
          if (db) {
            db.collection("zyloop_stories").doc(newStory.id).set(newStory).catch(() => {});
          }
        };
        if (typeof compressImage === "function") {
          compressImage(file, handleData);
        } else {
          const reader = new FileReader();
          reader.onload = (ev) => handleData(ev.target.result);
          reader.readAsDataURL(file);
        }
      });
    }
  }

  window.openZyloopStory = function (storyId) {
    const story = activeStories.find((s) => String(s.id) === String(storyId));
    if (!story) return;
    let viewer = document.getElementById("zyloopStoryViewer");
    if (!viewer) {
      viewer = document.createElement("div");
      viewer.id = "zyloopStoryViewer";
      viewer.style.cssText = "position:fixed; inset:0; background:rgba(8,8,14,0.96); z-index:9999; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:16px;";
      document.body.appendChild(viewer);
    }
    const isMine = story.user === currentUser;
    viewer.innerHTML = `
      <div style="width:100%; max-width:400px; display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <div>
          <strong style="color:#fff; font-size:14px;">${story.user}</strong>
          <span style="color:#9e9eb8; font-size:12px; margin-left:6px;">${timeAgo(story.createdAt)}</span>
        </div>
        <div style="display:flex; gap:10px; align-items:center;">
          ${isMine ? `<button onclick="window.deleteZyloopStory('${story.id}')" style="background:#ff4d6d; border:none; color:#fff; padding:5px 10px; border-radius:8px; font-size:12px;">Delete</button>` : ""}
          <button onclick="window.closeZyloopStory()" style="background:#252536; border:none; color:#fff; width:30px; height:30px; border-radius:50%; font-size:16px;">✕</button>
        </div>
      </div>
      <img src="${story.image}" style="max-width:100%; max-height:75vh; border-radius:16px; border:1px solid #2e2e44; object-fit:contain;">
    `;
    viewer.style.display = "flex";
  };

  window.closeZyloopStory = function () {
    const viewer = document.getElementById("zyloopStoryViewer");
    if (viewer) viewer.style.display = "none";
  };

  window.deleteZyloopStory = function (storyId) {
    const updated = activeStories.filter((s) => String(s.id) !== String(storyId));
    saveLocalStories(updated);
    window.closeZyloopStory();
    renderStoriesBar();
    if (db) {
      db.collection("zyloop_stories").doc(String(storyId)).delete().catch(() => {});
    }
  };

  activeStories = getLocalStories();
  if (db) {
    db.collection("zyloop_stories").onSnapshot((snap) => {
      const map = new Map();
      getLocalStories().forEach((s) => map.set(String(s.id), s));
      snap.forEach((doc) => {
        const d = doc.data();
        if (d && d.image && Date.now() - d.createdAt < DAY_MS) {
          map.set(String(d.id || doc.id), { ...d, id: String(d.id || doc.id) });
        }
      });
      const merged = Array.from(map.values()).sort((a, b) => b.createdAt - a.createdAt);
      saveLocalStories(merged);
      renderStoriesBar();
    });
  }

  // --- B) OWN POST DELETE OPTION ---
  function injectDeleteButtons() {
    if (!feed) return;
    const cards = feed.querySelectorAll(".post");
    cards.forEach((card) => {
      if (card.querySelector(".zyloop-del-post")) return;
      const likeBtn = card.querySelector('[onclick^="toggleLike("]');
      const match = likeBtn ? likeBtn.getAttribute("onclick").match(/toggleLike\((\d+)\)/) : null;
      const postId = match ? Number(match[1]) : null;
      const postObj = Array.isArray(posts) ? posts.find((p) => p.id === postId) : null;

      const isOwner = (postObj && postObj.user === currentUser) || (!postObj && currentUser && card.textContent.includes(currentUser));
      if (!isOwner || !postId) return;

      const header = card.querySelector(".post-header") || card.firstElementChild;
      if (!header) return;
      header.style.display = "flex";
      header.style.alignItems = "center";

      const delBtn = document.createElement("button");
      delBtn.className = "zyloop-del-post";
      delBtn.textContent = "🗑️";
      delBtn.title = "Delete Post";
      delBtn.style.cssText = "margin-left:auto; background:transparent; border:none; font-size:16px; cursor:pointer; padding:4px 8px; opacity:0.85;";
      delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!confirm("Delete this post?")) return;
        if (Array.isArray(posts)) {
          const idx = posts.findIndex((p) => p.id === postId);
          if (idx > -1) posts.splice(idx, 1);
          safeSet("zyloopPosts", JSON.stringify(posts));
        }
        if (db) {
          db.collection("posts").doc(String(postId)).delete().catch(() => {});
          db.collection("posts").where("id", "==", postId).get().then((snap) => {
            snap.forEach((doc) => doc.ref.delete());
          }).catch(() => {});
        }
        renderFeed();
      });
      header.appendChild(delBtn);
    });
  }

  if (typeof renderFeed === "function") {
    const originalRenderFeed = renderFeed;
    renderFeed = function () {
      originalRenderFeed.apply(this, arguments);
      injectDeleteButtons();
      renderStoriesBar();
    };
  }

  // --- C) NOTIFICATIONS BELL & DRAWER ---
  function getNotifs() {
    try {
      const list = JSON.parse(safeGet(`zyloopNotifs_${currentUser}`) || "[]");
      if (list.length === 0) {
        return [{ id: 1, text: "🚀 Welcome to ZYLOOP! Post a 24h Loop or chat live with friends.", time: Date.now(), unread: true }];
      }
      return list;
    } catch (e) {
      return [];
    }
  }

  function addNotif(text) {
    const list = getNotifs();
    list.unshift({ id: Date.now(), text, time: Date.now(), unread: true });
    safeSet(`zyloopNotifs_${currentUser}`, JSON.stringify(list.slice(0, 30)));
    updateNotifBadge();
  }

  function updateNotifBadge() {
    const badge = document.getElementById("zyloopNotifDot");
    if (!badge) return;
    const hasUnread = getNotifs().some((n) => n.unread);
    badge.style.display = hasUnread ? "block" : "none";
  }

  function setupNotificationsUI() {
    if (document.getElementById("zyloopNotifBtn")) return;
    const header = document.querySelector("header, .top-bar, .app-header");
    const btn = document.createElement("button");
    btn.id = "zyloopNotifBtn";
    btn.innerHTML = `🔔<span id="zyloopNotifDot" style="display:none; position:absolute; top:2px; right:2px; width:8px; height:8px; border-radius:50%; background:#ec4899;"></span>`;

    if (header) {
      btn.style.cssText = "position:relative; background:transparent; border:none; font-size:19px; cursor:pointer; margin-right:8px; padding:4px;";
      const msgBtn = header.querySelector("#openMessagesBtn, [onclick*='messages']");
      if (msgBtn && msgBtn.parentNode) {
        msgBtn.parentNode.insertBefore(btn, msgBtn);
      } else {
        header.appendChild(btn);
      }
    } else {
      btn.style.cssText = "position:fixed; top:12px; right:56px; z-index:900; background:#1c1c2b; border:1px solid #2e2e44; border-radius:50%; width:36px; height:36px; font-size:16px; cursor:pointer;";
      document.body.appendChild(btn);
    }

    const modal = document.createElement("div");
    modal.id = "zyloopNotifModal";
    modal.className = "modal hidden";
    modal.innerHTML = `
      <div class="modal-card" style="max-height:70vh; overflow-y:auto;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <h3>Notifications</h3>
          <div>
            <button id="clearNotifsBtn" style="background:#262636; border:none; color:#ccc; padding:5px 10px; border-radius:8px; font-size:12px; margin-right:6px;">Clear</button>
            <button id="closeNotifsBtn" style="background:#262636; border:none; color:#fff; padding:5px 10px; border-radius:8px; font-size:12px;">✕</button>
          </div>
        </div>
        <div id="zyloopNotifList"></div>
      </div>
    `;
    document.body.appendChild(modal);

    btn.addEventListener("click", () => {
      const list = getNotifs().map((n) => ({ ...n, unread: false }));
      safeSet(`zyloopNotifs_${currentUser}`, JSON.stringify(list));
      updateNotifBadge();
      const container = document.getElementById("zyloopNotifList");
      container.innerHTML = list.length
        ? list.map((n) => `<div style="padding:10px; border-bottom:1px solid #232334; font-size:13px; color:#eee;">${n.text}<div style="font-size:11px; color:#888; margin-top:3px;">${timeAgo(n.time)}</div></div>`).join("")
        : `<p style="color:#888; font-size:13px;">No notifications yet.</p>`;
      modal.classList.remove("hidden");
    });

    document.getElementById("closeNotifsBtn").addEventListener("click", () => modal.classList.add("hidden"));
    document.getElementById("clearNotifsBtn").addEventListener("click", () => {
      safeSet(`zyloopNotifs_${currentUser}`, "[]");
      document.getElementById("zyloopNotifList").innerHTML = `<p style="color:#888; font-size:13px;">No notifications yet.</p>`;
      updateNotifBadge();
    });

    updateNotifBadge();
  }

  if (db) {
    db.collection("chats").onSnapshot((snap) => {
      snap.docChanges().forEach((change) => {
        if (change.type === "modified" && currentUser && change.doc.id.includes(currentUser.toLowerCase())) {
          addNotif("💬 New activity in your DM chat!");
        }
      });
    });
  }

  setTimeout(() => {
    renderStoriesBar();
    injectDeleteButtons();
    setupNotificationsUI();
  }, 300);
})();

// 7. SAVED POSTS (BOOKMARK) + SHARE POST LINK + APP THEMES
(function () {
  const THEMES = {
    neon: {
      name: "Neon Purple",
      bg: "#0b0b12",
      card: "#141420",
      accent: "#d946ef",
      grad: "linear-gradient(135deg, #a855f7, #ec4899)",
      glow: "0 4px 15px rgba(217, 70, 239, 0.35)"
    },
    cyan: {
      name: "Cyber Cyan",
      bg: "#071018",
      card: "#0e1c29",
      accent: "#06b6d4",
      grad: "linear-gradient(135deg, #06b6d4, #3b82f6)",
      glow: "0 4px 15px rgba(6, 182, 212, 0.35)"
    },
    gold: {
      name: "Sunset Gold",
      bg: "#120d09",
      card: "#1f1610",
      accent: "#f59e0b",
      grad: "linear-gradient(135deg, #f59e0b, #ef4444)",
      glow: "0 4px 15px rgba(245, 158, 11, 0.35)"
    },
    amoled: {
      name: "AMOLED Black",
      bg: "#000000",
      card: "#0d0d0d",
      accent: "#a855f7",
      grad: "linear-gradient(135deg, #9333ea, #ec4899)",
      glow: "0 4px 15px rgba(168, 85, 247, 0.3)"
    }
  };

  function showToast(msg) {
    let toast = document.getElementById("zyloopToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "zyloopToast";
      toast.style.cssText = "position:fixed; bottom:76px; left:50%; transform:translateX(-50%); background:#1e1e2e; color:#fff; border:1px solid #3a3a52; padding:9px 16px; border-radius:20px; font-size:13px; z-index:10000; opacity:0; transition:opacity 0.25s ease; pointer-events:none; white-space:nowrap; box-shadow:0 6px 20px rgba(0,0,0,0.5);";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = "1";
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => { toast.style.opacity = "0"; }, 2200);
  }

  // --- A) THEME ENGINE ---
  function applyZyloopTheme(key) {
    const t = THEMES[key] || THEMES.neon;
    safeSet("zyloopTheme", key);
    let styleTag = document.getElementById("zyloopDynamicTheme");
    if (!styleTag) {
      styleTag = document.createElement("style");
      styleTag.id = "zyloopDynamicTheme";
      document.head.appendChild(styleTag);
    }
    styleTag.textContent = `
      body, .app-container, #authScreen { background: ${t.bg} !important; }
      .post, .modal-card, .chat-row, .search-user-row, header, nav, .bottom-nav { background: ${t.card} !important; }
      .neon-btn { background: ${t.grad} !important; box-shadow: ${t.glow} !important; }
      .nav-btn.active, .tab-btn.active { color: ${t.accent} !important; }
    `;
  }

  // --- B) SAVED POSTS (BOOKMARK) HELPERS ---
  function getSavedKey() {
    return `zyloopSaved_${currentUser || "@jagadeesh"}`;
  }

  function getSavedList() {
    try {
      return JSON.parse(safeGet(getSavedKey()) || "[]");
    } catch (e) {
      return [];
    }
  }

  function saveListToStorage(list) {
    safeSet(getSavedKey(), JSON.stringify(list));
  }

  function isBookmarked(postId) {
    return getSavedList().some((item) => String(item.id) === String(postId));
  }

  function toggleBookmark(snapshot) {
    let list = getSavedList();
    const exists = list.some((item) => String(item.id) === String(snapshot.id));
    if (exists) {
      list = list.filter((item) => String(item.id) !== String(snapshot.id));
      showToast("Removed from Saved");
    } else {
      list.unshift({ ...snapshot, savedAt: Date.now() });
      showToast("Post Saved! 🔖");
    }
    saveListToStorage(list);
    injectPostExtraButtons();
    renderSavedModalContent();
  }

  // --- C) SHARE POST LINK ---
  function sharePostItem(snapshot) {
    const baseUrl = window.location.origin + window.location.pathname;
    const shareUrl = `${baseUrl}?post=${encodeURIComponent(snapshot.id)}`;
    const shareText = `${snapshot.user} on ZYLOOP: ${snapshot.caption || "Check out this post!"}`;

    if (navigator.share) {
      navigator.share({
        title: "ZYLOOP Post",
        text: shareText,
        url: shareUrl
      }).catch(() => {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(`${shareText}\n${shareUrl}`)
        .then(() => showToast("Post link copied! 🔗"))
        .catch(() => showToast("Link ready: " + shareUrl));
    } else {
      const temp = document.createElement("textarea");
      temp.value = `${shareText}\n${shareUrl}`;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
      showToast("Post link copied! 🔗");
    }
  }

  // --- D) INJECT BOOKMARK & SHARE ON EVERY POST ---
  function injectPostExtraButtons() {
    if (!feed) return;
    const cards = feed.querySelectorAll(".post");
    cards.forEach((card) => {
      const likeBtn = card.querySelector('[onclick^="toggleLike("]');
      if (!likeBtn || !likeBtn.parentElement) return;
      const match = likeBtn.getAttribute("onclick").match(/toggleLike\((\d+)\)/);
      const postId = match ? Number(match[1]) : null;
      if (!postId) return;

      card.dataset.postId = String(postId);

      const postObj = Array.isArray(posts) ? posts.find((p) => p.id === postId) : null;
      const imgEl = card.querySelector(".post-img");
      const userEl = card.querySelector(".post-header strong, strong");
      const capEl = card.querySelector(".post-caption, p");

      const snapshot = {
        id: postId,
        user: postObj ? postObj.user : (userEl ? userEl.textContent.trim() : "@zyloop"),
        image: postObj ? (postObj.image || "") : (imgEl ? imgEl.src : ""),
        caption: postObj ? (postObj.caption || "") : (capEl ? capEl.textContent.trim() : "")
      };

      const actionBar = likeBtn.parentElement;
      if (getComputedStyle(actionBar).display !== "flex") {
        actionBar.style.display = "flex";
        actionBar.style.alignItems = "center";
        actionBar.style.gap = "12px";
      }

      let extraWrap = actionBar.querySelector(".zyloop-extra-actions");
      if (!extraWrap) {
        extraWrap = document.createElement("span");
        extraWrap.className = "zyloop-extra-actions";
        extraWrap.style.cssText = "margin-left:auto; display:inline-flex; align-items:center; gap:12px;";
        actionBar.appendChild(extraWrap);
      }

      const saved = isBookmarked(postId);
      extraWrap.innerHTML = "";

      const shareBtn = document.createElement("button");
      shareBtn.textContent = "↗️";
      shareBtn.title = "Share Post";
      shareBtn.style.cssText = "background:transparent; border:none; font-size:17px; cursor:pointer; padding:2px 4px;";
      shareBtn.onclick = (e) => {
        e.stopPropagation();
        sharePostItem(snapshot);
      };

      const bmBtn = document.createElement("button");
      bmBtn.textContent = saved ? "🔖" : "📑";
      bmBtn.title = saved ? "Saved" : "Save Post";
      bmBtn.style.cssText = `background:transparent; border:none; font-size:17px; cursor:pointer; padding:2px 4px; opacity:${saved ? "1" : "0.65"}; transform:${saved ? "scale(1.12)" : "scale(1)"};`;
      bmBtn.onclick = (e) => {
        e.stopPropagation();
        toggleBookmark(snapshot);
      };

      extraWrap.appendChild(shareBtn);
      extraWrap.appendChild(bmBtn);
    });
  }

  // --- E) PROFILE BUTTONS: SAVED POSTS & THEME PICKER ---
  function renderSavedModalContent() {
    const listEl = document.getElementById("zyloopSavedList");
    if (!listEl) return;
    const list = getSavedList();
    if (list.length === 0) {
      listEl.innerHTML = `<p style="color:#888; font-size:13px; text-align:center; padding:20px 0;">No saved posts yet. Tap 📑 on any post to bookmark it!</p>`;
      return;
    }
    listEl.innerHTML = list.map((item) => `
      <div style="display:flex; gap:10px; align-items:center; padding:10px; border-bottom:1px solid #252536;">
        ${item.image ? `<img src="${item.image}" style="width:54px; height:54px; border-radius:10px; object-fit:cover; flex-shrink:0;">` : `<div style="width:54px; height:54px; border-radius:10px; background:#252536; display:flex; align-items:center; justify-content:center; flex-shrink:0;">📝</div>`}
        <div style="flex:1; min-width:0;">
          <strong style="font-size:13px; color:#fff; display:block;">${item.user}</strong>
          <p style="font-size:12px; color:#aaa; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:2px;">${item.caption || "Photo post"}</p>
        </div>
        <button data-unsave="${item.id}" style="background:#262638; border:none; color:#ff6b81; padding:6px 10px; border-radius:8px; font-size:12px; cursor:pointer;">Remove</button>
      </div>
    `).join("");

    listEl.querySelectorAll("[data-unsave]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute("data-unsave");
        const updated = getSavedList().filter((x) => String(x.id) !== String(id));
        saveListToStorage(updated);
        injectPostExtraButtons();
        renderSavedModalContent();
      };
    });
  }

  function setupProfileExtras() {
    if (!logoutBtn || !logoutBtn.parentNode || document.getElementById("zyloopSavedBtn")) return;

    const btnRow = document.createElement("div");
    btnRow.style.cssText = "display:flex; gap:8px; justify-content:center; margin-top:10px; flex-wrap:wrap;";

    const savedBtn = document.createElement("button");
    savedBtn.id = "zyloopSavedBtn";
    savedBtn.textContent = "🔖 Saved";
    savedBtn.style.cssText = "padding:8px 14px; font-size:12px; border-radius:10px; border:1px solid #2e2e44; background:#1c1c2b; color:#fff; cursor:pointer;";

    const themeBtn = document.createElement("button");
    themeBtn.id = "zyloopThemeBtn";
    themeBtn.textContent = "🎨 Theme";
    themeBtn.style.cssText = "padding:8px 14px; font-size:12px; border-radius:10px; border:1px solid #2e2e44; background:#1c1c2b; color:#fff; cursor:pointer;";

    btnRow.appendChild(savedBtn);
    btnRow.appendChild(themeBtn);
    logoutBtn.parentNode.appendChild(btnRow);

    // Saved Modal
    const savedModal = document.createElement("div");
    savedModal.id = "zyloopSavedModal";
    savedModal.className = "modal hidden";
    savedModal.innerHTML = `
      <div class="modal-card" style="max-height:75vh; overflow-y:auto;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <h3>🔖 Saved Posts</h3>
          <button id="closeSavedModalBtn" style="background:#262636; border:none; color:#fff; padding:5px 10px; border-radius:8px;">✕</button>
        </div>
        <div id="zyloopSavedList"></div>
      </div>
    `;
    document.body.appendChild(savedModal);

    savedBtn.onclick = () => {
      renderSavedModalContent();
      savedModal.classList.remove("hidden");
    };
    document.getElementById("closeSavedModalBtn").onclick = () => savedModal.classList.add("hidden");

    // Theme Modal
    const themeModal = document.createElement("div");
    themeModal.id = "zyloopThemeModal";
    themeModal.className = "modal hidden";
    themeModal.innerHTML = `
      <div class="modal-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <h3>🎨 Choose App Theme</h3>
          <button id="closeThemeModalBtn" style="background:#262636; border:none; color:#fff; padding:5px 10px; border-radius:8px;">✕</button>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
          ${Object.entries(THEMES).map(([k, val]) => `
            <button data-theme-key="${k}" style="padding:12px; border-radius:12px; border:1px solid #2e2e44; background:${val.card}; color:#fff; font-size:13px; font-weight:600; cursor:pointer; display:flex; align-items:center; gap:8px;">
              <span style="width:14px; height:14px; border-radius:50%; background:${val.grad}; display:inline-block;"></span>
              ${val.name}
            </button>
          `).join("")}
        </div>
      </div>
    `;
    document.body.appendChild(themeModal);

    themeBtn.onclick = () => themeModal.classList.remove("hidden");
    document.getElementById("closeThemeModalBtn").onclick = () => themeModal.classList.add("hidden");
    themeModal.querySelectorAll("[data-theme-key]").forEach((b) => {
      b.onclick = () => {
        const key = b.getAttribute("data-theme-key");
        applyZyloopTheme(key);
        themeModal.classList.add("hidden");
        showToast(`Theme: ${THEMES[key].name} ✨`);
      };
    });
  }

  if (typeof renderFeed === "function") {
    const prevRenderFeed = renderFeed;
    renderFeed = function () {
      prevRenderFeed.apply(this, arguments);
      injectPostExtraButtons();
    };
  }

  // Highlight post if opened via shared link (?post=ID)
  function checkSharedPostLink() {
    const params = new URLSearchParams(window.location.search);
    const targetId = params.get("post");
    if (!targetId || !feed) return;
    const card = feed.querySelector(`.post[data-post-id="${targetId}"]`);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.style.outline = "2px solid #d946ef";
      setTimeout(() => { card.style.outline = "none"; }, 3000);
    }
  }

  const savedTheme = safeGet("zyloopTheme");
  if (savedTheme && THEMES[savedTheme]) applyZyloopTheme(savedTheme);

  setTimeout(() => {
    injectPostExtraButtons();
    setupProfileExtras();
    checkSharedPostLink();
  }, 350);
})();

// 8. INSTAGRAM PRO PACK: NOTES + STORY REPLY + HIGHLIGHTS + HASHTAGS + EDIT CAPTION + PROFILE GRID
(function () {
  const DAY_MS = 24 * 60 * 60 * 1000;
  let activeHashtagFilter = null;

  function miniToast(msg) {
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

  // --- A) INSTAGRAM NOTES (24H DM STATUS BUBBLES) ---
  let notesMap = {};

  function loadLocalNotes() {
    try {
      const raw = JSON.parse(safeGet("zyloopNotes") || "{}");
      const clean = {};
      Object.entries(raw).forEach(([u, item]) => {
        if (item && item.text && Date.now() - item.createdAt < DAY_MS) clean[u] = item;
      });
      notesMap = clean;
    } catch (e) {
      notesMap = {};
    }
  }

  function saveNote(text) {
    const me = currentUser || "@jagadeesh";
    if (!text.trim()) {
      delete notesMap[me];
      safeSet("zyloopNotes", JSON.stringify(notesMap));
      if (db) db.collection("zyloop_notes").doc(me).delete().catch(() => {});
      renderNotesRow();
      return;
    }
    const payload = { user: me, text: text.trim().slice(0, 60), createdAt: Date.now() };
    notesMap[me] = payload;
    safeSet("zyloopNotes", JSON.stringify(notesMap));
    if (db) db.collection("zyloop_notes").doc(me).set(payload).catch(() => {});
    renderNotesRow();
    miniToast("Note shared for 24h! 💬");
  }

  function renderNotesRow() {
    if (!chatList || !chatList.parentNode) return;
    let bar = document.getElementById("zyloopNotesBar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "zyloopNotesBar";
      bar.style.cssText = "display:flex; gap:14px; overflow-x:auto; padding:12px 12px 10px; border-bottom:1px solid #222234; margin-bottom:6px; scrollbar-width:none;";
      chatList.parentNode.insertBefore(bar, chatList);
    }

    const me = currentUser || "@jagadeesh";
    const myNote = notesMap[me];
    let html = `
      <div id="myZyloopNoteBtn" style="flex:0 0 auto; width:74px; display:flex; flex-direction:column; align-items:center; cursor:pointer; position:relative;">
        <div style="background:#232336; border:1px solid #383854; color:#e5e5f5; font-size:11px; padding:5px 8px; border-radius:12px; max-width:74px; text-align:center; line-height:1.2; margin-bottom:-6px; z-index:2; box-shadow:0 3px 8px rgba(0,0,0,0.4); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
          ${myNote ? myNote.text : "Note..."}
        </div>
        <div style="width:52px; height:52px; border-radius:50%; background:linear-gradient(135deg,#a855f7,#ec4899); display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:18px; color:#fff; border:2px solid #0d0d16;">
          ${me.replace("@", "")[0].toUpperCase()}
        </div>
        <span style="font-size:11px; color:#aaa; margin-top:4px;">Your note</span>
      </div>
    `;

    Object.values(notesMap).forEach((n) => {
      if (n.user === me) return;
      html += `
        <div onclick="openChatRoom('${n.user}')" style="flex:0 0 auto; width:74px; display:flex; flex-direction:column; align-items:center; cursor:pointer;">
          <div style="background:#1c1c2e; border:1px solid #d946ef66; color:#fff; font-size:11px; padding:5px 8px; border-radius:12px; max-width:74px; text-align:center; line-height:1.2; margin-bottom:-6px; z-index:2; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
            ${n.text}
          </div>
          <div style="width:52px; height:52px; border-radius:50%; background:#252538; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:18px; color:#fff; border:2px solid #06b6d4;">
            ${n.user.replace("@", "")[0].toUpperCase()}
          </div>
          <span style="font-size:11px; color:#ccc; margin-top:4px; max-width:70px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${n.user.replace("@", "")}</span>
        </div>
      `;
    });

    bar.innerHTML = html;
    const myBtn = document.getElementById("myZyloopNoteBtn");
    if (myBtn) {
      myBtn.onclick = () => {
        const val = prompt("Share a 24h Note (leave empty to clear):", myNote ? myNote.text : "");
        if (val !== null) saveNote(val);
      };
    }
  }

  loadLocalNotes();
  if (db) {
    db.collection("zyloop_notes").onSnapshot((snap) => {
      snap.forEach((doc) => {
        const d = doc.data();
        if (d && d.text && Date.now() - d.createdAt < DAY_MS) {
          notesMap[d.user] = d;
        }
      });
      safeSet("zyloopNotes", JSON.stringify(notesMap));
      renderNotesRow();
    });
  }

  // --- B) STORY VIEWER UPGRADE: LIKE & DIRECT DM REPLY ---
  if (typeof window.openZyloopStory === "function") {
    const prevOpenStory = window.openZyloopStory;
    window.openZyloopStory = function (storyId) {
      prevOpenStory.apply(this, arguments);
      const viewer = document.getElementById("zyloopStoryViewer");
      if (!viewer) return;

      const existingBar = document.getElementById("zyloopStoryReplyBar");
      if (existingBar) existingBar.remove();

      const headerStrong = viewer.querySelector("strong");
      const storyOwner = headerStrong ? headerStrong.textContent.trim() : "@zyloop";

      const replyBar = document.createElement("div");
      replyBar.id = "zyloopStoryReplyBar";
      replyBar.style.cssText = "width:100%; max-width:400px; display:flex; gap:8px; align-items:center; margin-top:14px;";
      replyBar.innerHTML = `
        <input id="storyReplyInput" type="text" placeholder="Reply to ${storyOwner}..." style="flex:1; padding:10px 14px; border-radius:22px; border:1px solid #35354f; background:#141422; color:#fff; font-size:13px;">
        <button id="storyHeartBtn" style="background:#1c1c2c; border:1px solid #35354f; border-radius:50%; width:40px; height:40px; font-size:18px; cursor:pointer;">🤍</button>
        <button id="storySendReplyBtn" class="neon-btn" style="padding:10px 14px; border-radius:20px; font-size:12px;">Send</button>
      `;
      viewer.appendChild(replyBar);

      const heartBtn = document.getElementById("storyHeartBtn");
      heartBtn.onclick = () => {
        const liked = heartBtn.textContent === "❤️";
        heartBtn.textContent = liked ? "🤍" : "❤️";
        if (!liked) miniToast("Liked Loop ❤️");
      };

      const sendBtn = document.getElementById("storySendReplyBtn");
      const replyInput = document.getElementById("storyReplyInput");
      sendBtn.onclick = () => {
        const txt = replyInput.value.trim();
        if (!txt) return;
        const msgText = `Replied to Loop: ${txt}`;
        if (!chats[storyOwner]) chats[storyOwner] = [];
        chats[storyOwner].push({ from: "me", text: msgText });
        if (db && currentUser) {
          const roomId = [currentUser.toLowerCase(), storyOwner.toLowerCase()].sort().join("__");
          db.collection("chats").doc(roomId).collection("messages").add({
            sender: currentUser,
            receiver: storyOwner,
            text: msgText,
            createdAt: Date.now()
          }).catch(() => {});
        }
        replyInput.value = "";
        miniToast(`Reply sent to ${storyOwner} 💬`);
      };
    };
  }

  // --- C) EDIT CAPTION + CLICKABLE HASHTAG FILTER ---
  function enhancePostsFeed() {
    if (!feed) return;

    // Filter banner if active
    let filterBanner = document.getElementById("zyloopHashtagBanner");
    if (activeHashtagFilter) {
      if (!filterBanner) {
        filterBanner = document.createElement("div");
        filterBanner.id = "zyloopHashtagBanner";
        filterBanner.style.cssText = "display:flex; justify-content:space-between; align-items:center; background:#1c1c2e; border:1px solid #d946ef66; padding:8px 12px; border-radius:12px; margin:6px 10px 10px; font-size:13px;";
        feed.parentNode.insertBefore(filterBanner, feed);
      }
      filterBanner.innerHTML = `<span>Filtering by <strong style="color:#e879f9;">${activeHashtagFilter}</strong></span><button id="clearTagFilterBtn" style="background:#2a2a40; border:none; color:#fff; padding:4px 10px; border-radius:8px; font-size:12px; cursor:pointer;">Show All ✕</button>`;
      document.getElementById("clearTagFilterBtn").onclick = () => {
        activeHashtagFilter = null;
        enhancePostsFeed();
      };
    } else if (filterBanner) {
      filterBanner.remove();
    }

    const cards = feed.querySelectorAll(".post");
    cards.forEach((card) => {
      const capEl = card.querySelector(".post-caption") || Array.from(card.querySelectorAll("p")).find((p) => !p.closest(".post-header"));
      const rawText = capEl ? capEl.textContent : "";

      // Apply hashtag filter visibility
      if (activeHashtagFilter && !rawText.toLowerCase().includes(activeHashtagFilter.toLowerCase())) {
        card.style.display = "none";
      } else {
        card.style.display = "";
      }

      // Make #hashtags clickable
      if (capEl && !capEl.dataset.tagsParsed && rawText.includes("#")) {
        capEl.dataset.tagsParsed = "1";
        capEl.innerHTML = rawText.replace(/(#[a-zA-Z0-9_]+)/g, `<span class="zyloop-tag" style="color:#e879f9; font-weight:600; cursor:pointer;">$1</span>`);
        capEl.querySelectorAll(".zyloop-tag").forEach((tagEl) => {
          tagEl.onclick = (e) => {
            e.stopPropagation();
            activeHashtagFilter = tagEl.textContent;
            enhancePostsFeed();
          };
        });
      }

      // Add Edit Caption button for own posts
      const header = card.querySelector(".post-header") || card.firstElementChild;
      const likeBtn = card.querySelector('[onclick^="toggleLike("]');
      const match = likeBtn ? likeBtn.getAttribute("onclick").match(/toggleLike\((\d+)\)/) : null;
      const postId = match ? Number(match[1]) : null;
      const postObj = Array.isArray(posts) ? posts.find((p) => p.id === postId) : null;
      const isOwner = (postObj && postObj.user === currentUser) || (!postObj && currentUser && card.textContent.includes(currentUser));

      if (isOwner && postId && header && !header.querySelector(".zyloop-edit-cap")) {
        const editBtn = document.createElement("button");
        editBtn.className = "zyloop-edit-cap";
        editBtn.textContent = "✏️";
        editBtn.title = "Edit Caption";
        editBtn.style.cssText = "background:transparent; border:none; font-size:15px; cursor:pointer; padding:4px 6px; opacity:0.85;";
        editBtn.onclick = (e) => {
          e.stopPropagation();
          const currentCap = postObj ? (postObj.caption || "") : rawText;
          const updated = prompt("Edit your post caption:", currentCap);
          if (updated === null) return;
          if (postObj) {
            postObj.caption = updated.trim();
            safeSet("zyloopPosts", JSON.stringify(posts));
          }
          if (db) {
            db.collection("posts").doc(String(postId)).set({ caption: updated.trim() }, { merge: true }).catch(() => {});
          }
          renderFeed();
          miniToast("Caption updated ✏️");
        };
        const delBtn = header.querySelector(".zyloop-del-post");
        if (delBtn) {
          header.insertBefore(editBtn, delBtn);
        } else {
          editBtn.style.marginLeft = "auto";
          header.appendChild(editBtn);
        }
      }
    });
  }

  // --- D) PROFILE HIGHLIGHTS + VERIFIED BADGE + 3-COLUMN PHOTO GRID ---
  function getHighlights() {
    try {
      return JSON.parse(safeGet(`zyloopHighlights_${currentUser}`) || "[]");
    } catch (e) {
      return [];
    }
  }

  function renderProfileProSection() {
    const profileInfo = document.querySelector(".profile-info");
    if (profileInfo) {
      const nameEl = profileInfo.querySelector("h2, h3");
      const isVerified = safeGet(`zyloopVerified_${currentUser}`) !== "false";
      if (nameEl && !nameEl.querySelector(".zyloop-verified-badge")) {
        const badge = document.createElement("span");
        badge.className = "zyloop-verified-badge";
        badge.textContent = isVerified ? " ☑️" : " ⬜";
        badge.title = "Tap to toggle Verified Badge";
        badge.style.cssText = "cursor:pointer; font-size:15px; vertical-align:middle;";
        badge.onclick = () => {
          const next = safeGet(`zyloopVerified_${currentUser}`) === "false";
          safeSet(`zyloopVerified_${currentUser}`, next ? "true" : "false");
          badge.textContent = next ? " ☑️" : " ⬜";
          miniToast(next ? "Verified Badge Active ☑️" : "Verified Badge Hidden");
        };
        nameEl.appendChild(badge);
      }
    }

    const anchor = document.querySelector(".profile-stats") || (logoutBtn ? logoutBtn.parentNode : null);
    if (!anchor || !anchor.parentNode) return;

    // 1. Story Highlights Row
    let hlWrap = document.getElementById("zyloopHighlightsWrap");
    if (!hlWrap) {
      hlWrap = document.createElement("div");
      hlWrap.id = "zyloopHighlightsWrap";
      hlWrap.style.cssText = "margin:14px 0 10px; padding:8px 4px; border-top:1px solid #222234; border-bottom:1px solid #222234;";
      anchor.parentNode.appendChild(hlWrap);
    }

    const highlights = getHighlights();
    hlWrap.innerHTML = `
      <div style="font-size:11px; color:#9e9eb8; margin-bottom:8px; font-weight:600; letter-spacing:0.5px;">STORY HIGHLIGHTS</div>
      <div style="display:flex; gap:12px; overflow-x:auto; scrollbar-width:none;">
        <label style="flex:0 0 auto; width:62px; display:flex; flex-direction:column; align-items:center; cursor:pointer;">
          <div style="width:54px; height:54px; border-radius:50%; border:1.5px dashed #6b6b8d; display:flex; align-items:center; justify-content:center; font-size:20px; color:#ccc;">+</div>
          <span style="font-size:11px; color:#aaa; margin-top:4px;">New</span>
          <input type="file" id="newHighlightInput" accept="image/*" style="display:none;">
        </label>
        ${highlights.map((h, idx) => `
          <div data-hl-idx="${idx}" style="flex:0 0 auto; width:62px; display:flex; flex-direction:column; align-items:center; cursor:pointer;">
            <div style="width:54px; height:54px; border-radius:50%; padding:2px; background:linear-gradient(135deg,#06b6d4,#a855f7);">
              <img src="${h.image}" style="width:100%; height:100%; object-fit:cover; border-radius:50%; border:2px solid #0d0d16;">
            </div>
            <span style="font-size:11px; color:#e2e2f0; margin-top:4px; max-width:60px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${h.title}</span>
          </div>
        `).join("")}
      </div>
    `;

    const hlInput = document.getElementById("newHighlightInput");
    if (hlInput) {
      hlInput.onchange = () => {
        const file = hlInput.files[0];
        if (!file) return;
        const title = prompt("Highlight Name (e.g., Vibe, Travel, Edits):", "Vibe ✨") || "Highlight";
        const addHl = (url) => {
          const list = getHighlights();
          list.unshift({ title: title.slice(0, 14), image: url });
          safeSet(`zyloopHighlights_${currentUser}`, JSON.stringify(list));
          renderProfileProSection();
          miniToast("Highlight added ✨");
        };
        if (typeof compressImage === "function") compressImage(file, addHl);
        else {
          const r = new FileReader();
          r.onload = (ev) => addHl(ev.target.result);
          r.readAsDataURL(file);
        }
      };
    }

    hlWrap.querySelectorAll("[data-hl-idx]").forEach((el) => {
      el.onclick = () => {
        const item = highlights[Number(el.getAttribute("data-hl-idx"))];
        if (!item) return;
        let v = document.getElementById("zyloopStoryViewer");
        if (!v) {
          v = document.createElement("div");
          v.id = "zyloopStoryViewer";
          v.style.cssText = "position:fixed; inset:0; background:rgba(8,8,14,0.96); z-index:9999; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:16px;";
          document.body.appendChild(v);
        }
        v.innerHTML = `
          <div style="width:100%; max-width:400px; display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <strong style="color:#fff;">✨ ${item.title}</strong>
            <button onclick="document.getElementById('zyloopStoryViewer').style.display='none'" style="background:#252536; border:none; color:#fff; width:30px; height:30px; border-radius:50%;">✕</button>
          </div>
          <img src="${item.image}" style="max-width:100%; max-height:75vh; border-radius:16px; object-fit:contain;">
        `;
        v.style.display = "flex";
      };
    });

    // 2. 3-Column Instagram Posts Grid on Profile
    let gridWrap = document.getElementById("zyloopProfilePhotoGrid");
    if (!gridWrap) {
      gridWrap = document.createElement("div");
      gridWrap.id = "zyloopProfilePhotoGrid";
      gridWrap.style.cssText = "margin-top:12px;";
      anchor.parentNode.appendChild(gridWrap);
    }

    const myPosts = Array.isArray(posts) ? posts.filter((p) => p.user === currentUser && p.image) : [];
    gridWrap.innerHTML = `
      <div style="font-size:11px; color:#9e9eb8; margin-bottom:8px; font-weight:600; letter-spacing:0.5px;">MY POSTS GRID (${myPosts.length})</div>
      ${myPosts.length === 0
        ? `<p style="font-size:12px; color:#777; text-align:center; padding:14px 0;">Your uploaded photos will appear here in a 3-column grid.</p>`
        : `<div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:4px;">
            ${myPosts.map((p) => `<img src="${p.image}" style="width:100%; aspect-ratio:1/1; object-fit:cover; border-radius:6px; background:#181824;">`).join("")}
          </div>`
      }
    `;
  }

  // --- E) DM BUBBLE DOUBLE-TAP HEART REACTION ---
  if (typeof renderChatMessages === "function") {
    const prevRenderChatMsgs = renderChatMessages;
    renderChatMessages = function () {
      prevRenderChatMsgs.apply(this, arguments);
      const box = document.getElementById("chatMessages") || document.querySelector(".chat-messages");
      if (!box) return;
      Array.from(box.children).forEach((bubble) => {
        if (bubble.dataset.heartBound) return;
        bubble.dataset.heartBound = "1";
        bubble.style.position = "relative";
        bubble.style.cursor = "pointer";
        bubble.addEventListener("dblclick", () => {
          let tag = bubble.querySelector(".dm-heart-react");
          if (tag) {
            tag.remove();
          } else {
            tag = document.createElement("span");
            tag.className = "dm-heart-react";
            tag.textContent = "❤️";
            tag.style.cssText = "position:absolute; bottom:-8px; right:6px; font-size:13px; background:#1c1c2c; border-radius:10px; padding:1px 5px; border:1px solid #333;";
            bubble.appendChild(tag);
          }
        });
      });
    };
  }

  if (typeof renderFeed === "function") {
    const prevFeedFn = renderFeed;
    renderFeed = function () {
      prevFeedFn.apply(this, arguments);
      enhancePostsFeed();
      renderProfileProSection();
    };
  }

  if (navBtns && navBtns.profile) {
    navBtns.profile.addEventListener("click", renderProfileProSection);
  }
  if (navBtns && navBtns.messages) {
    navBtns.messages.addEventListener("click", renderNotesRow);
  }

  setTimeout(() => {
    renderNotesRow();
    enhancePostsFeed();
    renderProfileProSection();
  }, 400);
})();

// 9. INSTAGRAM ULTIMATE PACK: FILTERS + POLLS + DM TYPING/SEEN + CLOSE FRIENDS + REELS + PRIVATE ACCOUNT
(function () {
  const DAY_MS = 24 * 60 * 60 * 1000;

  function ultToast(msg) {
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

  // =========================================================================
  // 1) PHOTO FILTERS BEFORE UPLOAD (Normal, B&W, Vintage, Warm, Cool, Neon)
  // =========================================================================
  const PHOTO_FILTERS = [
    { id: "none", label: "Normal", css: "none" },
    { id: "bw", label: "B&W", css: "grayscale(100%) contrast(118%)" },
    { id: "vintage", label: "Vintage", css: "sepia(45%) contrast(105%) brightness(95%)" },
    { id: "warm", label: "Warm", css: "sepia(22%) saturate(145%) brightness(104%)" },
    { id: "cool", label: "Cool", css: "saturate(112%) contrast(106%) hue-rotate(-14deg)" },
    { id: "neon", label: "Neon Glow", css: "saturate(180%) contrast(122%) brightness(105%)" }
  ];

  let originalPostFile = null;
  let isApplyingFilter = false;

  function applyCanvasFilterToFile(file, filterCss, callback) {
    if (!file || filterCss === "none") {
      callback(file);
      return;
    }
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const maxW = 1080;
      const scale = img.width > maxW ? maxW / img.width : 1;
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      ctx.filter = filterCss;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((blob) => {
        if (!blob) {
          callback(file);
          return;
        }
        const filteredFile = new File([blob], file.name.replace(/\.[^.]+$/, ".jpg"), { type: "image/jpeg" });
        callback(filteredFile);
      }, "image/jpeg", 0.88);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      callback(file);
    };
    img.src = url;
  }

  function setupPhotoFilterBar() {
    const excludedIds = ["editDpInput", "zyloopStoryInput", "newHighlightInput", "zyloopCloseStoryInput"];
    const allFileInputs = Array.from(document.querySelectorAll('input[type="file"]'));
    const postFileInput = allFileInputs.find((inp) => !excludedIds.includes(inp.id));
    if (!postFileInput || postFileInput.dataset.filterHooked) return;
    postFileInput.dataset.filterHooked = "1";

    // Optional Audio Track Input for Post
    let audioInput = document.getElementById("zyloopPostAudioInput");
    if (!audioInput && postFileInput.parentNode) {
      audioInput = document.createElement("input");
      audioInput.id = "zyloopPostAudioInput";
      audioInput.type = "text";
      audioInput.placeholder = "🎵 Add Audio / Song name (optional)...";
      audioInput.style.cssText = "width:100%; padding:9px 12px; border-radius:10px; border:1px solid #2e2e44; background:#141422; color:#fff; font-size:12px; margin-top:8px;";
      postFileInput.parentNode.appendChild(audioInput);
    }

    const filterBar = document.createElement("div");
    filterBar.id = "zyloopPhotoFilterBar";
    filterBar.style.cssText = "display:none; gap:8px; overflow-x:auto; padding:10px 4px; margin-top:8px; scrollbar-width:none;";
    filterBar.innerHTML = PHOTO_FILTERS.map((f, idx) => `
      <button type="button" data-f-idx="${idx}" style="flex:0 0 auto; padding:6px 12px; border-radius:16px; border:1px solid ${idx === 0 ? "#d946ef" : "#2e2e44"}; background:${idx === 0 ? "#2a1638" : "#181826"}; color:#fff; font-size:12px; cursor:pointer;">
        ${f.label}
      </button>
    `).join("");

    if (postFileInput.parentNode) {
      postFileInput.parentNode.appendChild(filterBar);
    }

    postFileInput.addEventListener("change", () => {
      if (isApplyingFilter) return;
      const f = postFileInput.files[0];
      if (!f || !f.type.startsWith("image/")) {
        filterBar.style.display = "none";
        originalPostFile = null;
        return;
      }
      originalPostFile = f;
      filterBar.style.display = "flex";
    });

    filterBar.querySelectorAll("[data-f-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!originalPostFile) return;
        const idx = Number(btn.getAttribute("data-f-idx"));
        const chosen = PHOTO_FILTERS[idx];

        filterBar.querySelectorAll("button").forEach((b) => {
          b.style.borderColor = "#2e2e44";
          b.style.background = "#181826";
        });
        btn.style.borderColor = "#d946ef";
        btn.style.background = "#2a1638";

        applyCanvasFilterToFile(originalPostFile, chosen.css, (newFile) => {
          try {
            const dt = new DataTransfer();
            dt.items.add(newFile);
            isApplyingFilter = true;
            postFileInput.files = dt.files;
            postFileInput.dispatchEvent(new Event("change", { bubbles: true }));
            isApplyingFilter = false;
            ultToast(`Filter: ${chosen.label} ✨`);
          } catch (e) {
            isApplyingFilter = false;
          }
        });
      });
    });
  }

  // =========================================================================
  // 2) INTERACTIVE POLLS (LIVE VOTING BOX IN FEED)
  // =========================================================================
  let pollsList = [];

  function loadLocalPolls() {
    try {
      pollsList = JSON.parse(safeGet("zyloopPolls") || "[]");
    } catch (e) {
      pollsList = [];
    }
  }

  function saveLocalPolls() {
    safeSet("zyloopPolls", JSON.stringify(pollsList));
  }

  function renderPollsDeck() {
    if (!feed || !feed.parentNode) return;
    let deck = document.getElementById("zyloopPollsDeck");
    if (!deck) {
      deck = document.createElement("div");
      deck.id = "zyloopPollsDeck";
      deck.style.cssText = "padding:4px 10px;";
      feed.parentNode.insertBefore(deck, feed);
    }

    const me = currentUser || "@jagadeesh";
    let html = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin:4px 0 8px;">
        <span style="font-size:12px; color:#a5a5c0; font-weight:600;">📊 LIVE POLLS</span>
        <div style="display:flex; gap:6px;">
          <button id="openReelsModeBtn" style="background:#1c1c2e; border:1px solid #2e2e44; color:#fff; padding:5px 10px; border-radius:14px; font-size:11px; cursor:pointer;">🎬 Reels</button>
          <button id="createNewPollBtn" class="neon-btn" style="padding:5px 12px; border-radius:14px; font-size:11px;">+ New Poll</button>
        </div>
      </div>
    `;

    pollsList.slice(0, 3).forEach((poll) => {
      const votesA = Array.isArray(poll.votesA) ? poll.votesA : [];
      const votesB = Array.isArray(poll.votesB) ? poll.votesB : [];
      const total = votesA.length + votesB.length;
      const pctA = total ? Math.round((votesA.length / total) * 100) : 0;
      const pctB = total ? 100 - pctA : 0;
      const myVote = votesA.includes(me) ? "A" : (votesB.includes(me) ? "B" : null);

      html += `
        <div style="background:#141422; border:1px solid #28283e; border-radius:14px; padding:12px; margin-bottom:10px;">
          <div style="display:flex; justify-content:space-between; font-size:11px; color:#9e9eb8; margin-bottom:6px;">
            <span>${poll.user} asked</span>
            <span>${total} vote${total === 1 ? "" : "s"}</span>
          </div>
          <div style="font-size:14px; font-weight:600; color:#fff; margin-bottom:10px;">${poll.question}</div>
          <div onclick="window.voteZyloopPoll('${poll.id}', 'A')" style="position:relative; overflow:hidden; border-radius:10px; border:1px solid ${myVote === "A" ? "#d946ef" : "#2e2e44"}; padding:9px 12px; margin-bottom:7px; cursor:pointer; background:#1a1a2b;">
            <div style="position:absolute; left:0; top:0; bottom:0; width:${myVote ? pctA : 0}%; background:rgba(217,70,239,0.28); transition:width 0.3s ease;"></div>
            <div style="position:relative; display:flex; justify-content:space-between; font-size:13px; color:#fff;">
              <span>${poll.optA} ${myVote === "A" ? "✓" : ""}</span>
              <strong>${myVote ? pctA + "%" : ""}</strong>
            </div>
          </div>
          <div onclick="window.voteZyloopPoll('${poll.id}', 'B')" style="position:relative; overflow:hidden; border-radius:10px; border:1px solid ${myVote === "B" ? "#06b6d4" : "#2e2e44"}; padding:9px 12px; cursor:pointer; background:#1a1a2b;">
            <div style="position:absolute; left:0; top:0; bottom:0; width:${myVote ? pctB : 0}%; background:rgba(6,182,212,0.28); transition:width 0.3s ease;"></div>
            <div style="position:relative; display:flex; justify-content:space-between; font-size:13px; color:#fff;">
              <span>${poll.optB} ${myVote === "B" ? "✓" : ""}</span>
              <strong>${myVote ? pctB + "%" : ""}</strong>
            </div>
          </div>
        </div>
      `;
    });

    deck.innerHTML = html;

    const newPollBtn = document.getElementById("createNewPollBtn");
    if (newPollBtn) {
      newPollBtn.onclick = () => {
        const q = prompt("Ask a Poll question (e.g., Next edit epdi irukku?):");
        if (!q || !q.trim()) return;
        const optA = prompt("Option 1:", "Fire 🔥") || "Option 1";
        const optB = prompt("Option 2:", "Mass 💯") || "Option 2";
        const pollObj = {
          id: String(Date.now()),
          user: currentUser || "@jagadeesh",
          question: q.trim(),
          optA: optA.trim(),
          optB: optB.trim(),
          votesA: [],
          votesB: [],
          createdAt: Date.now()
        };
        pollsList.unshift(pollObj);
        saveLocalPolls();
        renderPollsDeck();
        if (db) {
          db.collection("zyloop_polls").doc(pollObj.id).set(pollObj).catch(() => {});
        }
        ultToast("Poll live-aa post aayiduchu! 📊");
      };
    }

    const reelsBtn = document.getElementById("openReelsModeBtn");
    if (reelsBtn) reelsBtn.onclick = openReelsVerticalPlayer;
  }

  window.voteZyloopPoll = function (pollId, side) {
    const me = currentUser || "@jagadeesh";
    const poll = pollsList.find((p) => String(p.id) === String(pollId));
    if (!poll) return;
    poll.votesA = (poll.votesA || []).filter((u) => u !== me);
    poll.votesB = (poll.votesB || []).filter((u) => u !== me);
    if (side === "A") poll.votesA.push(me);
    else poll.votesB.push(me);
    saveLocalPolls();
    renderPollsDeck();
    if (db) {
      db.collection("zyloop_polls").doc(String(pollId)).set({
        votesA: poll.votesA,
        votesB: poll.votesB
      }, { merge: true }).catch(() => {});
    }
  };

  loadLocalPolls();
  if (db) {
    db.collection("zyloop_polls").onSnapshot((snap) => {
      const merged = [];
      snap.forEach((doc) => {
        const d = doc.data();
        if (d && d.question) merged.push({ ...d, id: String(d.id || doc.id) });
      });
      if (merged.length > 0) {
        pollsList = merged.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        saveLocalPolls();
        renderPollsDeck();
      }
    });
  }

  // =========================================================================
  // 3) DM "TYPING..." INDICATOR & "SEEN ✓✓" RECEIPTS
  // =========================================================================
  let typingTimer = null;
  let unsubRoomMeta = null;

  function setupDmTypingAndSeen() {
    if (!chatTextInput || chatTextInput.dataset.typingHooked) return;
    chatTextInput.dataset.typingHooked = "1";

    chatTextInput.addEventListener("input", () => {
      if (!db || !currentUser || !currentChatUser) return;
      const roomId = [currentUser.toLowerCase(), currentChatUser.toLowerCase()].sort().join("__");
      const safeMe = currentUser.replace(/[^a-zA-Z0-9_]/g, "_");
      db.collection("chats").doc(roomId).set({
        [`typing_${safeMe}`]: Date.now()
      }, { merge: true }).catch(() => {});

      clearTimeout(typingTimer);
      typingTimer = setTimeout(() => {
        db.collection("chats").doc(roomId).set({
          [`typing_${safeMe}`]: 0
        }, { merge: true }).catch(() => {});
      }, 2400);
    });
  }

  if (typeof openChatRoom === "function") {
    const prevOpenChat = openChatRoom;
    openChatRoom = function (user) {
      prevOpenChat.apply(this, arguments);
      setupDmTypingAndSeen();

      if (unsubRoomMeta) {
        unsubRoomMeta();
        unsubRoomMeta = null;
      }

      if (!db || !currentUser || !user) return;
      const roomId = [currentUser.toLowerCase(), user.toLowerCase()].sort().join("__");
      const safeMe = currentUser.replace(/[^a-zA-Z0-9_]/g, "_");
      const safeThem = user.replace(/[^a-zA-Z0-9_]/g, "_");

      // Mark chat seen by me
      db.collection("chats").doc(roomId).set({
        [`seen_${safeMe}`]: Date.now()
      }, { merge: true }).catch(() => {});

      unsubRoomMeta = db.collection("chats").doc(roomId).onSnapshot((doc) => {
        const data = doc.data() || {};
        const themTypingTs = data[`typing_${safeThem}`] || 0;
        const isTyping = Date.now() - themTypingTs < 3500;

        let typingBanner = document.getElementById("zyloopTypingIndicator");
        if (!typingBanner && activeChatName && activeChatName.parentNode) {
          typingBanner = document.createElement("div");
          typingBanner.id = "zyloopTypingIndicator";
          typingBanner.style.cssText = "font-size:11px; color:#22c55e; font-weight:600; height:14px;";
          activeChatName.parentNode.appendChild(typingBanner);
        }
        if (typingBanner) {
          typingBanner.textContent = isTyping ? "typing..." : "Active on ZYLOOP";
          typingBanner.style.color = isTyping ? "#22c55e" : "#888";
        }

        // Show Seen status on last message
        const seenTs = data[`seen_${safeThem}`] || 0;
        const box = document.getElementById("chatMessages") || document.querySelector(".chat-messages");
        if (box) {
          let receiptEl = document.getElementById("zyloopSeenReceipt");
          if (!receiptEl) {
            receiptEl = document.createElement("div");
            receiptEl.id = "zyloopSeenReceipt";
            receiptEl.style.cssText = "text-align:right; font-size:11px; color:#9e9eb8; padding:2px 8px;";
            box.parentNode.insertBefore(receiptEl, box.nextSibling);
          }
          const myMsgs = (chats[user] || []).filter((m) => m.from === "me");
          if (myMsgs.length > 0) {
            receiptEl.textContent = seenTs > 0 ? "Seen ✓✓" : "Sent ✓";
            receiptEl.style.color = seenTs > 0 ? "#06b6d4" : "#888";
          } else {
            receiptEl.textContent = "";
          }
        }
      });
    };
  }

  // =========================================================================
  // 4) CLOSE FRIENDS (GREEN RING LOOPS)
  // =========================================================================
  function getCloseFriends() {
    try {
      return JSON.parse(safeGet(`zyloopCloseFriends_${currentUser}`) || "[]");
    } catch (e) {
      return [];
    }
  }

  function injectCloseFriendsStoryOption() {
    const bar = document.getElementById("zyloopStoriesBar");
    if (!bar || document.getElementById("closeFriendLoopLabel")) return;

    const label = document.createElement("label");
    label.id = "closeFriendLoopLabel";
    label.style.cssText = "flex:0 0 auto; display:flex; flex-direction:column; align-items:center; width:64px; cursor:pointer;";
    label.innerHTML = `
      <div style="width:56px; height:56px; border-radius:50%; background:linear-gradient(135deg,#22c55e,#10b981); padding:2px; display:flex; align-items:center; justify-content:center;">
        <div style="width:100%; height:100%; border-radius:50%; background:#0e1f15; display:flex; align-items:center; justify-content:center; font-size:19px;">💚</div>
      </div>
      <span style="font-size:11px; color:#4ade80; margin-top:4px; white-space:nowrap;">Close Loop</span>
      <input type="file" id="zyloopCloseStoryInput" accept="image/*" style="display:none;">
    `;

    const firstChild = bar.firstElementChild;
    if (firstChild && firstChild.nextSibling) {
      bar.insertBefore(label, firstChild.nextSibling);
    } else {
      bar.appendChild(label);
    }

    const inp = document.getElementById("zyloopCloseStoryInput");
    inp.addEventListener("change", () => {
      const file = inp.files[0];
      if (!file) return;
      const cfList = getCloseFriends();
      const saveCfStory = (dataUrl) => {
        const storyObj = {
          id: String(Date.now()),
          user: currentUser || "@jagadeesh",
          image: dataUrl,
          closeFriendsOnly: true,
          allowed: [...cfList, currentUser || "@jagadeesh"],
          createdAt: Date.now()
        };
        const raw = JSON.parse(safeGet("zyloopStories") || "[]");
        raw.unshift(storyObj);
        safeSet("zyloopStories", JSON.stringify(raw));
        if (db) db.collection("zyloop_stories").doc(storyObj.id).set(storyObj).catch(() => {});
        ultToast("💚 Close Friends Loop posted!");
        if (typeof renderFeed === "function") renderFeed();
      };
      if (typeof compressImage === "function") compressImage(file, saveCfStory);
      else {
        const r = new FileReader();
        r.onload = (ev) => saveCfStory(ev.target.result);
        r.readAsDataURL(file);
      }
    });
  }

  // =========================================================================
  // 5) REELS FULL-SCREEN VERTICAL PLAYER & SCROLLING AUDIO TAG
  // =========================================================================
  function openReelsVerticalPlayer() {
    const mediaPosts = Array.isArray(posts) ? posts.filter((p) => p.image) : [];
    if (mediaPosts.length === 0) {
      ultToast("Upload a photo/video post first to watch Reels!");
      return;
    }

    let overlay = document.getElementById("zyloopReelsOverlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "zyloopReelsOverlay";
      overlay.style.cssText = "position:fixed; inset:0; background:#000; z-index:9998; overflow-y:scroll; scroll-snap-type:y mandatory;";
      document.body.appendChild(overlay);
    }

    overlay.innerHTML = `
      <button onclick="document.getElementById('zyloopReelsOverlay').style.display='none'" style="position:fixed; top:14px; left:14px; z-index:9999; background:rgba(20,20,30,0.75); border:1px solid #444; color:#fff; padding:7px 14px; border-radius:20px; font-size:13px; cursor:pointer;">← Back</button>
      ${mediaPosts.map((p) => `
        <div style="height:100vh; width:100%; scroll-snap-align:start; position:relative; display:flex; align-items:center; justify-content:center; background:#05050a;">
          <img src="${p.image}" style="max-width:100%; max-height:100vh; object-fit:contain;">
          <div style="position:absolute; bottom:24px; left:16px; right:74px; text-shadow:0 2px 8px rgba(0,0,0,0.9);">
            <strong style="color:#fff; font-size:15px;">${p.user}</strong>
            <p style="color:#eee; font-size:13px; margin-top:4px;">${p.caption || ""}</p>
            <div style="margin-top:8px; display:inline-block; background:rgba(255,255,255,0.14); padding:4px 10px; border-radius:12px; font-size:11px; color:#fff;">
        🎵 ${p.audio || ("Original Audio • " + p.user)}
            </div>
          </div>
          <div style="position:absolute; right:14px; bottom:34px; display:flex; flex-direction:column; gap:16px; align-items:center;">
            <button onclick="toggleLike(${p.id}); this.textContent='❤️';" style="background:rgba(20,20,30,0.7); border:none; width:44px; height:44px; border-radius:50%; font-size:20px; color:#fff; cursor:pointer;">${p.liked ? "❤️" : "🤍"}</button>
            <button onclick="document.getElementById('zyloopReelsOverlay').style.display='none'" style="background:rgba(20,20,30,0.7); border:none; width:44px; height:44px; border-radius:50%; font-size:19px; color:#fff; cursor:pointer;">💬</button>
          </div>
        </div>
      `).join("")}
    `;
    overlay.style.display = "block";
  }

  // =========================================================================
  // 6) AUDIO TAGS + COMMENT LIKES + PRIVATE ACCOUNT LOCK
  // =========================================================================
  function enhanceCommentsAndAudio() {
    if (!feed) return;
    feed.querySelectorAll(".post").forEach((card) => {
      // Scrolling Audio Pill
      if (!card.querySelector(".zyloop-audio-pill")) {
        const header = card.querySelector(".post-header") || card.firstElementChild;
        const userTxt = header ? (header.querySelector("strong")?.textContent || "@zyloop") : "@zyloop";
        const pill = document.createElement("div");
        pill.className = "zyloop-audio-pill";
        pill.style.cssText = "font-size:11px; color:#b4b4d0; padding:2px 12px 6px; display:flex; align-items:center; gap:6px;";
        pill.innerHTML = `<span>🎵</span><span>Original Audio • ${userTxt}</span>`;
        if (header && header.nextSibling) {
          card.insertBefore(pill, header.nextSibling);
        }
      }

      // Comment Heart Likes
      card.querySelectorAll(".comment-item, .comments-list p, .comments p").forEach((cEl) => {
        if (cEl.dataset.cLikeBound) return;
        cEl.dataset.cLikeBound = "1";
        cEl.style.display = "flex";
        cEl.style.justifyContent = "space-between";
        cEl.style.alignItems = "center";

        const heart = document.createElement("button");
        heart.textContent = "🤍";
        heart.style.cssText = "background:transparent; border:none; font-size:12px; cursor:pointer; padding:2px 6px;";
        heart.onclick = (e) => {
          e.stopPropagation();
          heart.textContent = heart.textContent === "❤️" ? "🤍" : "❤️";
        };
        cEl.appendChild(heart);
      });
    });
            }
  function setupPrivateAndCloseFriendsButtons() {
    if (!logoutBtn || !logoutBtn.parentNode || document.getElementById("zyloopPrivacyBtn")) return;

    const wrap = document.createElement("div");
    wrap.style.cssText = "display:flex; gap:8px; justify-content:center; margin-top:8px; flex-wrap:wrap;";

    const isPriv = safeGet(`zyloopPrivate_${currentUser}`) === "true";
    const privBtn = document.createElement("button");
    privBtn.id = "zyloopPrivacyBtn";
    privBtn.textContent = isPriv ? "🔒 Private" : "🌐 Public";
    privBtn.style.cssText = "padding:8px 12px; font-size:12px; border-radius:10px; border:1px solid #2e2e44; background:#1c1c2b; color:#fff; cursor:pointer;";

    privBtn.onclick = () => {
      const next = safeGet(`zyloopPrivate_${currentUser}`) !== "true";
      safeSet(`zyloopPrivate_${currentUser}`, next ? "true" : "false");
      privBtn.textContent = next ? "🔒 Private" : "🌐 Public";
      if (db && currentUser) {
        db.collection("zyloop_users").doc(currentUser).set({ isPrivate: next }, { merge: true }).catch(() => {});
      }
      ultToast(next ? "Account set to Private 🔒" : "Account set to Public 🌐");
    };

    const cfBtn = document.createElement("button");
    cfBtn.id = "zyloopCfManageBtn";
    cfBtn.textContent = "💚 Close Friends";
    cfBtn.style.cssText = "padding:8px 12px; font-size:12px; border-radius:10px; border:1px solid #166534; background:#0f2418; color:#4ade80; cursor:pointer;";

    const cfModal = document.createElement("div");
    cfModal.id = "zyloopCfModal";
    cfModal.className = "modal hidden";
    cfModal.innerHTML = `
      <div class="modal-card" style="max-height:70vh; overflow-y:auto;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <h3>💚 Close Friends List</h3>
          <button id="closeCfModalBtn" style="background:#262636; border:none; color:#fff; padding:5px 10px; border-radius:8px;">✕</button>
        </div>
        <p style="font-size:12px; color:#9e9eb8; margin-bottom:10px;">Only selected friends can see your Green Ring Close Loops.</p>
        <div id="zyloopCfUserList"></div>
      </div>
    `;
    document.body.appendChild(cfModal);

    cfBtn.onclick = () => {
      const listEl = document.getElementById("zyloopCfUserList");
      const currentCf = getCloseFriends();
      const others = (Array.isArray(users) ? users : []).filter((u) => u.handle !== currentUser);
      listEl.innerHTML = others.map((u) => {
        const added = currentCf.includes(u.handle);
        return `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 4px; border-bottom:1px solid #242434;">
            <span style="font-size:13px; color:#fff;">${u.handle}</span>
            <button data-cf-handle="${u.handle}" style="padding:5px 12px; border-radius:12px; border:none; font-size:12px; cursor:pointer; background:${added ? "#22c55e" : "#262638"}; color:${added ? "#000" : "#fff"}; font-weight:600;">
              ${added ? "Added ✓" : "Add"}
            </button>
          </div>
        `;
      }).join("");

      listEl.querySelectorAll("[data-cf-handle]").forEach((b) => {
        b.onclick = () => {
          const h = b.getAttribute("data-cf-handle");
          let list = getCloseFriends();
          if (list.includes(h)) list = list.filter((x) => x !== h);
          else list.push(h);
          safeSet(`zyloopCloseFriends_${currentUser}`, JSON.stringify(list));
          cfBtn.click();
        };
      });
      cfModal.classList.remove("hidden");
    };
    document.getElementById("closeCfModalBtn").onclick = () => cfModal.classList.add("hidden");

    wrap.appendChild(privBtn);
    wrap.appendChild(cfBtn);
    logoutBtn.parentNode.appendChild(wrap);
  }

  if (typeof renderFeed === "function") {
    const prevFeed = renderFeed;
    renderFeed = function () {
      prevFeed.apply(this, arguments);
      renderPollsDeck();
      injectCloseFriendsStoryOption();
      enhanceCommentsAndAudio();
    };
  }

  setTimeout(() => {
    setupPhotoFilterBar();
    renderPollsDeck();
    injectCloseFriendsStoryOption();
    enhanceCommentsAndAudio();
    setupPrivateAndCloseFriendsButtons();
  }, 450);
})();

// Initial Load
const savedUser = safeGet("zyloopUser");
if (savedUser) {
  applyUserSession(savedUser);
} else {
  renderFeed();
}
