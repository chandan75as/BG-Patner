const firebaseConfig = {
  apiKey: "AIzaSyDJpAJnpDwmgoTKFQfPcM-_viLC_2PsIBs",
  authDomain: "baharagora-market.firebaseapp.com",
  projectId: "baharagora-market",
  storageBucket: "baharagora-market.firebasestorage.app",
  messagingSenderId: "880763988361",
  appId: "1:880763988361:web:987f88ff6ee4acba955958",
  measurementId: "G-7J2D6YGGJY"
};

let auth = null;
let db = null;
try {
  if (typeof firebase !== "undefined") {
    if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
    db = firebase.firestore();
  }
} catch (e) {
  console.error("Firebase init error:", e);
}

const make6DigitCode = () => String(Math.floor(100000 + Math.random() * 900000));
const esc = s => String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

function safeGetDoc() {
  try {
    const raw = localStorage.getItem("prt_doc");
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    localStorage.removeItem("prt_doc");
    return null;
  }
}

const I18N = {
  hi: {
    langBtn: "English",
    speakBtn: "सुनें",
    stopBtn: "रोकें",
    logout: "लॉगआउट",
    navHome: "होम",
    navProfile: "प्रोफाइल",
    heroPill: "Baharagora Market Partner Program",
    heroTitle: "बहरागोड़ा की दुकानों को ऑनलाइन लाएं और कमाई करें",
    heroSub: "दुकानदारों को अपना 6-अंकों का स्पॉन्सर कोड दें, उनके प्रोडक्ट्स मैनेज करें और हर नए प्रोडक्ट पर सीधी कमीशन पाएं।",
    loginBtn: "Google से लॉगिन करें (Start Now)",
    benTitle: "पार्टनर बनने के फायदे",
    ben1T: "पहले 5 प्रोडक्ट FREE",
    ben1D: "हर जुड़ी हुई दुकान के पहले 5 प्रोडक्ट बिना किसी शुल्क के जोड़ें।",
    ben2T: "₹0.25 प्रति प्रोडक्ट कमाई",
    ben2D: "5 प्रोडक्ट के बाद हर नए प्रोडक्ट पर ₹0.25 कमीशन जुड़ती है।",
    ben3T: "अप्रूवल पर 6-अंकों का कोड",
    ben3D: "एडमिन अप्रूव करते ही आपका पर्सनल 6-digit स्पॉन्सर कोड चालू हो जाएगा।",
    ben4T: "दुकान का पूरा कंट्रोल",
    ben4D: "जो दुकानदार आपका कोड डालेंगे, उनके प्रोडक्ट्स और डिटेल्स आप एडिट कर पाएंगे।",
    stepTitle: "कैसे शुरू करें? (3 आसान स्टेप्स)",
    step1: "Google से लॉगिन करें और अपनी प्रोफाइल जानकारी भरें।",
    step2: "एडमिन अप्रूवल के बाद आपका 6-अंकों का Referral Code मिल जाएगा।",
    step3: "दुकानदार रजिस्ट्रेशन में आपका कोड डालेंगे और आप उनके प्रोडक्ट्स मैनेज कर पाएंगे।",
    yourCodeLbl: "आपका स्पॉन्सर / रेफरल कोड",
    copyBtn: "कॉपी",
    shareBtn: "शेयर",
    pendBadge: "एडमिन अप्रूवल पेंडिंग है",
    pendTitle: "अप्रूवल का इंतज़ार करें",
    pendDesc: "आपकी पार्टनर रिक्वेस्ट एडमिन के पास भेज दी गई है। जैसे ही एडमिन आपको अप्रूव करेंगे, आपका 6-अंकों का रेफरल कोड यहाँ दिखने लगेगा।",
    statStores: "जुड़ी दुकानें",
    statPaid: "पेड प्रोडक्ट",
    statEarn: "कमीशन (₹0.25)",
    myStoresT: "मेरे कोड से जुड़ी दुकानें",
    noStoresMsg: "अभी तक किसी दुकानदार ने आपका 6-अंकों का कोड नहीं डाला है। ऊपर से अपना कोड शेयर करें।",
    profTitle: "पार्टनर प्रोफाइल जानकारी",
    profSub: "आगे बढ़ने के लिए अपनी सही जानकारी भरें:",
    saveProfBtn: "जानकारी सेव करें और आगे बढ़ें"
  },
  en: {
    langBtn: "हिंदी",
    speakBtn: "Listen",
    stopBtn: "Stop",
    logout: "Logout",
    navHome: "Home",
    navProfile: "Profile",
    heroPill: "Baharagora Market Partner Program",
    heroTitle: "Bring Baharagora Shops Online & Earn",
    heroSub: "Share your 6-digit sponsor code with shopkeepers, manage their products, and earn commission.",
    loginBtn: "Continue with Google (Start Now)",
    benTitle: "Partner Benefits",
    ben1T: "First 5 Products FREE",
    ben1D: "Add the first 5 products of every connected store for free.",
    ben2T: "Rs. 0.25 Per Product",
    ben2D: "After 5 products, earn Rs. 0.25 commission per product.",
    ben3T: "6-Digit Code After Approval",
    ben3D: "Your unique 6-digit sponsor code activates once Admin approves you.",
    ben4T: "Full Store Management",
    ben4D: "Edit store details and add/edit/delete products of connected shops.",
    stepTitle: "How to Start? (3 Easy Steps)",
    step1: "Sign in with Google and complete your profile details.",
    step2: "Get your 6-digit Referral Code once Admin approves you.",
    step3: "Shopkeepers enter your code while registering, connecting their shop to you.",
    yourCodeLbl: "Your Sponsor / Referral Code",
    copyBtn: "Copy",
    shareBtn: "Share",
    pendBadge: "Admin Approval Pending",
    pendTitle: "Waiting for Admin Approval",
    pendDesc: "Your partner request has been sent to Admin. Once approved, your 6-digit referral code will appear here.",
    statStores: "Connected Stores",
    statPaid: "Paid Prods",
    statEarn: "Earnings",
    myStoresT: "Stores Connected via Your Code",
    noStoresMsg: "No shopkeeper has entered your 6-digit code yet. Share your code above to connect stores.",
    profTitle: "Partner Profile Details",
    profSub: "Fill your correct details to continue:",
    saveProfBtn: "Save Details & Continue"
  }
};

