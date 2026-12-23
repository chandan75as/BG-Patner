const firebaseConfig = {
  apiKey: "AIzaSyDJpAJnpDwmgoTKFQfPcM-_viLC_2PsIBs",
  authDomain: "baharagora-market.firebaseapp.com",
  projectId: "baharagora-market",
  storageBucket: "baharagora-market.firebasestorage.app",
  messagingSenderId: "880763988361",
  appId: "1:880763988361:web:987f88ff6ee4acba955958",
  measurementId: "G-7J2D6YGGJY"
};

if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

const make6DigitCode = () => String(Math.floor(100000 + Math.random() * 900000));
const esc = s => String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

const I18N = {
  hi: {
    langBtn: "English",
    speakBtn: "सुनें",
    stopBtn: "रोकें",
    logout: "लॉगआउट",
    navProfile: "प्रोफाइल",
    navHome: "होम",
    heroPill: "Baharagora Market Partner Program",
    heroTitle: "बहरागोड़ा की दुकानों को ऑनलाइन लाएं और कमाई करें",
    heroSub: "अपने क्षेत्र के दुकानदारों को जोड़ें, उनके प्रोडक्ट्स लिस्ट करें और हर नए प्रोडक्ट पर सीधी कमीशन पाएं।",
    loginBtn: "Google से लॉगिन करें (Start Now)",
    benTitle: "पार्टनर बनने के फायदे",
    ben1T: "पहले 5 प्रोडक्ट FREE",
    ben1D: "हर नई दुकान के पहले 5 प्रोडक्ट बिना किसी शुल्क के जोड़ें।",
    ben2T: "₹0.25 प्रति प्रोडक्ट कमाई",
    ben2D: "5 प्रोडक्ट के बाद हर नए प्रोडक्ट पर ₹0.25 कमीशन जुड़ती है।",
    ben3T: "6-अंकों का रेफरल कोड",
    ben3D: "रजिस्टर करते ही आपका पर्सनल 6-digit कोड मिल जाएगा।",
    ben4T: "सुरक्षित एडमिन अप्रूवल",
    ben4D: "आपकी जानकारी और दुकान को एडमिन वेरिफाई करके लाइव करता है।",
    stepTitle: "कैसे शुरू करें? (3 आसान स्टेप्स)",
    step1: "Google से लॉगिन करें और अपनी प्रोफाइल जानकारी भरें।",
    step2: "आपका 6-अंकों का यूनिक Referral Code जनरेट होगा।",
    step3: "Admin Approval के बाद दुकान और प्रोडक्ट जोड़कर कमाई शुरू करें।",
    yourCodeLbl: "आपका रेफरल कोड (Your Code)",
    copyBtn: "कॉपी",
    shareBtn: "शेयर",
    pendBadge: "एडमिन अप्रूवल बाकी है",
    pendDesc: "आपकी पार्टनर रिक्वेस्ट एडमिन के पास भेजी गई है। अप्रूव होते ही आप दुकान और प्रोडक्ट जोड़ पाएंगे।",
    statStores: "दुकानें",
    statPaid: "पेड प्रोडक्ट",
    statEarn: "कमीशन (₹0.25)",
    addStoreT: "1. नई दुकान जोड़ें",
    addProdT: "2. दुकान में प्रोडक्ट जोड़ें (पहले 5 FREE)",
    myStoresT: "मेरी जोड़ी गई दुकानें",
    profTitle: "पार्टनर प्रोफाइल जानकारी",
    profSub: "आगे बढ़ने के लिए अपनी सही जानकारी भरें:",
    saveProfBtn: "जानकारी सेव करें और आगे बढ़ें"
  },
  en: {
    langBtn: "हिंदी",
    speakBtn: "Listen",
    stopBtn: "Stop",
    logout: "Logout",
    navProfile: "Profile",
    navHome: "Home",
    heroPill: "Baharagora Market Partner Program",
    heroTitle: "Bring Baharagora Shops Online & Earn",
    heroSub: "Onboard local shops, list their products, and earn commission on every additional product.",
    loginBtn: "Continue with Google (Start Now)",
    benTitle: "Partner Benefits",
    ben1T: "First 5 Products FREE",
    ben1D: "Add the first 5 products of every new store for free.",
    ben2T: "Rs. 0.25 Per Product",
    ben2D: "After 5 products, earn Rs. 0.25 commission per product.",
    ben3T: "6-Digit Referral Code",
    ben3D: "Get your unique 6-digit personal code after registration.",
    ben4T: "Safe Admin Approval",
    ben4D: "Every partner and store is verified before going live.",
    stepTitle: "How to Start? (3 Easy Steps)",
    step1: "Sign in with Google and complete your profile details.",
    step2: "Get your unique 6-digit Referral Code automatically.",
    step3: "After Admin Approval, add stores & products to earn.",
    yourCodeLbl: "Your Referral Code",
    copyBtn: "Copy",
    shareBtn: "Share",
    pendBadge: "Admin Approval Pending",
    pendDesc: "Your partner request has been sent to Admin. Once approved, you can add stores & products here.",
    statStores: "Stores",
    statPaid: "Paid Prods",
    statEarn: "Earnings",
    addStoreT: "1. Add New Store",
    addProdT: "2. Add Product to Store (First 5 FREE)",
    myStoresT: "My Added Stores",
    profTitle: "Partner Profile Details",
    profSub: "Fill your correct details to continue:",
    saveProfBtn: "Save Details & Continue"
  }
};

