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
                           
// Initial Load
const savedUser = safeGet("zyloopUser");
if (savedUser) {
  applyUserSession(savedUser);
} else {
  renderFeed();
}