const PRT = {
  lang: localStorage.getItem("prt_lang") || "hi",
  user: null,
  doc: safeGetDoc(),
  myStores: [],
  listeningCode: "",
  deferredPrompt: null,

  t(k) { return (I18N[this.lang] && I18N[this.lang][k]) || I18N.hi[k] || k; },

  toast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.style.display = "block";
    clearTimeout(window._pt);
    window._pt = setTimeout(() => { t.style.display = "none"; }, 3000);
  },

  initPWA() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    const banner = document.getElementById("installBanner");
    if (banner && !isStandalone && sessionStorage.getItem("prt_inst_dismissed") !== "1") {
      banner.classList.add("v");
    }
    window.addEventListener("beforeinstallprompt", e => {
      e.preventDefault();
      this.deferredPrompt = e;
      if (banner && !isStandalone) banner.classList.add("v");
    });
  },

  async triggerInstall() {
    if (this.deferredPrompt) {
      this.deferredPrompt.prompt();
      await this.deferredPrompt.userChoice;
      this.deferredPrompt = null;
      const b = document.getElementById("installBanner");
      if (b) b.classList.remove("v");
    } else {
      const m = document.getElementById("iosInstallModal");
      if (m) m.classList.add("open");
    }
  },

  dismissInstall() {
    const b = document.getElementById("installBanner");
    if (b) b.classList.remove("v");
    sessionStorage.setItem("prt_inst_dismissed", "1");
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
    try { if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) {}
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
        ? "बहरागोड़ा मार्केट पार्टनर पोर्टल में आपका स्वागत है। एडमिन अप्रूवल के बाद आपको 6 अंकों का स्पॉन्सर कोड मिलेगा। पहले 5 प्रोडक्ट फ्री हैं और उसके बाद हर प्रोडक्ट पर पच्चीस पैसे कमीशन मिलती है।"
        : "Welcome to Baharagora Market Partner Portal. After admin approval you get a 6-digit sponsor code. First 5 products are free, then earn 25 paise per product.";
    } else if (page === "profile") {
      txt = this.lang === "hi"
        ? "कृपया अपना नाम, मोबाइल नंबर और बहरागोड़ा का पता भरें और सेव करें।"
        : "Please enter your full name, mobile number, and area in Baharagora, then save.";
    } else {
      const approved = this.doc && this.doc.isApproved === true;
      if (!approved) {
        txt = this.lang === "hi"
          ? "आपकी पार्टनर रिक्वेस्ट पेंडिंग है। एडमिन अप्रूवल के बाद आपका 6 अंकों का रेफरल कोड दिखेगा।"
          : "Your partner request is pending admin approval. Your 6-digit referral code will appear once approved.";
      } else {
        const code = (this.doc.referralCode || "").split("").join(" ");
        txt = this.lang === "hi" ? `आपका 6 अंकों का रेफरल कोड है ${code}.` : `Your 6-digit referral code is ${code}.`;
      }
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
    if (!auth) {
      alert("Firebase load nahi hua! Internet check karke refresh karein.");
      return;
    }
    this.toast("Google se connect ho raha hai...");
    try {
      const provider = new firebase.auth.GoogleAuthProvider();
      const res = await auth.signInWithPopup(provider);
      if (res && res.user) {
        this.toast("Login Safal! Redirecting...");
        this.routeAfterLogin(res.user);
      }
    } catch (e) {
      if (e.code === "auth/popup-blocked" || e.code === "auth/cancelled-popup-request") {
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
      window.location.replace(hasProfile ? "home.html" : "profile.html");
    } catch (err) {
      window.location.replace("profile.html");
    }
  },

  async logout() {
    if (auth) await auth.signOut();
    localStorage.removeItem("prt_doc");
    window.location.replace("index.html");
  },

  init() {
    this.initPWA();
    this.applyLang();
    if (!auth || !db) return;
    const page = document.body.dataset.page;

    auth.getRedirectResult().catch(e => {
      if (e && e.message) this.toast("Redirect Error: " + e.code);
    });

    auth.onAuthStateChanged(u => {
      this.user = u;
      const outBtn = document.getElementById("outBtn");
      if (outBtn) outBtn.style.display = u ? "inline-flex" : "none";

      if (!u) {
        if (page !== "login") window.location.replace("index.html");
        return;
      }

      if (page === "login") {
        this.routeAfterLogin(u);
        return;
      }

      if (page === "home" && this.doc && window.onPrtRender) window.onPrtRender();
      if (page === "profile" && window.onPrtRender) window.onPrtRender();

      db.collection("partners").doc(u.uid).onSnapshot(async snap => {
        const hasProfile = snap.exists && snap.data().phone && snap.data().area;
        if (snap.exists) {
          const d = snap.data();
          // Generate 6-digit referral code ONLY AFTER Admin approves!
          if (d.isApproved === true && !d.referralCode) {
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
          window.location.replace("profile.html");
          return;
        }

        // Listen to all stores that used this Partner's 6-digit sponsor code
        if (page === "home" && this.doc && this.doc.isApproved === true && this.doc.referralCode && this.listeningCode !== this.doc.referralCode) {
          this.listeningCode = this.doc.referralCode;
          db.collection("stores").where("partnerReferralCode", "==", this.doc.referralCode).onSnapshot(sSnap => {
            this.myStores = sSnap.docs.map(x => ({ id: x.id, ...x.data() }));
            if (window.onPrtRender) window.onPrtRender();
          }, err => this.toast("Stores Error: " + err.code));
        }

        if (window.onPrtRender) window.onPrtRender();
      }, err => {
        this.toast("Firestore Error: " + err.code);
      });
    });
  }
};

window.PRT = PRT;
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => PRT.init());
} else {
  PRT.init();
}
