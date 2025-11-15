const API_KEY = "AIzaSyAyo2SC-iJuFDqeE-OWiTtWBe38TXzmwts";
const MODEL = "models/gemini-2.5-flash-preview-05-20";

async function sendAIMessage(message) {
    const url = `https://generativelanguage.googleapis.com/v1beta/${MODEL}:generateContent?key=${API_KEY}`;

    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: `Kamu adalah AI Customer Service profesional. Jawablah dengan sopan dan ringkas.
                    Pesan pelanggan: "${message}"`
                }]
            }]
        })
    });

    const data = await response.json();
    console.log(data);

    return data?.candidates?.[0]?.content?.parts?.[0]?.text
        || "Maaf, terjadi kesalahan.";
}
function addMessage(text, sender) {
    const box = document.getElementById("chat-box");
    const div = document.createElement("div");
    div.className = sender === "user" ? "user-message" : "ai-message";
    div.innerText = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

async function sendMessage() {
    const input = document.getElementById("userInput");
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, "user");
    input.value = "";

    const reply = await sendAIMessage(text);
    addMessage(reply, "ai");
}
