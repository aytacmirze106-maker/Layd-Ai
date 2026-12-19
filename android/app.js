
const LAYD_AI = {
    name: "LAYD AI",
    creator: "Aytac Mirzəyeva. Xanım Mirzəyeva",
    language: "az",

    welcome() {
        return "Salam! ❤️ Mən LAYD AI-yəm. Sənə necə kömək edə bilərəm?";
    },

    async sendMessage(message) {
        if (!message.trim()) {
            return "Zəhmət olmasa, mesaj yaz.";
        }

        return "Mesajını aldım! 🤖 Real süni intellekt bağlantısı növbəti mərhələdə aktiv ediləcək.";
    }
};

console.log(LAYD_AI.welcome());
