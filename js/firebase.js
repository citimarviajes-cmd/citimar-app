// js/firebase.js
// Capa Firebase para modelo por link: index.html?id=ABC123

window.CitimarFirebase = {
  app: null,
  db: null,

  async init() {
    const cfg = window.CITIMAR_CONFIG;
    if (!cfg?.firebaseEnabled) return false;

    if (!window.firebase) {
      console.warn("Firebase SDK no está cargado.");
      return false;
    }

    if (!firebase.apps.length) {
      this.app = firebase.initializeApp(cfg.firebaseConfig);
    } else {
      this.app = firebase.app();
    }

    this.db = firebase.firestore();
    return true;
  },

  async getTripById(id) {
    if (!id) return null;

    const ok = await this.init();
    if (!ok || !this.db) return null;

    const snap = await this.db.collection("trips").doc(id).get();
    if (!snap.exists) return null;

    return { id: snap.id, ...snap.data() };
  },

  async saveTrip(id, data) {
    const ok = await this.init();
    if (!ok || !this.db) throw new Error("Firebase no está inicializado.");

    await this.db.collection("trips").doc(id).set(data, { merge: true });
    return id;
  }
};