const PRT = {
  lang: localStorage.getItem("prt_lang") || "hi",
  user: null,
  doc: JSON.parse(localStorage.getItem("prt_doc") || "null"),
  myStores: [],
  storesListening: false,

  t(k) { return (I18N[this.lang] && I18N[this.lang][k]) || I18N.hi[k] || k; },

  toast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.style.display = "block";
    clearTimeout(window._pt);
    window._pt = setTimeout(() => { t.style.display = "none"; }, 3200);
  },

  applyLang() {
    document.documentElement.lang = this.lang;
    const lb = document.getElementById("langBtn");
    const sb = document.getElementById("spkBtn");
    const ob = document.getElementById("outBtn");
    if (lb) lb.textContent = this.t("langBtn");
    if (sb && !("speechSynthesis" in window && speechSynthesis.speaking)) sb.textContent = this.t("speakBtn");
    if (ob) ob.textContent = this.t("logout");
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (k) el.textContent = this.t(k);
    });
    if (window.onPrtRender) window.onPrtRender();
  },

  toggleLang() {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    this.lang = this.lang === "hi" ? "en" : "hi";
    localStorage.setItem("prt_lang", this.lang);
    this.applyLang();
  },

  speakPage() {
    if (!("speechSynthesis" in window)) return this.toast("Audio not supported");
    const sb = document.getElementById("spkBtn");
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel();
      if (sb) { sb.classList.remove("on"); sb.textContent = this.t("speakBtn"); }
      return;
    }
    const page = document.body.dataset.page;
    let txt = "";
    if (page === "login") {
      txt = this.lang === "hi"
        ? "बहरागोड़ा मार्केट पार्टनर पोर्टल में आपका स्वागत है। पहले 5 प्रोडक्ट बिल्कुल फ्री हैं और उसके बाद हर नए प्रोडक्ट पर पच्चीस पैसे कमीशन मिलती है। शुरू करने के लिए गूगल से लॉगिन करें।"
        : "Welcome to Baharagora Market Partner Portal. First 5 products are free, then earn 25 paise per product. Sign in with Google to start.";
    } else if (page === "profile") {
      txt = this.lang === "hi"
        ? "कृपया अपना नाम, मोबाइल नंबर और बहरागोड़ा का पता भरें। सेव करने पर आपका 6 अंकों का रेफरल कोड जनरेट हो जाएगा।"
        : "Please enter your full name, mobile number, and area in Baharagora. Your 6-digit referral code will be generated on save.";
    } else {
      const code = (this.doc && this.doc.referralCode) ? this.doc.referralCode.split("").join(" ") : "";
      txt = this.lang === "hi"
        ? `आपका 6 अंकों का रेफरल कोड है ${code}.`
        : `Your 6-digit referral code is ${code}.`;
    }
    const u = new SpeechSynthesisUtterance(txt);
    u.lang = this.lang === "hi" ? "hi-IN" : "en-IN";
    u.rate = 0.95;
    u.onstart = () => { if (sb) { sb.classList.add("on"); sb.textContent = this.t("stopBtn"); } };
    u.onend = u.onerror = () => { if (sb) { sb.classList.remove("on"); sb.textContent = this.t("speakBtn"); } };
    speechSynthesis.speak(u);
  },

  copyCode(code) {
    navigator.clipboard.writeText(code).then(() => this.toast("Code Copied: " + code));
  },

  async loginGoogle() {
    this.toast("Google se connect ho raha hai...");
    try {
      const provider = new firebase.auth.GoogleAuthProvider();
      const res = await auth.signInWithPopup(provider);
      if (res && res.user) {
        this.toast("Login Safal! Aage badh raha hai...");
        this.routeAfterLogin(res.user);
      }
    } catch (e) {
      if (e.code === "auth/popup-blocked" || e.code === "auth/cancelled-popup-request") {
        // Fallback for mobile browsers that block popups
        await auth.signInWithRedirect(new firebase.auth.GoogleAuthProvider());
      } else {
        this.toast("Login Error: " + (e.code || e.message));
        alert("Login Error: " + (e.code || e.message));
      }
    }
  },

  async routeAfterLogin(u) {
    try {
      const snap = await db.collection("partners").doc(u.uid).get();
      const hasProfile = snap.exists && snap.data().phone && snap.data().area;
      if (snap.exists) {
        this.doc = { id: snap.id, ...snap.data() };
        localStorage.setItem("prt_doc", JSON.stringify(this.doc));
      }
      location.href = hasProfile ? "home.html" : "profile.html";
    } catch (err) {
      // Even if Firestore read has a rule delay, NEVER stay stuck on index.html
      location.href = "profile.html";
    }
  },

  async logout() {
    await auth.signOut();
    localStorage.removeItem("prt_doc");
    location.href = "index.html";
  },

  init() {
    this.applyLang();
    const page = document.body.dataset.page;

    auth.getRedirectResult().catch(e => {
      if (e && e.message) this.toast("Redirect Error: " + e.code);
    });

    auth.onAuthStateChanged(u => {
      this.user = u;
      const outBtn = document.getElementById("outBtn");
      if (outBtn) outBtn.style.display = u ? "inline-flex" : "none";

      if (!u) {
        if (page !== "login") location.href = "index.html";
        return;
      }

      // Immediately route away from login page so user is NEVER stuck on index.html
      if (page === "login") {
        this.routeAfterLogin(u);
        return;
      }

      // Immediately show cached doc if available
      if (page === "home" && this.doc && window.onPrtRender) window.onPrtRender();
      if (page === "profile" && window.onPrtRender) window.onPrtRender();

      db.collection("partners").doc(u.uid).onSnapshot(async snap => {
        const hasProfile = snap.exists && snap.data().phone && snap.data().area;
        if (snap.exists) {
          const d = snap.data();
          if (!d.referralCode && hasProfile) {
            const code = make6DigitCode();
            try { await db.collection("partners").doc(u.uid).update({ referralCode: code }); } catch (e) {}
            d.referralCode = code;
          }
          this.doc = { id: snap.id, ...d };
          localStorage.setItem("prt_doc", JSON.stringify(this.doc));
        } else {
          this.doc = null;
          localStorage.removeItem("prt_doc");
        }

        if (page === "home" && !hasProfile) {
          location.href = "profile.html";
          return;
        }

        if (page === "home" && this.doc && this.doc.isApproved === true && !this.storesListening) {
          this.storesListening = true;
          db.collection("stores").where("addedByPartner", "==", u.uid).onSnapshot(sSnap => {
            this.myStores = sSnap.docs.map(x => ({ id: x.id, ...x.data() }));
            if (window.onPrtRender) window.onPrtRender();
          }, err => this.toast("Stores Error: " + err.code));
        }

        if (window.onPrtRender) window.onPrtRender();
      }, err => {
        this.toast("Firestore Error: " + err.code);
        const target = document.getElementById("homeApp") || document.querySelector(".wrap");
        if (target && page === "home") {
          target.innerHTML = `<div class="card" style="text-align:center;color:#DC2626"><strong>Database Error: ${esc(err.code)}</strong><p style="font-size:12.5px;margin-top:6px;color:#475569">${esc(err.message)}</p></div>`;
        }
      });
    });
  }
};

window.PRT = PRT;
document.addEventListener("DOMContentLoaded", () => PRT.init());
