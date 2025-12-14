function toggleContent(id) {
    const content = document.getElementById(`${id}-content`);
    const header = content.previousElementSibling;

    // Close all other roadmaps
    document.querySelectorAll('.roadmap-content').forEach(el => {
        if (el !== content) {
            el.classList.remove('active');
            el.previousElementSibling.classList.remove('active');
        }
    });

    // Toggle the clicked roadmap
    if (content.classList.contains('active')) {
        content.classList.remove('active');
        header.classList.remove('active');
    } else {
        content.classList.add('active');
        header.classList.add('active');
    }
}

// === عناصر DOM ===
const chatToggle = document.getElementById("chat-toggle");
const chatBox = document.getElementById("chat-box");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");
const chatMessages = document.getElementById("chat-messages");

// === فتح و إغلاق صندوق الشات ===
chatToggle.addEventListener("click", () => {
    if (chatBox.style.display === "flex") {
        chatBox.style.display = "none";
    } else {
        chatBox.style.display = "flex";
    }
});

// === إضافة رسالة للمحادثة ===
function addMessage(text, sender = "bot") {
    const msg = document.createElement("div");
    msg.className = sender === "bot" ? "bot-msg" : "user-msg";
    msg.innerText = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// === ردود ذكية بسيطة ===
function botReply(userText) {
    userText = userText.toLowerCase();

    if (userText.includes("hello") || userText.includes("hi") || userText.includes("hey")) {
        return "Welcome! 👋 How can I help you today?";
    }

    if (userText.includes("start") || userText.includes("begin")) {
        return "If you're confused where to start, tell me your background and I’ll suggest the best track!";
    }

    if (userText.includes("track") || userText.includes("choose")) {
        return "There are many tracks! AI, Data Science, Web, Mobile, Cyber Security… Tell me what you enjoy and I’ll choose for you.";
    }

    if (userText.includes("ai")) {
        return "AI is amazing! Start with Python → Math Basics → Machine Learning → Deep Learning.";
    }

    if (userText.includes("data")) {
        return "Data Science path: Python → Statistics → Pandas → Data Visualization → Machine Learning.";
    }

    return "I didn’t fully understand, but I can help! Tell me what you want exactly. 😊";
}

// === عند الضغط على زر الإرسال ===
chatSend.addEventListener("click", () => {
    const text = chatInput.value.trim();
    if (text === "") return;

    addMessage(text, "user");
    chatInput.value = "";

    setTimeout(() => {
        const reply = botReply(text);
        addMessage(reply, "bot");
    }, 500);
});

// === عند الضغط على Enter ===
chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        chatSend.click();
    }
});

const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.roadmap-card');

searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.toLowerCase();

    cards.forEach(card => {
        const title = card.querySelector('h2').textContent.toLowerCase();
        const parentLink = card.closest('a');
        const dataTitle = parentLink ? parentLink.getAttribute('data-title').toLowerCase() : "";

        if (title.includes(searchTerm) || dataTitle.includes(searchTerm)) {
            parentLink.style.display = 'block';
        } else {
            parentLink.style.display = 'none';
        }
    });
});
