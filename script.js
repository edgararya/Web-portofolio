// Menjalankan semua fungsi setelah seluruh halaman web dimuat
document.addEventListener("DOMContentLoaded", () => {
  initializeAOS();
  initializeTypingEffect();
  initializeCustomCursor();
  initializeBackToTopButton();
  initializePortfolioTabs();
  initializeFirebaseComments();
  initializeParticles(); // [PENAMBAHAN] Memanggil fungsi partikel
});

/**
 * Inisialisasi library Animate on Scroll (AOS) untuk efek muncul saat scroll.
 * [PERBAIKAN FINAL] Animasi akan dinonaktifkan di layar kecil untuk mencegah bug lebar.
 */
function initializeAOS() {
  AOS.init({
    duration: 800,
    once: true,
    offset: 100,
    // Baris ini adalah kuncinya. 'mobile' akan menonaktifkan AOS
    // di layar dengan lebar di bawah 768px.
    disable: "mobile",
  });
}

/**
 * Inisialisasi efek mengetik pada judul utama menggunakan Typed.js.
 */
function initializeTypingEffect() {
  const options = {
    strings: ["Portfolio Website", "Creative Space", "Digital Journey"],
    typeSpeed: 50,
    backSpeed: 25,
    backDelay: 1500,
    loop: true,
  };
  new Typed("#typing-target", options);
}

/**
 * Mengatur kursor kustom yang mengikuti gerakan mouse.
 */
function initializeCustomCursor() {
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorFollower = document.querySelector(".cursor-follower");
  // Semua elemen yang akan memicu efek hover pada kursor
  const hoverables = document.querySelectorAll(
    "a, button, .icon-glow, .stat-card, .project-card, .tech-card, .social-card"
  );

  window.addEventListener("mousemove", (e) => {
    cursorDot.style.left = `${e.clientX}px`;
    cursorDot.style.top = `${e.clientY}px`;
    cursorFollower.style.left = `${e.clientX}px`;
    cursorFollower.style.top = `${e.clientY}px`;
  });

  hoverables.forEach((el) => {
    el.addEventListener("mouseenter", () =>
      cursorFollower.classList.add("cursor-hover")
    );
    el.addEventListener("mouseleave", () =>
      cursorFollower.classList.remove("cursor-hover")
    );
  });
}

/**
 * Mengatur tombol "Kembali ke Atas" yang muncul saat halaman di-scroll.
 */
function initializeBackToTopButton() {
  const backToTopButton = document.getElementById("back-to-top");
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
  });
  backToTopButton.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );
}

/**
 * Mengatur sistem tab pada bagian portfolio.
 */
function initializePortfolioTabs() {
  const tabButtons = document.querySelectorAll(".tab-button");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      tabContents.forEach((content) => content.classList.add("hidden"));
      button.classList.add("active");
      document
        .getElementById(button.getAttribute("data-tab") + "-content")
        .classList.remove("hidden");
    });
  });
}

/**
 * Mengatur fungsionalitas komentar menggunakan Firebase Firestore.
 */
function initializeFirebaseComments() {
  const commentForm = document.getElementById("comment-form");
  const commentsList = document.getElementById("comments-list");
  const commentCount = document.getElementById("comment-count");

  // Memastikan variabel 'db' dari file HTML sudah siap
  if (typeof db === "undefined") {
    console.error(
      "Firebase Firestore tidak terinisialisasi. Pastikan firebaseConfig sudah benar."
    );
    return;
  }

  const commentsCollection = db.collection("comments");

  // FUNGSI 1: MENGIRIM KOMENTAR KE DATABASE
  commentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("comment-name").value;
    const message = document.getElementById("comment-message").value;

    if (name.trim() === "" || message.trim() === "") return;

    // Menyimpan data ke Firestore
    commentsCollection
      .add({
        name: name,
        message: message,
        timestamp: firebase.firestore.FieldValue.serverTimestamp(), // Menambahkan waktu saat ini
      })
      .then(() => {
        commentForm.reset(); // Mengosongkan form setelah berhasil
      })
      .catch((error) => {
        console.error("Gagal menambahkan komentar: ", error);
      });
  });

  // FUNGSI 2: MENDENGARKAN PERUBAHAN DATA DARI DATABASE SECARA REAL-TIME
  commentsCollection.orderBy("timestamp", "desc").onSnapshot(
    (snapshot) => {
      commentsList.innerHTML = ""; // Mengosongkan daftar komentar yang ada
      commentCount.textContent = snapshot.size; // Memperbarui jumlah komentar

      snapshot.docs.forEach((doc) => {
        const comment = doc.data();
        const commentElement = document.createElement("div");
        commentElement.classList.add("flex", "items-start", "gap-4");
        commentElement.innerHTML = `
                <div class="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-amber-300 flex-shrink-0">
                    ${comment.name.charAt(0).toUpperCase()}
                </div>
                <div class="w-full">
                    <h5 class="font-bold text-white">${comment.name}</h5>
                    <p class="text-slate-300 mt-1 break-words">${
                      comment.message
                    }</p>
                </div>
            `;
        commentsList.appendChild(commentElement);
      });
    },
    (error) => {
      console.error("Gagal mengambil data komentar: ", error);
    }
  );
}

/**
 * [PENAMBAHAN] Inisialisasi dan konfigurasi particles.js untuk latar belakang.
 */
function initializeParticles() {
  particlesJS("particles-js", {
    particles: {
      number: {
        value: 60,
        density: {
          enable: true,
          value_area: 800,
        },
      },
      color: {
        value: "#a0aec0", // Warna partikel (abu-abu terang)
      },
      shape: {
        type: "circle",
      },
      opacity: {
        value: 0.5,
        random: true,
      },
      size: {
        value: 3,
        random: true,
      },
      line_linked: {
        enable: true,
        distance: 150,
        color: "#4a5568", // Warna garis (abu-abu gelap)
        opacity: 0.4,
        width: 1,
      },
      move: {
        enable: true,
        speed: 2,
        direction: "none",
        random: false,
        straight: false,
        out_mode: "out",
        bounce: false,
      },
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: {
          enable: true,
          mode: "grab",
        },
        onclick: {
          enable: false,
        },
        resize: true,
      },
      modes: {
        grab: {
          distance: 140,
          line_opacity: 1,
        },
      },
    },
    retina_detect: true,
  });
}
