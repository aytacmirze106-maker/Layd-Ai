
const LAYD_AI = {
  name: "LAYD AI",
  creator: "Aytac Mirzəyeva",
  language: "az",
  endpoint: "https://dry-scene-1f87.aytacmirze106.workers.dev",

  welcome() {
    return "Salam! ❤️ Mən LAYD AI-yəm. Sənə necə kömək edə bilərəm?";
  },

  async sendMessage(message, history = []) {
    const clean = message.trim();

    if (!clean) return "Mesaj yaz.";

    try {
      const res = await fetch(this.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: clean,
          language: "az",
          history: history
        })
      });

      if (!res.ok) {
        return "Serverdə problem var.";
      }

      const data = await res.json();
      return data.reply || "Cavab gəlmədi.";

    } catch (error) {
      return "İnternet bağlantısını yoxla.";
    }
  }
};

console.log(LAYD_AI.welcome());
