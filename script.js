const API_KEY = "AIzaSyATinHq71vU29z8qaBXYD7vsMqcn3rweRU";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const typingIndicator = document.getElementById('typing-indicator');

function appendMessage(role, text) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message');
    msgDiv.classList.add(role === 'user' ? 'user-message' : 'bot-message');
    msgDiv.textContent = text;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function getChatResponse(prompt) {
    typingIndicator.style.display = 'block';
    
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: prompt }]
                }]
            })
        });

        const data = await response.json();
        
        if (data.error) {
            console.error("API Error:", data.error);
            return `API Error: ${data.error.message}`;
        }

        if (data.candidates && data.candidates[0].content && data.candidates[0].content.parts[0].text) {
            return data.candidates[0].content.parts[0].text;
        } else {
            console.error("Unexpected API response structure:", data);
            return "The AI returned an empty or unexpected response. Please try again.";
        }
    } catch (error) {
        console.error("Error fetching Gemini response:", error);
        return "Connection error. Please check your internet or API key.";
    } finally {
        typingIndicator.style.display = 'none';
    }
}

async function handleSendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    appendMessage('user', text);
    userInput.value = '';

    const botResponse = await getChatResponse(text);
    appendMessage('bot', botResponse);
}

sendBtn.addEventListener('click', handleSendMessage);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSendMessage();
    }
});

// Initialization effect
document.addEventListener('DOMContentLoaded', () => {
    console.log("Dhanush AI Initialized.");
});
