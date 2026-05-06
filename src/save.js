const KEY = "mbm_save_v2";

export const SaveSystem = {
  save(state) {
    localStorage.setItem(KEY, JSON.stringify({
      version: 2,
      timestamp: Date.now(),
      data: state
    }));
  },

  load() {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;

    try { return JSON.parse(raw); }
    catch { return null; }
  }
};