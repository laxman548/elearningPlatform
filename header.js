// Import Firebase modules
import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

document.addEventListener("DOMContentLoaded", () => {
  const headerCheck = setInterval(() => {
    const nav = document.querySelector(".main-nav ul");
    if (nav) {
      clearInterval(headerCheck);

      // --- Firebase Authentication Header Logic ---
      onAuthStateChanged(auth, async (user) => {
        if (user) {
          // ✅ User is signed in
          const userRef = doc(db, "users", user.uid);
          const userSnap = await getDoc(userRef);
          const userData = userSnap.exists() ? userSnap.data() : {};

          const name = userData.name || "User";
          const profilePic = userData.profilePic || "default profile avatar.png";

          // Update navigation
          nav.innerHTML = `
            <li><a href="index.html">Home</a></li>
            <li><a href="lessons.html">Lessons</a></li>
            <li class="profile-nav">
              <img src="${profilePic}" alt="Profile" class="nav-avatar" id="navAvatar">
              <span class="nav-name">${name}</span>
            </li>
            <li><a href="#" id="logoutBtn" class="logout-link">Logout</a></li>
          `;

          // Profile picture click → go to Profile Page
          document.getElementById("navAvatar").addEventListener("click", () => {
            window.location.href = "profile.html";
          });

          // Logout functionality
          document.getElementById("logoutBtn").addEventListener("click", async () => {
            await signOut(auth);
            localStorage.clear();
            window.location.href = "index.html";
          });

        } else {
          // ❌ No user logged in → show Sign In dropdown
          insertSignInDropdown(nav);
        }

        // --- Highlight Active Page ---
        highlightActiveLink();
      });
    }
  }, 300);
});

// === Function: Insert Sign In Dropdown ===
function insertSignInDropdown(nav) {
  nav.innerHTML = `
    <li><a href="index.html">Home</a></li>
    <li><a href="lessons.html">Lessons</a></li>
    <li class="signin-dropdown">
      <a href="#" id="signinBtn">Sign In ▾</a>
      <div class="signin-options">
        <a href="login1.html">Login</a>
        <a href="login.html">Register</a>
      </div>
    </li>
  `;

  // Dropdown toggle
  const signinBtn = document.getElementById("signinBtn");
  const dropdown = document.querySelector(".signin-options");

  signinBtn.addEventListener("click", (e) => {
    e.preventDefault();
    dropdown.classList.toggle("show");
  });

  // Close dropdown if clicked outside
  document.addEventListener("click", (event) => {
    if (!signinBtn.contains(event.target) && !dropdown.contains(event.target)) {
      dropdown.classList.remove("show");
    }
  });
}

// === Function: Highlight active link based on current page ===
function highlightActiveLink() {
  const currentPage = window.location.pathname.split("/").pop(); // e.g. "profile.html"
  const navLinks = document.querySelectorAll(".main-nav a");

  navLinks.forEach(link => {
    const linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}
