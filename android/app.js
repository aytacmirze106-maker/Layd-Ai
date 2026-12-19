const LAYD_AI = {
  name: "LAYD AI",
  creator: "Aytac Mirzəyeva. Xanım Mirzəyeva",
  language: "az",
  endpoint: "https://dry-scene-1f87.aytacmirze106.workers.dev",


  welcome() {
    return "Salam! ❤️ Mən LAYD AI-yəm. Sənə necə kömək edə bilərəm?";
  },

  async sendMessage(message, history = []) {
    const clean = (message || "").trim();
    if (!clean) {
      return "Zəhmət olmasa, mesaj yaz.";
    }

    const res = await fetch(this.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: clean,
        language: this.language,
        history
      })
    });

    if (!res.ok) {
      throw new Error("Serverdən cavab alınmadı.");
    }

    const data = await res.json();
    return data.reply || "Boş cavab qayıtdı.";
  }
};

console.log(LAYD_AI.welcome());
